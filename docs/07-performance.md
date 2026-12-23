# 07 — Performance: Budgets for Weak Systems

> The numbers Biovia must hit on modest hardware — load time, frame rate, memory, asset size — and the adaptive-quality ladder that protects the zoom journey when hardware struggles.

| Field | Value |
|---|---|
| Project | Biovia — interactive biology lab |
| Status | Planning specification — not yet built |
| Languages | Persian (RTL) and English (LTR), both first-class |
| Creator | Amin |
| Creator on Telegram | @mozrd |
| Creator on Rubika | @angosht0 |
| Core journey | Human body → organ → tissue → cell → organelle → DNA / protein |

## Purpose of this document

Performance is a feature with a budget, not a hope. Biovia's learners include school computers, old phones, and integrated graphics; if the zoom stutters there, the vision fails there. This document sets measurable budgets and the degradation order that keeps learning intact.

All figures below are targets to be verified on a named weak-system profile `[Planned]` measurement. Until measured, they are commitments, not claims — PROGRESS.md records the measured truth per stage.

## Honesty labels

Every scientific or technical claim in Biovia carries one of these labels. Removing a label to make copy sound stronger is not allowed.

| Label | Meaning | Example |
|---|---|---|
| `[Verified fact]` | Consistent with a reputable biology source | The heart has four chambers |
| `[Simplification]` | True in outline, detail deliberately omitted | Cell membrane shown as a double wall |
| `[Illustrative]` | Shape aids understanding, not to scale | Organelles enlarged so they can be tapped |
| `[Estimate]` | Approximate number with uncertainty | Approximate number of cells in the body |
| `[Not medical advice]` | General education, never diagnosis or treatment | How a kidney filters blood |
| `[Planned]` | Not yet built or not yet tested | A mission mode in a future release |

## 1. Weak-system profile

Name the hardware or the budget means nothing.

- **Define one reference weak profile:** modest CPU, integrated GPU, limited RAM
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Record exact device or emulation settings in PROGRESS.md with results
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Test on the profile every stage, not only in the performance pass
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Development-machine numbers are reported separately and never substituted
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- A real low-end device joins the profile before release `[Planned]`
  - Performance check: measure this on the weak-system profile before calling it done.
- Profile changes require a decision-log entry with reasons
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Load and startup budgets

First paint fast, first zoom faster, depth on demand.

- Home screen interactive within a few seconds on a modest connection `[Planned]` target
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Initial download excludes deep-level assets; DNA loads when approached
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Body level assets prioritise silhouette and picking over surface detail
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Progressive enhancement:** labels and panels work while textures stream
  - Performance check: measure this on the weak-system profile before calling it done.
- Repeat visits use caching so the lab opens near-instantly offline `[Planned]`
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Load regressions fail the stage gate like test failures do
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Frame-rate budgets

Smooth zoom is the product; protect it first.

- Target a stable, comfortable frame rate during zoom transitions on the profile
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Frame time, not average fps alone, is measured to catch stutter
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Adaptive quality reacts within seconds when frame time degrades
  - Performance check: measure this on the weak-system profile before calling it done.
- Input latency from tap to highlight stays imperceptible at Light tier
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Animation counts reduce before navigation responsiveness ever does
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Thermal throttling on phones triggers tier reduction, not a freeze
  - Check: a first-time user can find this without being told a technical term first.

## 4. Memory budgets

Six levels of biology must not leak into a crash.

- Per-level GPU memory ceilings for geometry, textures, and instances
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Leaving a level disposes its exclusive resources deterministically
  - Performance check: measure this on the weak-system profile before calling it done.
- Repeated zoom in/out cycles show flat memory trend in tests
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Texture sizes cap per tier; hero textures only for the focused entity
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- JavaScript heap growth during missions is profiled, not guessed
  - Check: a first-time user can find this without being told a technical term first.
- Low-memory devices get Essential tier defaults automatically
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Asset size budgets

Every megabyte is a learner waiting.

- Total initial payload budget with per-level lazy chunks measured in CI
  - Performance check: measure this on the weak-system profile before calling it done.
- Geometry compression and texture compression are default, not optimisation later
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Procedural assets preferred partly because they download as code, not meshes
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Fonts subset for fa/en UI needs without breaking Persian glyph coverage
  - Check: a first-time user can find this without being told a technical term first.
- Audio, if added, is small, optional, and never blocks first interaction
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Asset additions report size delta in the stage evidence template
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Adaptive quality ladder

Degrade spectacle in a fixed order; never degrade learning.

- **First:** pixel ratio cap lowers; the scene softens, navigation stays exact
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Second:** instance counts and decorative animation reduce
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Third:** materials simplify, shadows and transparency effects switch off
  - Check: a first-time user can find this without being told a technical term first.
- **Fourth:** label density and ghost-context rendering reduce
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Never degraded:** breadcrumb, scale chip, picking accuracy, text content
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Tier recovery upward is gradual to avoid oscillation between tiers
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Rendering efficiency rules

Cheap frames by construction, not by rescue.

- **Instancing for all repeated biology:** cells, fibres, ribosomes, alveoli
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Draw-call budget per level, counted in performance tests
  - Check: a first-time user can find this without being told a technical term first.
- Materials and geometries shared; per-entity clones need justification
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Raycasting uses hit proxies and partitioning, not full-scene brute force
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Render loop pauses when hidden; no battery burn behind panels
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Shader complexity is tier-gated with simpler fallbacks compiled in
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Profiling workflow

Measure, change one thing, measure again.

- Capture frame-time traces for the full body-to-DNA journey per stage
  - Check: a first-time user can find this without being told a technical term first.
- Profile CPU and GPU separately; name the bottleneck before fixing it
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Keep before/after numbers in the stage report with the profile named
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Synthetic benchmarks complement, never replace, the real journey test
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Performance bugs get reproduction steps tied to level and entity
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Optimisations that harm honesty or accessibility are rejected outright
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. CI performance gates

Budgets enforced by machines, not memory.

- Bundle and asset size checks run on every change
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Headless render smoke test catches black frames and shader errors
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Zoom-state and content-schema tests guard the non-visual budgets
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Screenshot diffs flag layout regressions in fa and en
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- A scheduled weak-profile run records trend data in PROGRESS.md
  - Performance check: measure this on the weak-system profile before calling it done.
- Gate failures block stage completion until fixed or formally waived by creator
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Battery, heat, and longevity

A lab session should not cook a school laptop.

- Idle scenes reduce frame rate when nothing moves or is touched
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Background tabs stop rendering entirely
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Sustained-session test checks thermal behaviour on a phone `[Planned]`
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Quality defaults favour endurance over spectacle on battery power
  - Performance check: measure this on the weak-system profile before calling it done.
- No background network chatter; offline core means offline silence
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Long sessions show flat memory and stable frame time, or it is a bug
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Budget summary (targets to verify, not claims)

| Metric | Target on weak profile | Status |
|---|---|---|
| Home interactive | a few seconds, modest connection | `[Planned]` measurement |
| Zoom transition | smooth, no visible stutter | `[Planned]` measurement |
| Frame time | stable within tier budget | `[Planned]` measurement |
| Initial payload | home + body only, depth lazy | `[Planned]` measurement |
| Memory trend | flat over repeated zoom cycles | `[Planned]` measurement |
| Draw calls per level | within recorded per-level budget | `[Planned]` measurement |

## Degradation order

Pixel ratio → instance counts → decorative animation → materials/shadows →
label density → ghost context. Never: breadcrumb, scale, picking, text,
honesty labels, or the three-choice home screen.

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | Weak-system profile | Define one reference weak profile |
| 2 | Load and startup budgets | Home screen interactive within a few seconds on a modest connection `[Planned]` target |
| 3 | Frame-rate budgets | Target a stable, comfortable frame rate during zoom transitions on the profile |
| 4 | Memory budgets | Per-level GPU memory ceilings for geometry, textures, and instances |
| 5 | Asset size budgets | Total initial payload budget with per-level lazy chunks measured in CI |
| 6 | Adaptive quality ladder | First |
| 7 | Rendering efficiency rules | Instancing for all repeated biology |
| 8 | Profiling workflow | Capture frame-time traces for the full body-to-DNA journey per stage |
| 9 | CI performance gates | Bundle and asset size checks run on every change |
| 10 | Battery, heat, and longevity | Idle scenes reduce frame rate when nothing moves or is touched |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] Define one reference weak profile — Weak-system profile
- [ ] Record exact device or emulation settings in PROGRESS.md with results — Weak-system profile
- [ ] Test on the profile every stage, not only in the performance pass — Weak-system profile
- [ ] Home screen interactive within a few seconds on a modest connection `[Planned]` target — Load and startup budgets
- [ ] Initial download excludes deep-level assets; DNA loads when approached — Load and startup budgets
- [ ] Body level assets prioritise silhouette and picking over surface detail — Load and startup budgets
- [ ] Target a stable, comfortable frame rate during zoom transitions on the profile — Frame-rate budgets
- [ ] Frame time, not average fps alone, is measured to catch stutter — Frame-rate budgets
- [ ] Adaptive quality reacts within seconds when frame time degrades — Frame-rate budgets
- [ ] Per-level GPU memory ceilings for geometry, textures, and instances — Memory budgets
- [ ] Leaving a level disposes its exclusive resources deterministically — Memory budgets
- [ ] Repeated zoom in/out cycles show flat memory trend in tests — Memory budgets
- [ ] Total initial payload budget with per-level lazy chunks measured in CI — Asset size budgets
- [ ] Geometry compression and texture compression are default, not optimisation later — Asset size budgets
- [ ] Procedural assets preferred partly because they download as code, not meshes — Asset size budgets
- [ ] First — Adaptive quality ladder
- [ ] Second — Adaptive quality ladder
- [ ] Third — Adaptive quality ladder
- [ ] Instancing for all repeated biology — Rendering efficiency rules
- [ ] Draw-call budget per level, counted in performance tests — Rendering efficiency rules
- [ ] Materials and geometries shared; per-entity clones need justification — Rendering efficiency rules
- [ ] Capture frame-time traces for the full body-to-DNA journey per stage — Profiling workflow
- [ ] Profile CPU and GPU separately; name the bottleneck before fixing it — Profiling workflow
- [ ] Keep before/after numbers in the stage report with the profile named — Profiling workflow
- [ ] Bundle and asset size checks run on every change — CI performance gates
- [ ] Headless render smoke test catches black frames and shader errors — CI performance gates
- [ ] Zoom-state and content-schema tests guard the non-visual budgets — CI performance gates
- [ ] Idle scenes reduce frame rate when nothing moves or is touched — Battery, heat, and longevity
- [ ] Background tabs stop rendering entirely — Battery, heat, and longevity
- [ ] Sustained-session test checks thermal behaviour on a phone `[Planned]` — Battery, heat, and longevity

## Risks and failure modes

| Risk | Warning sign | Response |
|---|---|---|
| Cluttered interface | A beginner hesitates or taps randomly | Remove choices; hide advanced tools until needed |
| Inaccurate science claim | A number or shape with no source | Add a label and source, or remove the claim |
| Slow on weak hardware | Frame rate drops during zoom | Lower adaptive quality and level of detail |
| Getting lost while zooming | User cannot say where they are | Breadcrumb trail and back button always visible |
| Incomplete translation | English text inside the Persian UI | Translation-key completeness test in CI |
| Oversized assets | Long first load | Compression, lazy loading, and a size budget |

## How to verify

1. Run the app on the weak-system profile, not only on the development machine.
2. Start from the home screen with at most three choices and reach a cell unaided.
3. Travel the full body-to-DNA path, checking breadcrumb and scale at every level.
4. Switch between Persian and English; no missing strings, no broken layout.
5. Spot-check three random science claims against their sources and labels.
6. Repeat the same journey by keyboard and with reduced motion enabled.
7. Record the result with screenshots and measured numbers in PROGRESS.md.

## Open questions

- Which organs are complete in version 1, and which are overview-only?
- Are 3D models sourced or procedural, and what is each model's licence?
- What exactly is the minimum target hardware, and on what device is it tested?
- Who is the reference science source per area, and how often is it reviewed?

---

Biovia is created by **Amin** — Telegram: [@mozrd](https://t.me/mozrd) · Rubika: @angosht0

This document is a planning specification `[Planned]`; wherever it describes a capability that is not built yet, do not treat it as existing fact.
