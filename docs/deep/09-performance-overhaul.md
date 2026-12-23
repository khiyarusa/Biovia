# 09 — Performance Overhaul

> Deep specification for making Biovia fast on weak hardware without making
> it crude. Companions: `07-ecology-evolution.md` (sim budgets),
> `08-data-ui-polish.md` (chart/data rules), `13-interaction-visual-language.md`
> (what the visuals must still feel like).

## 1. Target hardware (design for these, not for the dev machine)

| Profile | Example class | RAM | GPU | Role |
|---|---|---|---|---|
| Weak | Old Android / school laptop, integrated GPU | 2–4 GB | Shared, WebGL1-class | Must run everything, reduced fidelity |
| Typical | Mid phone / 5-year-old laptop | 4–8 GB | Integrated modern | Full fidelity |
| Strong | Recent phone / desktop | 8 GB+ | Discrete or strong iGPU | Full fidelity + headroom |

- The weak profile is a release gate, not a nice-to-have: schools are a
  primary audience and their machines are old.
- Heavy builds (installers, asset processing) happen in CI; the shipped
  app never compiles shaders from source at first launch if avoidable
  (precompiled/pipeline-cached where the platform allows).

## 2. Budgets (hard numbers, enforced in CI where possible)

| Metric | Weak | Typical | Notes |
|---|---|---|---|
| Cold start to interactive | ≤ 3.0 s | ≤ 1.5 s | Home screen usable, not just splash |
| Screen transition | ≤ 300 ms | ≤ 200 ms | Perceived, with skeleton if needed |
| Frame time, sim scenes | ≤ 33 ms (30 fps) | ≤ 16.7 ms (60 fps) | p95, not average |
| Input latency (drag) | ≤ 50 ms | ≤ 32 ms | Pointer move → pixels |
| JS bundle (initial) | ≤ 600 KB gz | same | Rest lazy-loaded per mode |
| Total install size | ≤ 120 MB | same | Assets compressed, no raw video |
| Memory, heaviest scene | ≤ 350 MB | ≤ 600 MB | Measured, not guessed |
| Battery, 30 min sim | ≤ 6% | ≤ 4% | Balanced quality profile |
| CLS (layout shift) | ≤ 0.05 | ≤ 0.05 | Skeletons match final layout |

- A budget regression > 10% on any row blocks merge until explained or
  fixed. "It felt fine on my machine" is not data.

## 3. Rendering architecture

### 3.1 Layered canvases

1. **Simulation canvas** (WebGL2, WebGL1 fallback): cells, agents,
   particles, organelles — everything numerous or moving.
2. **Chart canvas** (2D): axes, lines, labels; redrawn only when data or
   viewport changes, never per animation frame by default.
3. **DOM/UI layer**: panels, buttons, text. No per-agent DOM nodes, ever.

- Canvases are composited by the browser/OS; the app never reads back
  pixels except for thumbnails/export (idle-time, downscaled).

### 3.2 Instancing and batching

- Agents/particles/organelles render as instanced quads or low-poly meshes
  with per-instance attributes (position, scale, colour, phase).
- One draw call per entity *type*, not per entity. Target ≤ 40 draw calls
  in the heaviest scene.
- Sprite atlases for icons/organelles; no per-sprite texture binds.
- Lines (food-web edges, phylogeny branches) batched into one buffer,
  updated only when the graph changes.

### 3.3 Adaptive quality

Quality controller samples frame time over a rolling 60-frame window and
steps through tiers with hysteresis (no oscillation):

| Tier | Pixel ratio cap | Particles | Shadows/blur | Agent cap |
|---|---|---|---|---|
| High | 2.0 | 100% | On | Full |
| Balanced | 1.5 | 60% | Soft only | Full |
| Battery | 1.0 | 30% | Off | 70% |
| Emergency | 0.85 | 10% | Off | 50% |

- User can pin a tier in settings (doc 08 §19); auto is default.
- Quality changes never alter simulation results — only pixels. A run
  replayed at Battery produces identical numbers to High (test §10).
- Downgrade is silent; upgrade waits for 5 s of headroom. No popups.

### 3.4 Level of detail (LOD)

- Cells: full organelle detail when ≤ 12 cells on screen; simplified
  membrane+nucleus at 13–200; coloured discs with labels beyond.
- Ecology agents: sprite → dot → density heatmap as counts grow; the
  chart remains the source of truth at every LOD.
- Labels: collision-aware declutter; at most 24 labels on canvas, rest on
  hover/tap.

## 4. Simulation performance

- Fixed-timestep sim decoupled from rendering (doc 07 §10); render
  interpolates between steps when sim rate < frame rate.
- ODE models (population, physiology) are trivially cheap; the cost is
  agent scenes. Agent interaction uses a spatial hash grid, cell size =
  interaction radius; neighbour checks O(1) amortised.
- Agent caps: beginner scenes ≤ 3,000 visible agents; advanced ≤ 10,000
  with dots LOD. Caps are in the preset, not hard-coded per screen.
- Heavy sims (drift replicates, island colonisation, mutation sweeps) run
  in a Web Worker; UI thread only receives downsampled series
  (≤ 1,000 points per line) at ≤ 10 Hz.
- Worker protocol: `init(params, seed)`, `step(n)`, `series()`, `stop()`;
  transferable ArrayBuffers for series, no structured-clone of big arrays.
- Pause when tab/app hidden; resume without a time jump (accumulator
  clamped). Background CPU use ≈ 0.

## 5. Startup and loading

- Code-split by mode: home + one mode in initial bundle; other modes,
  chart extras, and the 128-experiment catalog load on demand.
- Reference data split by domain (cell / physiology / ecology) and parsed
  lazily; JSON parsed off-thread for the largest tables.
- Fonts subset (FA + EN + scientific symbols); `font-display: swap` with
  metric-matched fallback to avoid layout shift.
- First paint must not wait for: search index, thumbnails, analytics
  (there are none), or update checks.
- Prefetch the most likely next mode during idle time on Typical+;
  never prefetch on metered/weak profiles.

## 6. Memory discipline

- Object pools for agents/particles; no allocation inside the frame loop.
- Series storage as `Float32Array` ring buffers with fixed capacity;
  downsampling for display, full resolution only in export recompute.
- Image assets: WebP/AVIF where supported, sized to display size ×2 max;
  decode off-thread (`createImageBitmap`) and cache with an LRU cap.
- Leak checks: enter/exit each mode 20× in test, heap growth < 5 MB,
  WebGL resources (buffers/textures/programs) explicitly disposed.

## 7. Charts performance

- Canvas 2D with DPR cap matching quality tier; static layers (grid,
  axes) cached on an offscreen canvas, data layer redrawn on change.
- Line series decimated to ≤ 2 points per horizontal pixel (min/max
  bucket decimation so peaks survive — honesty and speed agree here).
- Crosshair/tooltip updates throttled to animation frame; no layout reads
  in pointer handlers (cached bounding rect, invalidated on resize).

## 8. Network and offline

- Core app: zero network requirement. Updates and optional content packs
  are the only network use, always user-visible and resumable.
- No runtime CDN dependencies; everything ships in the bundle/installer
  (also a privacy and school-firewall requirement).

## 9. Profiling workflow

1. Reproduce on the weak profile (throttled CPU 4×, GPU emulation or real
   device from the test shelf).
2. Capture: frame-time histogram, long-task list, heap snapshot, draw
   calls, worker step time.
3. Fix the top cost only; re-measure; record before/after in the PR.
4. Add a regression benchmark if the hotspot was structural.

- Benchmarks live in-repo (`bench/`): scene fixtures (3k agents, food web
  60 nodes, drift 40 replicates, cell scene 200 cells) run headless in CI
  with budget assertions from §2.
- Real-device pass each release: one weak Android, one old Windows laptop,
  one typical phone. Results logged in the release notes.

## 10. Correctness under optimisation

- Determinism test: same seed/params at every quality tier and on worker
  vs. main thread ⇒ identical series hash.
- Decimation test: displayed peak = true peak within 1% (min/max buckets).
- LOD test: switching LOD never changes counts, labels' values, or chart.
- Numerical tests from doc 07 §12 run against the optimised code path,
  not a separate "reference" implementation.

## 11. Anti-patterns (banned, with reasons)

| Anti-pattern | Why banned |
|---|---|
| DOM node per agent/particle | Layout thrash, memory blow-up |
| `setInterval` sim tied to frame rate | Non-deterministic, battery drain |
| Reading canvas pixels per frame | GPU→CPU stall |
| Unbounded series arrays | Slow leak in long runs |
| Blur/shadow on moving large surfaces | Fill-rate killer on weak GPUs |
| Loading all modes/data at startup | Cold-start budget |
| JSON.parse of MBs on UI thread | Long task, frozen first paint |
| Optimising without a profile | Wasted effort, new bugs |

## 12. Graceful degradation ladder

If even Emergency tier cannot hold 30 fps on a device:

1. Reduce agent cap further and say so in-scene ("Showing 1,500 of 3,000
   agents — numbers in the chart are complete").
2. Offer "chart-only mode" for that experiment (full model, no agents).
3. Never degrade: numeric accuracy, honesty labels, accessibility,
   autosave. Pixels degrade; truth does not.

## 13. Per-scene performance profiles

Each heavy scene declares its profile in code; CI benchmarks the fixture.

| Scene | Dominant cost | Strategy | Weak-profile cap |
|---|---|---|---|
| Cell explorer (3D-ish organelles) | Fill rate, transparency sorting | Instanced organelles, ≤ 3 transparent layers, no per-organelle shadows | 200 cells LOD discs |
| Agent ecology (predator/prey dots) | Neighbour checks | Spatial hash, typed arrays, worker stepping | 1,500 visible agents |
| Food-web editor | Layout + edge drawing | Batched lines, layout on change only, no physics layout by default | 60 nodes |
| Drift replicates | Series volume | Worker + decimation to 1k pts/line | 40 lines |
| Physiology traces (ECG-like) | Redraw rate | Ring buffer, dirty-rect redraw, 30 Hz trace cap | 4 traces |
| Phylogeny builder | Tree layout | Layout memoised by trait-matrix hash | 32 taxa |
| Nutrient-cycle diagram | Arrow width animation | Precomputed paths, width via shader uniform | Static on Battery |
| Library grid (200 saves) | Image decode | Lazy thumbnails, virtualised list, LRU cache | 60 fps scroll |

- A scene that cannot meet its profile on the weak device ships with the
  chart-only fallback (doc 09 §12) rather than shipping slow.
- Transparency is the silent killer on integrated GPUs: overlapping
  translucent membranes are capped, and "glass" UI blur never sits over
  the simulation canvas.

## 14. Main-thread discipline

- No task > 50 ms on the UI thread during interaction (long-task budget);
  parsing, layout of big graphs, thumbnail generation, and export
  serialisation are chunked or moved to workers/idle callbacks.
- Resize/orientation changes debounce 120 ms and reuse buffers; rotating
  a phone mid-sim must not reset the run or drop below 20 fps.
- Pointer handlers do no layout reads; geometry cached on resize.
- Timers: one central scheduler (rAF) drives sim/render/UI updates;
  scattered `setInterval`s are banned (drift, battery, pause bugs).

## 15. Asset pipeline

- Source art (SVG icons, illustrations) optimised at build: path
  simplification, shared defs, no embedded raster in SVG.
- Raster images: AVIF/WebP with PNG fallback, generated at 1×/2× only,
  total image payload budget 25 MB, audited in CI.
- Audio (optional UI sounds): short Opus clips, ≤ 200 KB total, lazy.
- Fonts: subset per language + symbols; FA and EN subsets load only for
  the active language, the other prefetches on idle (Typical+ only).
- Dead-asset check in CI: unreferenced assets fail the build report.

## 16. Caching and storage performance

- Reference data and presets: immutable, versioned, cached aggressively;
  user data: write-behind autosave (doc 08) never blocks a frame.
- Library thumbnails stored as small WebP; regeneration is idle-time.
- Storage quota guard: warn at 80% of granted quota with a cleanup path
  (oldest thumbnails first, never user parameters).
- Database queries indexed by mode/date; library search over 1,000 saves
  < 100 ms on weak profile (benchmarked fixture).

## 17. Measuring in the field (without tracking users)

- Built-in diagnostics screen (doc 08 §15) can show: device profile,
  current quality tier, p95 frame time of the last scene, memory estimate.
  The user may copy it into a bug report; nothing is sent automatically.
- Performance bugs require: device, scene/experiment ID, quality tier,
  and the diagnostics snapshot. "It's slow" gets a kind request for these.

## 18. Optimisation backlog (ordered, do in this order)

1. Worker-ise all agent sims; downsampled series to UI (biggest win).
2. Instancing for organelles/agents; draw-call audit per scene.
3. Chart static-layer caching + min/max decimation.
4. Code-split modes; lazy reference data; font subsetting.
5. Adaptive quality controller with hysteresis.
6. LOD system for cells/agents/labels.
7. Asset audit: image formats/sizes, dead assets, atlas packing.
8. Long-task elimination pass with the scheduler (§14).
9. Memory pools + leak test in CI.
10. Weak-device lab pass; chart-only fallbacks where needed.

Each item lands with before/after numbers on the weak profile; an
optimisation without numbers is a refactor and is labelled as such.

## 19. What we will not do for speed

- Reduce numeric accuracy, timestep quality, or replicate counts silently.
- Remove honesty labels, equations panels, or accessibility features.
- Cap experiment parameter ranges to make scenes cheaper (cap agents,
  not science).
- Ship a "lite" separate app with less content for weak devices; one app,
  adaptive fidelity, same learning.

## 20. Performance review in code review

- PR template asks: "Weak-profile numbers before/after, or why N/A."
- Reviewers reject: new dependency without bundle-size note, new canvas
  layer without draw-call estimate, new asset without size budget check.
- A rotating "performance owner" per release runs the device-lab pass
  (§9) and signs the budget table (§2) in the release notes.
- Optimisation work is scheduled, not heroic: one backlog item (§18)
  per release minimum until all budgets hold with 20% headroom.

## 21. Acceptance criteria

- [ ] All §2 budgets met on weak + typical profiles, CI-enforced.
- [ ] Heaviest scenes: ≤ 40 draw calls, p95 frame ≤ budget.
- [ ] Quality-tier determinism and decimation tests green.
- [ ] 20× mode enter/exit leak test green.
- [ ] Cold start ≤ 3 s on weak device, measured on hardware, logged.
- [ ] Chart-only fallback reachable and complete for every agent scene.

- [ ] Performance owner sign-off recorded for the release (§20).
- [ ] No PR merged with unexplained >10% budget regression (§2).
- [ ] Diagnostics snapshot (§17) verified on weak device before release.
- [ ] Chart-only fallback (§12) reachable from every agent scene.
- [ ] Long-task budget (§14) checked with interaction trace.
- [ ] Asset payload audit (§15) within budget in CI report.
