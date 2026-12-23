# 04 — 3D and WebGL: Real Depth on Modest Hardware

> How Biovia renders a body you can zoom into — scene structure, instancing, materials, picking, labels, and the fallback when WebGL is unavailable.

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

The 3D view is where Biovia either feels alive or feels like a slideshow. This document specifies a renderer that is honest about biology, generous to beginners, and engineered down to integrated graphics and old phones.

Technology choice `[Planned]`: WebGL via a maintained library such as Three.js, with procedural geometry preferred over heavy models. The choice is revisable; the performance budgets in docs/07 are not.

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

## 1. Renderer foundations

Boring, proven plumbing under a lively surface.

- One renderer, one scene graph per zoom level, shared materials where possible
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Colour management and tone mapping set once, tested in both themes
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Antialiasing strategy adapts to quality tier instead of being fixed
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- The render loop pauses when the tab or panel state makes it invisible
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Context-loss handling restores the scene or shows the 2D fallback calmly
  - Performance check: measure this on the weak-system profile before calling it done.
- No renderer feature may require a discrete GPU to reach a cell
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Scene structure per level

Each stop is a stage set built from content data.

- **Body:** stylised human with system layers that peel in a defined order
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Organ:** hero organ centred, neighbours ghosted for context
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Tissue:** repeating units — fibres, sheets, bundles — built by instancing
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Cell:** membrane, cytoplasm, and organelles as distinct pickable groups
  - Performance check: measure this on the weak-system profile before calling it done.
- **Organelle:** hero structure with its internal parts labelled on demand
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **DNA/protein:** helix, message, ribosome, and folding chain as a staged scene
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Instancing and repetition

Biology repeats; the GPU should hear about it once.

- Cells in tissue, alveoli, villi, fibres, and ribosomes render as instances
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Per-instance colour and slight scale variation prevent a stamped look
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Instance counts scale with quality tier before frame rate suffers
  - Performance check: measure this on the weak-system profile before calling it done.
- Picking maps an instance back to its entity type, not a unique record
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Animation of many instances uses shader or batched updates, not per-object JS
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Instance budgets per level are recorded and enforced in performance tests
  - Check: a first-time user can find this without being told a technical term first.

## 4. Geometry and assets

Procedural first, licensed models only with paperwork.

- Procedural geometry for cells, organelles, fibres, and molecules by default
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Body and organ shapes may use sourced models with recorded licences
  - Performance check: measure this on the weak-system profile before calling it done.
- Every asset carries licence, source, and size in the repo beside it
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Geometry is decimated to level-appropriate detail; hero detail only when close
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Assets load lazily per level and unload on exit where memory demands
  - Check: a first-time user can find this without being told a technical term first.
- No asset ships without a weak-tier version or a procedural substitute
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Materials and lighting

Readable structure beats photorealism every time.

- Soft, matte materials with gentle speculars; wet-look excess is avoided
  - Performance check: measure this on the weak-system profile before calling it done.
- System colour families stay consistent from body down to cell
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Lighting is a small fixed rig, not dynamic shadow theatre
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Shadows, if used, are cheap, tier-gated, and never required for readability
  - Check: a first-time user can find this without being told a technical term first.
- Transparency is used sparingly; sorting artefacts are a known beginner-confuser
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Colour-blind-safe distinctions pair colour with shape, label, or pattern
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Picking and highlighting

Tapping a part must feel generous and certain.

- Raycast picking with enlarged invisible hit proxies for small structures
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Hover or first tap highlights and names; second action zooms
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Highlight style is consistent:** outline or emissive lift, never colour alone
  - Check: a first-time user can find this without being told a technical term first.
- The parts list mirrors picking for keyboard and screen-reader users
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Picking cost is bounded:** spatial partitioning or proxy-only raycasts
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- A tap that hits nothing does nothing harmful and keeps orientation
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Labels in 3D

Labels serve the scene; they do not wallpaper it.

- Labels appear for the focused part and on demand, not for everything at once
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Leader lines connect label to structure without crossing the subject
  - Check: a first-time user can find this without being told a technical term first.
- Label text is HTML overlay for crisp fa/en typography and RTL correctness
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Labels fade or collapse when they would overlap into unreadability
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Scientific and plain names follow the panel rule:** plain first
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Label density is a quality and accessibility setting, defaulting to sparse
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Animation

Life-like motion, budgeted like everything else.

- Heartbeat, breathing, blood flow, and ciliary motion where they teach function
  - Check: a first-time user can find this without being told a technical term first.
- Molecular animation shows process steps, pausable and scrubbable `[Planned]`
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Animation state pauses with the render loop and respects reduced motion
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Skeletal or morph animation is tier-gated; shader motion is preferred
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Animation never moves a pick target faster than a beginner can tap it
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Every animation has a still frame that still teaches the same point
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Quality tiers

Four named tiers, chosen adaptively, overridable manually.

- **Ultra:** full detail for strong hardware, never the default assumption
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Balanced:** the intended experience on a typical laptop or phone
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Light:** reduced instances, capped pixel ratio, simpler materials
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Essential:** minimal scene that preserves the full zoom journey and labels
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Tier changes are smooth, announced subtly, and never lose navigation state
  - Performance check: measure this on the weak-system profile before calling it done.
- The current tier is visible in Library settings with a plain explanation
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Fallbacks

When 3D cannot run, learning still can.

- **WebGL unavailable:** 2D illustrated path with the same breadcrumb and content
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Context loss mid-session:** restore attempt, then fallback with state preserved
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Very weak GPU:** Essential tier first, fallback offered, never forced silently
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Fallback content reuses entity data, so science stays identical
  - Performance check: measure this on the weak-system profile before calling it done.
- Fallback is tested in CI by simulating missing WebGL
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- The fallback explains itself in plain fa/en without technical blame
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Per-level rendering notes

| Level | Hero geometry | Instanced elements | Main risk |
|---|---|---|---|
| Body | Stylised human, layered systems | — | Model licence and size |
| Organ | Hero organ, ghosted neighbours | Vessels, chambers detail | Transparency sorting |
| Tissue | Fibre/sheet architecture | Cells, fibres, capillaries | Instance count |
| Cell | Membrane and organelles | Ribosomes, vesicles | Label clutter |
| Organelle | Internal structure | Cristae, pores, subunits | Over-detailing |
| DNA / protein | Helix, ribosome, chain | Bases, amino acids | Process clarity |

## Renderer acceptance checks

- Full zoom journey completes on the Essential tier without a black frame.
- Picking every hero part succeeds with enlarged hit proxies on a small phone.
- Leaving and re-entering a level ten times shows no memory growth trend.

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | Renderer foundations | One renderer, one scene graph per zoom level, shared materials where possible |
| 2 | Scene structure per level | Body |
| 3 | Instancing and repetition | Cells in tissue, alveoli, villi, fibres, and ribosomes render as instances |
| 4 | Geometry and assets | Procedural geometry for cells, organelles, fibres, and molecules by default |
| 5 | Materials and lighting | Soft, matte materials with gentle speculars; wet-look excess is avoided |
| 6 | Picking and highlighting | Raycast picking with enlarged invisible hit proxies for small structures |
| 7 | Labels in 3D | Labels appear for the focused part and on demand, not for everything at once |
| 8 | Animation | Heartbeat, breathing, blood flow, and ciliary motion where they teach function |
| 9 | Quality tiers | Ultra |
| 10 | Fallbacks | WebGL unavailable |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] One renderer, one scene graph per zoom level, shared materials where possible — Renderer foundations
- [ ] Colour management and tone mapping set once, tested in both themes — Renderer foundations
- [ ] Antialiasing strategy adapts to quality tier instead of being fixed — Renderer foundations
- [ ] Body — Scene structure per level
- [ ] Organ — Scene structure per level
- [ ] Tissue — Scene structure per level
- [ ] Cells in tissue, alveoli, villi, fibres, and ribosomes render as instances — Instancing and repetition
- [ ] Per-instance colour and slight scale variation prevent a stamped look — Instancing and repetition
- [ ] Instance counts scale with quality tier before frame rate suffers — Instancing and repetition
- [ ] Procedural geometry for cells, organelles, fibres, and molecules by default — Geometry and assets
- [ ] Body and organ shapes may use sourced models with recorded licences — Geometry and assets
- [ ] Every asset carries licence, source, and size in the repo beside it — Geometry and assets
- [ ] Soft, matte materials with gentle speculars; wet-look excess is avoided — Materials and lighting
- [ ] System colour families stay consistent from body down to cell — Materials and lighting
- [ ] Lighting is a small fixed rig, not dynamic shadow theatre — Materials and lighting
- [ ] Raycast picking with enlarged invisible hit proxies for small structures — Picking and highlighting
- [ ] Hover or first tap highlights and names; second action zooms — Picking and highlighting
- [ ] Highlight style is consistent — Picking and highlighting
- [ ] Labels appear for the focused part and on demand, not for everything at once — Labels in 3D
- [ ] Leader lines connect label to structure without crossing the subject — Labels in 3D
- [ ] Label text is HTML overlay for crisp fa/en typography and RTL correctness — Labels in 3D
- [ ] Heartbeat, breathing, blood flow, and ciliary motion where they teach function — Animation
- [ ] Molecular animation shows process steps, pausable and scrubbable `[Planned]` — Animation
- [ ] Animation state pauses with the render loop and respects reduced motion — Animation
- [ ] Ultra — Quality tiers
- [ ] Balanced — Quality tiers
- [ ] Light — Quality tiers
- [ ] WebGL unavailable — Fallbacks
- [ ] Context loss mid-session — Fallbacks
- [ ] Very weak GPU — Fallbacks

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
