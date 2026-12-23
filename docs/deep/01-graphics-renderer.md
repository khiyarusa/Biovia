# 01 — Graphics Renderer

> WebGPU-first, WebGL2-fallback, instancing everywhere. Built for a weak PC, legible before pretty.

Depends on: README invariants. Feeds: doc 02 (what is resident), docs 03-06 (content).

## Contents

1. [Purpose and scope](#purpose-and-scope)
2. [Backend strategy: WebGPU primary, WebGL2 fallback](#backend-strategy:-webgpu-primary,-webgl2-fallback)
3. [Frame graph](#frame-graph)
4. [Scene description and renderables](#scene-description-and-renderables)
5. [Instancing in detail](#instancing-in-detail)
6. [Shaders](#shaders)
7. [Lighting and shadows](#lighting-and-shadows)
8. [Transparency and membranes](#transparency-and-membranes)
9. [Picking and selection](#picking-and-selection)
10. [Labels and text in 3D](#labels-and-text-in-3d)
11. [Post-processing](#post-processing)
12. [Adaptive quality ladder](#adaptive-quality-ladder)
13. [GPU resource lifetime](#gpu-resource-lifetime)
14. [Performance budgets (renderer)](#performance-budgets-(renderer))
15. [Failure modes](#failure-modes)
16. [Testing](#testing)
17. [Anti-patterns (review blockers)](#anti-patterns-(review-blockers))
18. [Acceptance checklist](#acceptance-checklist)

## Purpose and scope

This document specifies Biovia's renderer: a WebGPU-first, WebGL2-fallback engine
built around instancing, because Biovia's scenes are dominated by many repeated
things — cells, fibres, vessels, ribosomes, base pairs, blood cells — and a
draw-call-per-object renderer dies on a weak PC long before it looks good.

In scope: device/queue management, frame graph, pipelines, shaders, buffers,
instancing, materials, lighting, transparency, picking, labels, post-processing,
adaptive quality, and GPU resource lifetime. Out of scope: what is visible at a
given zoom (doc 02) and the content itself (docs 03-06).

## Backend strategy: WebGPU primary, WebGL2 fallback

| Aspect | WebGPU path | WebGL2 fallback |
| --- | --- | --- |
| Shader language | WGSL | GLSL ES 3.00, generated from the same shader definitions |
| Instancing | Storage buffers + indirect draw where available | Instanced attributes + drawArraysInstanced |
| Compute | Cull/LOD/compaction compute passes | CPU culling in a worker; same output format |
| Picking | ID buffer render + readback of 1 pixel region | Same ID-buffer approach, RGBA8 encoded IDs |
| Post | Compute bloom/tonemap chain | Fragment-shader chain, reduced effect set |
| Feature floor | Full | No compute-only visual feature may carry learning content |

Rules: one scene description feeds both backends; no feature may exist only on
WebGPU if a mission depends on it. Backend selection is automatic, logged in the
About panel for support, and overridable by a hidden setting for testing. Device
loss (driver reset, tab backgrounding) must recover to the same camera/selection
state within 2 seconds without reloading content packs.

## Frame graph

```text
input/camera -> cull+LOD (compute or worker) -> opaque instanced
  -> opaque unique meshes -> transparent (sorted, depth-write off)
  -> ID/picking buffer (only when pointer moved or selection changed)
  -> labels (screen-space, depth-tested anchors) -> post -> UI composite
```

Passes are declared, not sequenced by hand:

```ts
export interface PassDecl {
  id: string;
  reads: string[];        // named resources, e.g. 'depth', 'hdrColor'
  writes: string[];
  optional: boolean;      // dropped first under quality pressure
  budgetMs: number;       // floor-tier GPU budget; CI enforces per-pass timings
}
```

The graph validates read/write hazards at startup in dev builds. Optional passes
(bloom, SSAO-lite, depth of field) are the first thing adaptive quality removes,
and the scene must remain fully legible with all of them off.

## Scene description and renderables

```ts
export type ArchetypeId = string;   // 'rbc', 'ribosome', 'basepair-at', ...

export interface Archetype {
  id: ArchetypeId;
  geometry: GeometryRef;            // shared, immutable after upload
  material: MaterialRef;
  lodGeometries: GeometryRef[];     // index 0 = highest detail
  boundsRadiusM: number;            // metres, band-local
  castShadow: boolean;              // almost always false; see lighting
}

export interface InstanceSet {
  archetype: ArchetypeId;
  count: number;
  /** column-major 4x3 affine per instance, packed Float32Array(12*count) */
  transforms: Float32Array;
  /** per-instance RGBA8 tint + flags (selected, dimmed, highlighted) */
  tints: Uint8Array;
  /** stable ids for picking; index i here == instance i everywhere */
  entityIndices: Uint32Array;
  dynamic: boolean;                 // transforms updated per frame (blood flow)
}
```

Content modules produce `InstanceSet`s and unique meshes; they never issue draw
calls. The renderer merges instance sets sharing an archetype, sorts by material,
and issues one instanced draw per (archetype, LOD, material variant) group.

## Instancing in detail

- Static sets (tissue cells, fibres, chromatin beads) upload once; only tints update on selection change, as a partial buffer update of the changed range.
- Dynamic sets (red blood cells in flow, drifting proteins) update transforms from the simulation worker via a double-buffered ArrayBuffer; the render thread never waits on simulation.
- Per-instance layout is fixed: 12 floats transform + 4 bytes tint/flags + 4 bytes entity index = 56 bytes/instance. 60k instances = 3.4 MB — acceptable; do not add per-instance fields casually.
- Culled instances are compacted into a visible-index buffer (compute on WebGPU, worker on WebGL2); the draw uses the compacted count, never the full count with degenerate transforms.
- Instance caps per tier are enforced here; overflow is reported as a bug, not silent truncation (doc 02 decides which instances exist).
- Transparent instanced sets (membranes, vessel walls) sort back-to-front per set, not per instance; per-instance sorting of 10k membranes is a budget violation.

## Shaders

One shader library, two targets. Shaders are authored once with a small template
system (shared chunks: lighting, fog-by-band, tint/flags, clipping planes) and
compiled to WGSL and GLSL ES 3.00. Hand-maintaining two diverging copies is banned.

Core material model — deliberately simple, clay-like, legible:

```wgsl
// fragment core (WGSL sketch; GLSL twin generated from same chunks)
struct FragIn { @builtin(position) pos: vec4f,
                @location(0) normal: vec3f,
                @location(1) tint: vec4f,
                @location(2) worldPos: vec3f };
@fragment fn main(in: FragIn) -> @location(0) vec4f {
  let n = normalize(in.normal);
  let key = max(dot(n, KEY_DIR), 0.0);
  let fill = max(dot(n, FILL_DIR), 0.0) * 0.35;
  let rim = pow(1.0 - max(dot(n, VIEW_DIR), 0.0), 3.0) * 0.25;
  var col = in.tint.rgb * (0.32 + 0.68 * key + fill) + rim;
  col = applyBandFog(col, in.worldPos);   // depth cueing inside a band
  return vec4f(col, in.tint.a);
}
```

Rules: no per-pixel texture fetch in the core material unless the archetype opts
in; normals are the main detail carrier (baked AO vertex colours preferred over
normal maps on floor tier); every shader compiles in CI for both backends; total
shader compile at startup <= 300 ms, pipelines pre-created during loading, never
on first use mid-zoom.

## Lighting and shadows

- Two directional lights (key + fill) + hemisphere ambient, fixed in camera space so anatomy is always readable; no day/night cycle, no dramatic darkness.
- Real shadow maps are off on floor/balanced tiers. Grounding comes from baked AO in vertex colours and a soft gradient under the body in body band.
- High tier may enable one 1024px shadow map for body/organ bands only; cell/molecular bands never use shadow maps (wrong scale, wrong look).
- Emissive is reserved for meaning: selection, flow direction, active gene, warning state. Decorative glow that teaches nothing is removed in review.

## Transparency and membranes

Biology is full of membranes, and naive transparency destroys both frame rate and
depth readability. Policy:

- Opaque wherever possible: a slightly desaturated opaque membrane with a rim
  highlight reads better than true alpha and sorts for free.
- True alpha only for: vessel walls over flow, cell membrane cutaway, ghosted
  context layers (e.g. ribs around a highlighted heart).
- Alpha sets render after opaque, depth-test on, depth-write off, sorted by set
  centroid distance; within-set artifacts minimised by keeping alpha sets small.
- Maximum 3 overlapping alpha layers by design; content needing more is
  re-authored, not accommodated by a fancier algorithm on weak hardware.
- Selection highlight is an outline/rim pass, never a transparent overlay box.

## Picking and selection

```ts
export interface PickResult {
  entityIndex: number;      // resolves to EntityId via the registry
  instanceIndex: number;    // -1 for unique meshes
  band: BandId;
  depthM: number;           // metres from camera, band-local
}
```

Picking renders entity indices into an off-screen ID buffer at half resolution,
only on frames where the pointer moved > 2 px or the camera settled. Readback is
a single pixel plus a 5x5 neighbourhood vote for thin structures (nerves, DNA
strands), choosing the most frequent non-zero id. Hover highlight responds within
one frame of readback; click selection is never blocked waiting for a readback —
the last hover result is used and corrected if needed. Keyboard selection cycles
entities in the current band in a stable, documented order.

## Labels and text in 3D

- Labels are screen-space overlays anchored to 3D points, not textured quads — crisp at every zoom, translatable, screen-reader accessible.
- Anchor occlusion uses the depth sample at the anchor pixel; occluded labels fade to 35% and lose their leader line, never vanish silently.
- Collision resolution runs at 10 Hz, not per frame: priority selected > hovered > mission target > larger structure; losers collapse into a '+N' cluster chip.
- Minimum label font 12 px at DPR 1; labels appear/disappear by band rules (doc 02), never shrink with zoom.
- No per-label DOM node beyond 60 visible labels (canvas batching beyond that).

## Post-processing

| Effect | Floor | Balanced | High | Purpose |
| --- | --- | --- | --- | --- |
| Tonemap + gamma | on | on | on | Correct colour, non-negotiable |
| FXAA / TAA-lite | FXAA | FXAA | TAA-lite | Edge quality on thin structures |
| Bloom | off | subtle | subtle | Only emissive meaning highlights |
| SSAO-lite | off | off | on (organ band) | Depth cueing in cavities |
| Depth of field | off | off | optional, off by default | Never hide content by default |
| Vignette | off | off | off | Banned: reduces legibility for style |

## Adaptive quality ladder

Frame time is monitored as a rolling p95 over 120 frames. Steps down (in order,
one step per 2 s of sustained over-budget; steps up only after 10 s headroom):

1. Pixel ratio 1.5 -> 1.25 -> 1.0 -> 0.85 (render scale; UI stays native).
2. Disable optional post passes (bloom, SSAO).
3. Reduce dynamic instance caps (blood cells, drifting proteins) by 25% steps.
4. Shift LOD bias one level coarser (doc 02 owns the bias value).
5. Reduce label update rate and shadow-map resolution (high tier).

Current tier and reason for the last change are visible in Settings > Performance
in plain language. A one-line note ('Reduced detail to keep motion smooth on this
computer') shows once per session when the ladder first steps down.

## GPU resource lifetime

- All GPU resources are owned by a ResourceManager with explicit create/dispose; content modules hold handles, never raw GPU objects.
- Geometry/texture uploads go through a per-frame budget queue (<= 4 MB/frame floor); a pack finishing download never causes a hitch.
- Eviction is LRU by last-drawn frame, coordinated with doc 02 streaming; evicting something on screen is a bug caught by a dev-build assertion.
- Buffer updates use partial writes with dirty ranges; re-uploading a whole instance buffer for one tint change is a review blocker.
- Memory accounting per category is exposed in the dev overlay and asserted in performance tests.

## Performance budgets (renderer)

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
| This subsystem | Renderer CPU (submit+cull) | <= 3 ms/frame | <= 2 ms/frame |

## Failure modes

| Failure | Behaviour |
| --- | --- |
| WebGPU unavailable | Silent fallback to WebGL2; About panel records backend |
| Device lost | Recreate resources from CPU descriptions; restore camera/selection; plain-language toast |
| Shader compile error | Dev: hard fail with log. Prod: unlit fallback material + Diagnostics entry |
| Out of GPU memory | Evict optional packs, drop a tier, retry once; never a blank canvas |
| No GPU context at all | Static 2D atlas fallback page with explanation + system requirements |

## Testing

### Unit tests
- Instance packing/unpacking, tint flag encoding, ID encode/decode round-trips.
- Frame-graph hazard validation rejects read-after-write without a barrier.
- Adaptive ladder state machine: step-down/up timing with synthetic frame times.

### Integration tests
- Both backends render canonical 12 views; cross-backend pixel diff within tolerance.
- Device-loss simulation mid-zoom restores identical selection and camera.
- Picking scripted pointer over nerve/DNA thin structures resolves right entity.

### Visual / golden tests
- Golden views per band x tier; membrane transparency scene; label occlusion scene.

### Performance tests (CI, floor-machine profile)
- Draw calls, triangles, GPU ms per pass on floor profile for the zoom tour.
- Upload queue: 40 MB pack arrival causes no frame > 50 ms.
- Shader compile total <= 300 ms on floor profile.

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

- Draw call per cell / per base pair / per blood cell. Instance or merge, always.
- Per-frame allocation in the render loop. Pool or preallocate.
- Reading back the full framebuffer for picking. One pixel region only.
- 4K textures, uncompressed textures, or textures without mipmaps.
- Hand-duplicated WGSL and GLSL that can drift apart.
- A visual effect that only works on WebGPU and carries learning content.
- Transparent everything because it 'looks biological'. See transparency policy.

## Acceptance checklist

- [ ] Zoom tour holds floor-tier budgets on both backends.
- [ ] Picking thin structures (nerve, DNA strand, vessel) reliable at 5x5 vote.
- [ ] Device-loss recovery restores state in < 2 s with no pack reload.
- [ ] All optional post off: scene still fully legible in every band.
- [ ] Dev overlay shows draw calls, triangles, instances, GPU ms, memory by category.

## Appendix: pipeline and buffer inventory

- Opaque instanced pipeline: vertex pull from instance buffer, core material, depth test/write on.
- Unique-mesh pipeline: same material chunks, per-mesh uniform block, merged where static.
- Transparent pipeline: depth write off, alpha blend, sorted by set centroid.
- ID pipeline: flat entity-index output, no lighting, half resolution, on demand only.
- Label overlay: 2D canvas batch, leader lines, cluster chips; no GPU text atlas needed.
- Post chain: tonemap always; FXAA floor; bloom/SSAO optional and removable.
- Buffers: instance transforms/tints/ids per set; visible-index compaction buffer; uniform ring buffer per frame.
- Bind-group layouts are versioned constants shared by WGSL/GLSL generation; a layout change bumps shader cache version.
- Pipeline creation is async where the API allows, during loading, with a progress indicator tied to real completion.
- GPU timestamp queries (where available) feed the dev overlay; absence degrades to CPU timing, never blocks.

### Definition of done for this document's subsystem

- [ ] Verified in implementation and covered by a test or review record: Opaque instanced pipeline.
- [ ] Verified in implementation and covered by a test or review record: Unique-mesh pipeline.
- [ ] Verified in implementation and covered by a test or review record: Transparent pipeline.
- [ ] Verified in implementation and covered by a test or review record: ID pipeline.
- [ ] Verified in implementation and covered by a test or review record: Label overlay.
- [ ] Verified in implementation and covered by a test or review record: Post chain.

## Detailed parameters and constants

Values below are normative defaults. Changing one requires updating its
test fixtures and, where a source is cited, the source record itself.

| Parameter | Value | Note |
| --- | --- | --- |
| Instance record | 56 bytes (12f transform + tint + id) | 60k instances = 3.4 MB |
| ID buffer | Half resolution, RGBA8 encoded index | On-demand render only |
| Pick vote | 5x5 neighbourhood, most frequent non-zero | Thin structures: nerves, DNA |
| Upload budget | 4 MB/frame floor, 8 MB typical | Queued, priority to visible sets |
| Shader compile | <= 300 ms total at startup | Pre-created during loading |
| Alpha layers | <= 3 overlapping by design | Content re-authored beyond that |
| Label DOM cap | 60 nodes, canvas beyond | 10 Hz collision resolution |
| Shadow map | 1024px, high tier, body/organ only | Off on floor/balanced |
| Pixel ratio ladder | 1.5 / 1.25 / 1.0 / 0.85 | UI always native resolution |
| Frame monitor | Rolling p95, 120 frames | Step down 2 s, up after 10 s |
| Texture cap | 1024px atlas, KTX2, mipmapped | No 4K on small objects |
| Geometry decode | Worker, meshopt/Draco | Main thread never decodes |

## Edge cases that must be handled

- GPU device lost during a handover cross-fade: restore ZoomState/selection first,
  rebuild resources, resume fade from stored handoverT.
- Instance set exceeds tier cap: LOD system thins by stable hash; renderer asserts and
  logs rather than truncating silently.
- Pointer leaves canvas mid-pick: cancel readback, clear hover, keep click selection.
- Two archetypes share geometry but differ in material variant: separate draws, shared
  buffer, no duplicate upload.
- Transparent vessel wall over flowing RBCs plus ghosted ribs: exactly the 3-layer alpha
  budget; a fourth layer in content review is rejected.
- High-DPR display on floor GPU: pixel-ratio ladder starts at 1.0, UI stays crisp, 3D
  softens gracefully.
- Shader compile fails on one backend in production: unlit fallback for that material,
  Diagnostics entry, scene remains usable.
- Label anchor behind camera: label hidden by projection test before occlusion test; no
  mirrored labels at screen edges.

## Implementation milestones for this subsystem

- R1: WebGL2 instanced grey-box + picking + labels (proves the floor).
- R2: WebGPU backend parity on canonical views; compute compaction.
- R3: Transparency policy scenes (vessel flow, membrane cutaway, ghost layers).
- R4: Adaptive ladder + dev overlay + per-pass GPU timing in CI.
- R5: Device-loss recovery and OOM degradation drills in automated tests.

## Worked example

Worked example — tissue field draw budget: 40,000 hepatocytes in view are one
archetype at two LOD levels = 2 instanced draws; capillary RBCs 6,000 = 1 draw;
matrix fibres 12,000 = 1 draw; labels batched = 1 canvas pass. Total scene draws
stay under 40 for the band, leaving most of the 180-draw floor budget for context
ghosting and UI-adjacent passes. If this scene ever needs 200 draws, the content
authoring — not the budget — is what changes.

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
