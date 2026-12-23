# 02 — Zoom & LOD System

> Logarithmic zoom across nine orders of magnitude, with streaming and cross-fades instead of loading screens.

Depends on: doc 01 (renderer). Owns: what is resident and visible at each scale.

## Contents

1. [Purpose and scope](#purpose-and-scope)
2. [The logarithmic scale axis](#the-logarithmic-scale-axis)
3. [Band definitions and handovers](#band-definitions-and-handovers)
4. [Coordinate systems per band](#coordinate-systems-per-band)
5. [Camera behaviour](#camera-behaviour)
6. [LOD selection](#lod-selection)
7. [Streaming content packs](#streaming-content-packs)
8. [Culling](#culling)
9. [Cross-fade and continuity rules](#cross-fade-and-continuity-rules)
10. [Zoom tour and guided dives](#zoom-tour-and-guided-dives)
11. [Performance budgets (zoom/LOD/streaming)](#performance-budgets-(zoomlodstreaming))
12. [Data structures summary](#data-structures-summary)
13. [Failure modes](#failure-modes)
14. [Testing](#testing)
15. [Anti-patterns (review blockers)](#anti-patterns-(review-blockers))
16. [Acceptance checklist](#acceptance-checklist)

## Purpose and scope

Biovia's defining mechanic is one continuous zoom from 1.7 m to 1 nm. This document
specifies the logarithmic camera, the band system, level-of-detail selection,
streaming of content packs, cross-fades between representations, and culling —
everything that decides *what exists on screen* at a given zoom. The renderer
(doc 01) draws what this system makes resident; content docs define what the
things are.

## The logarithmic scale axis

Linear zoom cannot span nine orders of magnitude: the interesting range would be
crushed into the last pixel of travel. Biovia zooms in log space.

```ts
export interface ZoomState {
  /** log10 of visible height at the focus plane, metres.
      Body ~ +0.3 (2 m), cell ~ -4.3 (50 um), DNA ~ -7.7 (20 nm). */
  logViewHeight: number;
  focus: [number, number, number];  // band-local metres
  band: BandId;                     // derived from logViewHeight, with hysteresis
  handoverT: number;                // 0..1 through current overlap, else 0
}
export const LOG_VIEW_MAX = 0.45;    // ~2.8 m: whole body with margin
export const LOG_VIEW_MIN = -8.2;    // ~6 nm: a few base pairs, schematic atoms
```

Zoom input (wheel, pinch, keys, double-click-to-dive) changes `logViewHeight` at a
constant rate per input unit, so perceived speed is uniform across scales: one
wheel notch = 0.08 decades everywhere. Camera distance is derived from
`logViewHeight` and FOV; it is never stored as primary state, because float32
distance cannot represent both ends of the range in one coordinate system.

## Band definitions and handovers

| Band | logViewHeight range | Handover overlap | Resident content |
| --- | --- | --- | --- |
| body | +0.45 .. -0.2 | -0.2 .. -0.5 | Surface, skeleton, major systems as layers |
| system | -0.5 .. -1.3 | -1.3 .. -1.6 | One system detailed, others ghosted |
| organ | -1.6 .. -2.6 | -2.6 .. -3.0 | Organ internal structure, tissue blocks appear |
| tissue | -3.0 .. -3.9 | -3.9 .. -4.2 | Cell fields (instanced), matrix, capillaries |
| cell | -4.2 .. -5.2 | -5.2 .. -5.6 | Hero cell organelles, membrane detail |
| organelle | -5.6 .. -6.6 | -6.6 .. -7.0 | Mitochondrion interior / chromatin fibre |
| molecular | -7.0 .. -8.2 | — (floor) | DNA helix, RNA, proteins, base pairs |

In an overlap both bands render: the outgoing band ghosts to 15-30% opacity,
desaturated, while the incoming band fades in at the focus. The focus entity is
the bridge: diving into the liver, the organ mesh opens into a tissue block at
exactly the focus point, so the eye never loses the place it was looking at.
Hysteresis of 0.06 decades prevents band flicker on a boundary.

## Coordinate systems per band

Each band has its own local origin and unit scale; transforms between bands are
explicit, tested, and the only place scale conversion happens.

```ts
export interface BandTransform {
  from: BandId; to: BandId;
  anchor: EntityId;        // entity existing in both bands, e.g. liver->hepatocytes
  originInParent: [number, number, number]; // child origin, parent metres
  scaleRatio: number;      // child metres per parent metre at the anchor
  honest: boolean;         // false requires on-screen 'not to scale' note
}
```

Positions inside a band are float32-friendly because a band spans ~2 decades.
Cross-band math is float64 on CPU. A single global float32 world from metres to
nanometres is banned — it produces jitter exactly where the user looks closest.

## Camera behaviour

- Orbit around focus; pan moves focus within band bounds; zoom moves toward the pointer ray's hit point (zoom-to-cursor), falling back to focus on a miss.
- Inertia with critically-damped smoothing; reduced-motion removes inertia and auto-rotation entirely.
- Double-click/tap on an entity dives: animated log-zoom to its home band over 900 ms, cancellable by any input.
- 'Back' (Esc / breadcrumb / back button) returns one band up, restoring exact previous focus and selection. Breadcrumb always shows Body > System > Organ > ... > current.
- Near plane adapts per band from logViewHeight; camera never clips inside the focus entity without cutaway/ghost treatment engaging.
- Keyboard: +/- zoom, arrows orbit, Shift+arrows pan, Enter dive, Esc ascend. Listed in Help.

## LOD selection

```ts
export interface LodRule {
  archetype: ArchetypeId;
  thresholdsPx: number[];   // screen height px per LOD, descending e.g. [220,90,35,12]
  minVisiblePx: number;     // below: impostor/point or culled
  hysteresisPx: number;     // default 6; prevents LOD shimmer
}
```

LOD is chosen by projected screen size, not distance — the same cell is detailed
when close and an impostor when one of ten thousand in a tissue field, with no
content change. Instance caps per tier are enforced here: when a tissue field
would exceed the cap, density thins by a stable spatial hash (cells do not pop
randomly frame to frame) and the UI detail note reflects it.

## Streaming content packs

```ts
export interface StreamRequest {
  packId: string;
  priority: number;        // 0 = current view, higher = prefetch
  reason: 'current-band' | 'adjacent-band' | 'mission' | 'prefetch';
  deadlineMs: number;      // after this, degrade gracefully, never block
}
```

- Current band's core pack is required; adjacent bands prefetch on idle bandwidth,
  nearest-first in zoom direction (zooming in prefetches deeper).
- Downloads chunked, resumable, SHA-256 verified, decoded in a worker
  (meshopt/Draco/KTX2), uploaded via doc 01's per-frame budget queue.
- Cache: Cache Storage / OPFS, LRU eviction, user-visible storage setting; core
  pack pinned; optional cache default cap 600 MB.
- Offline: missing optional pack shows a calm inline placeholder with a download
  button — never a full-scene spinner, never a mission dead end (missions only
  require core packs).
- Prefetch pauses on metered/slow connections and never competes with current-band needs.

## Culling

- Frustum culling per instance-set chunk (8x8x8 spatial grid per band region); per-instance tests for 60k instances run in compute/worker compaction (doc 01), not on the main thread.
- Occlusion: coarse depth-pyramid test for organ/tissue chunks on WebGPU; portal-style rules on WebGL2 (inside an organ, outside systems ghost and their detail culls).
- Small-feature culling via LOD `minVisiblePx`; sub-pixel geometry becomes colour/point impostors so tissue reads as texture, not holes.
- Culling results double-buffered with simulation; one frame of stale culling is invisible, a hitch is not.

## Cross-fade and continuity rules

- No pop-in: anything entering view fades/scales in over >= 150 ms, tied to handoverT where applicable.
- Colour continuity: an entity keeps its identity colour across bands (liver tissue -> hepatocyte field tint -> cell accent).
- Label continuity: focus entity's label persists through handover, re-anchoring to the child representation.
- Selection continuity: diving into the selected liver keeps it selected as context until the user selects something inside; the panel deepens, it does not change subject unasked.
- Motion continuity: flows keep direction and relative speed across handovers; a red blood cell does not teleport when the band changes.

## Zoom tour and guided dives

Missions and first-run use scripted dives: keyframes (logViewHeight, focus entity,
dwell, caption) interpolated in log space with ease-in-out per leg. The user can
grab control at any moment; the tour pauses and offers resume/restart. Tours are
data (JSON in content packs), not code, so translations do not need a release. A
tour must pass the same frame-budget tests as free zoom — a guided dive is exactly
when a weak PC must not stutter, because that is the first impression.

## Performance budgets (zoom/LOD/streaming)

| Budget | Weak PC (floor) | Typical laptop | Hard rule |
| --- | --- | --- | --- |
| Reference machine | 2-core CPU, Intel UHD 620 / Vega 3, 8 GB RAM, cheap SSD | 4-core, Iris Xe / GTX 1650, 16 GB | Floor machine is the design target |
| Frame rate | 30 fps sustained, 33.3 ms frame | 60 fps, 16.7 ms frame | Never trade input latency for a prettier still |
| CPU main thread | <= 8 ms/frame | <= 5 ms/frame | Simulation/streaming off render critical path |
| GPU frame | <= 22 ms at 1280x720, DPR 1.0 | <= 12 ms at 1920x1080, DPR <= 1.5 | Adaptive resolution before frame-rate collapse |
| Draw calls | <= 180 / frame | <= 350 / frame | Instancing + merged static geometry mandatory |
| Triangles visible | <= 900k | <= 2.5M | LOD + frustum + occlusion culling enforce this |
| Instances visible | <= 60k | <= 200k | One instanced draw per archetype/material variant |
| Texture memory | <= 256 MB | <= 512 MB | KTX2/Basis, mipmaps always |
| Geometry memory | <= 180 MB | <= 400 MB | Meshopt/Draco decode in worker, budgeted upload |
| JS heap (app) | <= 350 MB | <= 700 MB | No per-frame allocation in hot loops |
| Streaming upload | <= 4 MB/frame, <= 25 MB/s sustained | <= 8 MB/frame | Queued uploads; a burst must never hitch |
| Cold start interactive | <= 4 s cached, floor machine | <= 2 s | First scene before optional packs finish |
| This subsystem | LOD+cull main-thread CPU | <= 1.5 ms/frame | <= 1 ms/frame |

## Data structures summary

```ts
export interface BandState {
  band: BandId;
  residentPacks: string[];
  instanceSets: InstanceSet[];   // doc 01 type
  lodBias: number;               // adaptive quality writes here (doc 01 ladder)
  ghostFactor: number;           // 1 = fully present, 0.15 = context ghost
}
export interface StreamingStats {
  bytesDownloaded: number; bytesCached: number;
  packsResident: number; packsEvicted: number;
  lastHitchMs: number;           // longest frame attributable to upload
}
```

ZoomState is the single source of truth for scale; BandState is derived. Nothing
else stores its own copy of 'current zoom' — panels subscribe to band/selection
changes through one typed event stream.

## Failure modes

| Failure | Behaviour |
| --- | --- |
| Pack download fails / checksum mismatch | Discard, retry with backoff, placeholder UI; core unaffected |
| User zooms faster than streaming | Ghost current band + progress at focus; never block zoom input |
| Focus entity has no child band | Dive stops at home band with plain explanation, not a void |
| Cache quota exceeded | Evict LRU optional packs; if core cannot cache, warn once, still run |
| Float jitter at deep zoom | Band-local coords; regression test at logViewHeight -8.2 |

## Testing

### Unit tests
- Log-zoom math: notch rate uniform; zoom-to-cursor fixed-point property.
- Band hysteresis: oscillating boundary input changes band at most once.
- BandTransform round-trip returns focus within epsilon.

### Integration tests
- Scripted dive body->DNA and back: selection/label/colour continuity per band.
- Slow-network simulation: zoom responsive, placeholders appear, no hitch > 50 ms.
- Offline: core tour completes with network disabled after first load.

### Visual / golden tests
- Handover mid-fade frames at each boundary as goldens; no pop-in frame pairs.
- Tissue field at cap: stable thinning, no frame-to-frame reshuffle.

### Performance tests (CI, floor-machine profile)
- Zoom tour p95 frame time, draw calls, upload hitch on floor profile.
- Prefetch does not starve current-band pack on 1.5 Mbps throttled profile.

### Test rules that apply everywhere
- Deterministic seeds for every randomised test; a flaky test is a bug, not noise.
- Golden images: perceptual diff + human-reviewed change log; blindly regenerating
  goldens in CI is forbidden.
- Performance tests fail on regression > 10% vs recorded baseline for the same
  scene, camera path, and quality tier.
- Every bug fix lands with a regression test that fails on the parent commit.
- Tests run headless (WebGPU via SwiftShader/Dawn, WebGL2 via ANGLE), no network,
  no real GPU required for logic tests.

## Anti-patterns (review blockers)

- Separate 'screens' per scale with loading spinners between them.
- Linear zoom, or storing camera distance as primary state.
- Global float32 world coordinates across all scales.
- LOD by distance instead of projected screen size.
- Blocking zoom input while a pack downloads.
- Random per-frame density thinning (visible boiling in tissue fields).
- Prefetching everything on first load on a metered connection.

## Acceptance checklist

- [ ] Continuous dive body->base pair and back, no cut, no spinner, selection preserved.
- [ ] Every handover has a human-reviewed mid-fade golden image.
- [ ] Zoom tour meets floor budgets; upload hitch <= 50 ms worst frame.
- [ ] Offline core experience complete; optional-pack absence is graceful.
- [ ] Breadcrumb/back always returns to exact prior focus and selection.

## Appendix: streaming and LOD state machines

- Pack states: absent -> queued -> downloading -> verifying -> decoding -> resident -> evictable; every transition logged in dev overlay.
- Download scheduler: current-band first, then adjacent in zoom direction, then mission, then idle prefetch; preemption at chunk boundaries.
- LOD state per archetype chunk includes current level + hysteresis timer; level changes are rate-limited per frame to spread cost.
- Handover state machine: stable -> entering overlap -> cross-fading -> stable; aborting mid-handover (zoom back) reverses smoothly from current t.
- Focus bounds per band clamp pan; hitting a bound shows a soft edge cue, not a hard stop or a void.
- Prefetch budget: max 2 concurrent downloads floor tier, bandwidth share capped so current-band requests always win.
- Cache eviction never removes: core pack, current band, mission-required packs, or packs with on-screen instances.
- Zoom velocity prediction prefetches one band deeper when sustained inward zoom is detected; prediction is cancellable and cheap to be wrong.

### Definition of done for this document's subsystem

- [ ] Verified in implementation and covered by a test or review record: Pack states.
- [ ] Verified in implementation and covered by a test or review record: Download scheduler.
- [ ] Verified in implementation and covered by a test or review record: LOD state per archetype chunk includes current level + hysteresis timer; level changes are rate-limited per frame to spread cost.
- [ ] Verified in implementation and covered by a test or review record: Handover state machine.
- [ ] Verified in implementation and covered by a test or review record: Focus bounds per band clamp pan; hitting a bound shows a soft edge cue, not a hard stop or a void.
- [ ] Verified in implementation and covered by a test or review record: Prefetch budget.

## Detailed parameters and constants

Values below are normative defaults. Changing one requires updating its
test fixtures and, where a source is cited, the source record itself.

| Parameter | Value | Note |
| --- | --- | --- |
| Zoom rate | 0.08 decades / wheel notch | Uniform perceived speed all scales |
| Band hysteresis | 0.06 decades | No boundary flicker |
| Handover fade | Tied to overlap, >= 150 ms | No pop-in, ever |
| Dive animation | 900 ms, cancellable | Double-click/tap/Enter |
| LOD hysteresis | 6 px default | No LOD shimmer |
| Prefetch concurrency | 2 downloads floor tier | Current band always wins |
| Optional cache | 600 MB LRU, core pinned | User-visible storage setting |
| Upload hitch cap | No frame > 50 ms from uploads | CI-asserted on zoom tour |
| Near plane | Derived from logViewHeight | Per-band, no clipping surprises |
| Focus clamp | Band bounds with soft edge cue | Pan never enters a void |
| Tour keyframes | Data (JSON), log-space interp | Grabbing control pauses tour |
| Back stack | Exact focus+selection restore | Breadcrumb always visible |

## Edge cases that must be handled

- User pinch-zooms rapidly through three bands: intermediate packs are skipped, target
  band loads, context ghosts bridge the gap.
- Zoom-to-cursor over empty space: fall back to focus-centred zoom; cursor does not drag
  the world sideways.
- Dive target pack missing offline: dive stops at last resident band with placeholder
  and explanation at the focus.
- Oscillating zoom on a band boundary: hysteresis holds band; labels do not flicker.
- Tour caption in fa while user switches locale mid-tour: captions re-render, keyframes
  unchanged.
- Focus entity deleted by content update: back stack entries pointing to it degrade to
  parent entity.
- Very fast storage but slow GPU: streaming completes early, LOD caps still enforce
  frame budget; residency is not permission to draw everything.
- User holds zoom key to the molecular floor: stops at LOG_VIEW_MIN with a scale-bar
  note, no jitter, no empty void beyond.

## Implementation milestones for this subsystem

- Z1: Log camera + body/organ bands + cross-fade on grey boxes.
- Z2: Full band ladder to molecular with band-local coordinates.
- Z3: Pack streaming, cache, offline placeholders, prefetch policy.
- Z4: LOD/culling at tissue/cell density caps on floor profile.
- Z5: Guided tours as data + mission integration.

## Worked example

Worked example — liver dive handovers: logViewHeight +0.3 (body) -> -1.8
(organ, liver fills view, ribs ghosted) -> overlap -2.6..-3.0 opens the lobule
tissue block at the focus -> -3.6 tissue field of instanced hepatocytes ->
overlap -3.9..-4.2 one hepatocyte grows to hero cell -> -4.8 cell band. At no
point does a spinner appear; if the cell pack is still downloading at -4.2, the
tissue field remains, ghosted, with progress shown at the focus point.

## Review questions for the implementing agent

- Which budget in this document does your change spend, and what is the measured floor-
  profile cost?
- What does a beginner see first, and what is hidden until they ask for it?
- Which numbers did you introduce, what are their sources and ranges, and which CI
  assertion guards them?
- Does the fa/RTL experience work as well as en/LTR, including bidi-sensitive symbols
  and sequences?
- What happens offline, on WebGL2-only hardware, and with reduced motion enabled?
- Which golden images change, and can you explain each change in one sentence a teacher
  would accept?

## Deep dive: streaming scheduler and residency accounting

### Scheduler pseudocode (normative behaviour, not literal code)

```ts
// Runs on band change, zoom-direction change, and pack completion.
function reschedule(state: ZoomState, net: NetworkInfo): StreamRequest[] {
  const wanted = packsForBands([state.band, ...adjacentBands(state)]);
  return wanted
    .filter(p => !isResident(p) && !isDownloading(p))
    .map(p => ({ packId: p.id,
                 priority: priorityFor(p, state),   // current 0, next-in-zoom-dir 1, other adjacent 2, prefetch 3
                 reason: reasonFor(p, state),
                 deadlineMs: p.required ? 30_000 : 120_000 }))
    .sort((a, b) => a.priority - b.priority)
    .slice(0, net.metered ? 1 : 2);                  // concurrency cap, floor tier
}
```

Priority is recomputed, not queued forever: reversing zoom direction reorders
pending prefetch immediately. In-flight downloads are not cancelled for a
priority change unless they are prefetch-class and bandwidth is metered —
cancelling nearly-complete work wastes the user's data allowance.

### Residency accounting

| State | Counts toward | Evictable? |
| --- | --- | --- |
| Resident + on screen | GPU + cache budgets | Never |
| Resident, adjacent band | GPU + cache budgets | Only under memory pressure, last |
| Cached, not decoded | Cache budget only | LRU yes |
| Downloading | Network budget | Pausable if prefetch-class |
| Core pack | All budgets | Pinned, never evicted |

The dev overlay shows residency by band so a memory regression can be traced to
the band and pack that caused it in one screenshot.

### Interaction with adaptive quality

- LOD bias from doc 01's ladder shifts thresholdsPx multiplicatively; it never changes
  which packs are resident.
- Instance-cap thinning is a LOD decision (stable hash), applied before culling
  compaction so culled counts stay honest.
- When the ladder steps down during a handover, the fade completes at the new bias; it
  does not restart.
- Quality changes are announced once per session in plain language (doc 01) and logged
  with the triggering p95 value.

### Determinism and reproducibility

- Given the same ZoomState path and pack set, resident/visible sets are identical across
  runs; download timing may differ, final state may not.
- Stable-hash thinning uses entity index + seed from content data, never frame number or
  Math.random.
- Tour playback is a pure function of elapsed tour time, so scrubbing backwards
  reproduces earlier frames exactly.
