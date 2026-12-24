# Biovia — Zoom Into Life

> A playful biology lab: start with the whole human body and zoom, step by step, into an organ, a tissue, a single cell, its organelles, and finally DNA and proteins.

| Field | Value |
|---|---|
| Project | Biovia — interactive biology lab |
| Status | Released v2.0.0 (stages 40–69 complete), see PROGRESS.md |
| Languages | Persian (RTL) and English (LTR), both first-class |
| Creator | Amin |
| Creator on Telegram | @mozrd |
| Creator on Rubika | @angosht0 |
| Core journey | Human body → organ → tissue → cell → organelle → DNA / protein |

## Purpose of this document

Biovia exists for one moment of understanding: the moment a learner sees that a body is made of organs, organs of tissues, tissues of cells, and cells of tiny working parts — and that DNA is the instruction book inside. Textbooks state this; Biovia lets you travel it.

This README is the front door. Detailed specifications live in `docs/00-vision.md` through `docs/07-performance.md`; the building agent follows `AGENTS.md` and `prompts/master-prompt.md`; honest build status lives in `PROGRESS.md`. Nothing here claims a feature exists until PROGRESS.md shows evidence `[Planned]`.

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

## 1. What Biovia is

A 3D biology lab, not a textbook with pictures and not a medical tool.

- **One continuous zoom:** body, organ, tissue, cell, organelle, DNA/protein — one journey, no disconnected mini-apps
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **A lab feeling:** tap, rotate, peel layers, compare sizes, ask 'what is this made of?' at every level
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Lively but tidy:** bright, friendly visuals with very few controls visible at any moment
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Honest science:** every claim labelled verified, simplified, illustrative, or estimate
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Not medical advice:** general education only, stated in the app `[Not medical advice]`
  - Performance check: measure this on the weak-system profile before calling it done.
- **Offline-friendly goal:** core exploration needs no server or account `[Planned]`
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. The zoom journey

Six levels, each answering a different question.

- **Body:** where is it, and which system does it belong to — skeleton, muscles, organs in place
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Organ:** what does it do, and what are its main parts — heart chambers, lung lobes, kidney regions
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Tissue:** what kind of material is this — muscle fibres, nerve bundles, epithelial sheets
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Cell:** what type of cell is this, and how is it specialised for its job
  - Performance check: measure this on the weak-system profile before calling it done.
- **Organelle:** what is the machinery inside — nucleus, mitochondria, ribosomes, membrane
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **DNA and protein:** how instructions become workers — gene, message, ribosome, folded protein
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Who it is for

Beginners first; depth is available but never forced.

- A curious child or adult with zero biology vocabulary succeeds in the first five minutes
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Students revising for school get missions and review matching the same zoom journey
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Teachers get a clean demonstration path without settings panels in the way `[Planned]`
  - Performance check: measure this on the weak-system profile before calling it done.
- Persian and English speakers are equal citizens, including full RTL layout
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Users on weak or old computers are a design target, not an afterthought
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Advanced detail hides behind a deliberate 'show more', never on the first screen
  - Check: a first-time user can find this without being told a technical term first.

## 4. Home screen: three choices, no more

The home screen is a promise that Biovia will not overwhelm.

- **Explore:** enter the body and zoom freely — the main door, visually dominant
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Missions:** short guided goals such as 'find where oxygen enters the blood'
  - Performance check: measure this on the weak-system profile before calling it done.
- **Library:** saved discoveries, review cards, glossary, and settings live here
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Nothing else on home:** no store, no news feed, no settings gear competing for attention
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Each choice is a large, labelled, tappable card with a plain-language subtitle
  - Check: a first-time user can find this without being told a technical term first.
- Returning users resume where they left off inside Explore, not through a menu maze
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Inside Explore

One canvas, floating panels, and always a way back.

- The 3D view fills the screen; panels float over it and can be dismissed
  - Performance check: measure this on the weak-system profile before calling it done.
- Breadcrumb trail shows Body / Heart / Muscle tissue / Cell so position is never a guess
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- A scale indicator states approximate real size at the current level `[Estimate]`
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Tap a part to name it in plain language first, scientific term second
  - Check: a first-time user can find this without being told a technical term first.
- Layer controls peel skin, muscle, or membrane only when that level supports it
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Back always moves one level out; a Body button returns to the whole body
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Honesty and safety

Trust is a feature; Biovia earns it by labelling its limits.

- Sizes are illustrative during zoom transitions and labelled `[Illustrative]`
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Cell counts and similar numbers are ranges, not fake-precise figures `[Estimate]`
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Disease content, if ever added, stays general and educational `[Not medical advice]`
  - Check: a first-time user can find this without being told a technical term first.
- No diagnosis, no symptom checker, no personal health data collection
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Sources for content are recorded in the content data, not only in a credits page
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Uncertain or contested points are either labelled or left out
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Languages: Persian and English

Both languages are written, not machine-patched.

- Persian UI is fully right-to-left, including panels, breadcrumbs, and mission text
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Scientific terms show the Persian term and the English/Latin term together
  - Check: a first-time user can find this without being told a technical term first.
- Numbers, units, and scale labels follow the active language's conventions
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Fonts must render Persian cleanly at small sizes on weak displays
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Language can switch at any moment without losing the current zoom position
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Missing translations fail the build in CI instead of silently showing English
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Technology and weak systems

Real 3D WebGL, engineered down to modest hardware.

- WebGL rendering with instancing for repeated structures such as cells and fibres
  - Check: a first-time user can find this without being told a technical term first.
- Adaptive quality tiers lower detail before frame rate becomes unpleasant
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Device pixel ratio is capped; a blurry-but-smooth view beats a sharp slideshow
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Assets load lazily per level — DNA assets are not downloaded on the home screen
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- A 2D fallback explains itself if WebGL is unavailable, instead of a black canvas
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Performance budgets in docs/07-performance.md are tested, not hoped for
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. For contributors and the building agent

Read in order; build in stages; prove, don't claim.

- Read AGENTS.md first, then docs 00 to 07 in order, then prompts/master-prompt.md
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Work stage by stage as defined in PROGRESS.md; one stage, one evidence report
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- A stage is done only with tests, screenshots, and performance numbers attached
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Never invent biology content to fill a screen; label or omit instead
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Keep the home screen at three choices even when new features arrive
  - Performance check: measure this on the weak-system profile before calling it done.
- Update PROGRESS.md in the same change as the work it describes
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Creator and status

Who made this, and where it honestly stands.

- **Creator:** Amin — Telegram @mozrd, Rubika @angosht0, credited in the app's creator corner
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Current status:** specification phase; the app itself is not built yet `[Planned]`
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Roadmap stages and their evidence are tracked in PROGRESS.md as work lands
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Feedback route is the creator's Telegram until an in-app channel exists `[Planned]`
  - Performance check: measure this on the weak-system profile before calling it done.
- Licence and asset credits must be decided before any public release
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- If this README and PROGRESS.md disagree, PROGRESS.md is the truth about status
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Zoom levels at a glance

| Level | You see | Guiding question | Typical scale `[Estimate]` |
|---|---|---|---|
| Body | Whole human, systems in place | Where is it? | ~1.7 m |
| Organ | Heart, lung, kidney, brain… | What does it do? | centimetres |
| Tissue | Fibres, sheets, bundles | What material is this? | millimetres |
| Cell | One specialised cell | How is it built for its job? | ~10–30 µm |
| Organelle | Nucleus, mitochondria, ribosome | What machinery is inside? | ~0.1–10 µm |
| DNA / protein | Gene, message, folded protein | How do instructions become workers? | nanometres |

## Repository map

| Path | Contents |
|---|---|
| `README.md` / `README.fa.md` | This front door, in English and Persian |
| `AGENTS.md` | Rules for the building agent |
| `PROGRESS.md` | Honest stage-by-stage status and evidence |
| `prompts/master-prompt.md` | The single prompt that starts the build |
| `docs/00-vision.md` … `docs/07-performance.md` | The full specification |

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | What Biovia is | One continuous zoom |
| 2 | The zoom journey | Body |
| 3 | Who it is for | A curious child or adult with zero biology vocabulary succeeds in the first five minutes |
| 4 | Home screen: three choices, no more | Explore |
| 5 | Inside Explore | The 3D view fills the screen; panels float over it and can be dismissed |
| 6 | Honesty and safety | Sizes are illustrative during zoom transitions and labelled `[Illustrative]` |
| 7 | Languages: Persian and English | Persian UI is fully right-to-left, including panels, breadcrumbs, and mission text |
| 8 | Technology and weak systems | WebGL rendering with instancing for repeated structures such as cells and fibres |
| 9 | For contributors and the building agent | Read AGENTS.md first, then docs 00 to 07 in order, then prompts/master-prompt.md |
| 10 | Creator and status | Creator |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] One continuous zoom — What Biovia is
- [ ] A lab feeling — What Biovia is
- [ ] Lively but tidy — What Biovia is
- [ ] Body — The zoom journey
- [ ] Organ — The zoom journey
- [ ] Tissue — The zoom journey
- [ ] A curious child or adult with zero biology vocabulary succeeds in the first five minutes — Who it is for
- [ ] Students revising for school get missions and review matching the same zoom journey — Who it is for
- [ ] Teachers get a clean demonstration path without settings panels in the way `[Planned]` — Who it is for
- [ ] Explore — Home screen: three choices, no more
- [ ] Missions — Home screen: three choices, no more
- [ ] Library — Home screen: three choices, no more
- [ ] The 3D view fills the screen; panels float over it and can be dismissed — Inside Explore
- [ ] Breadcrumb trail shows Body / Heart / Muscle tissue / Cell so position is never a guess — Inside Explore
- [ ] A scale indicator states approximate real size at the current level `[Estimate]` — Inside Explore
- [ ] Sizes are illustrative during zoom transitions and labelled `[Illustrative]` — Honesty and safety
- [ ] Cell counts and similar numbers are ranges, not fake-precise figures `[Estimate]` — Honesty and safety
- [ ] Disease content, if ever added, stays general and educational `[Not medical advice]` — Honesty and safety
- [ ] Persian UI is fully right-to-left, including panels, breadcrumbs, and mission text — Languages: Persian and English
- [ ] Scientific terms show the Persian term and the English/Latin term together — Languages: Persian and English
- [ ] Numbers, units, and scale labels follow the active language's conventions — Languages: Persian and English
- [ ] WebGL rendering with instancing for repeated structures such as cells and fibres — Technology and weak systems
- [ ] Adaptive quality tiers lower detail before frame rate becomes unpleasant — Technology and weak systems
- [ ] Device pixel ratio is capped; a blurry-but-smooth view beats a sharp slideshow — Technology and weak systems
- [ ] Read AGENTS.md first, then docs 00 to 07 in order, then prompts/master-prompt.md — For contributors and the building agent
- [ ] Work stage by stage as defined in PROGRESS.md; one stage, one evidence report — For contributors and the building agent
- [ ] A stage is done only with tests, screenshots, and performance numbers attached — For contributors and the building agent
- [ ] Creator — Creator and status
- [ ] Current status — Creator and status
- [ ] Roadmap stages and their evidence are tracked in PROGRESS.md as work lands — Creator and status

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

> Stages: 40 small stages (00–39) in `docs/stages/`; each original stage was split into Part A / Part B. Work one stage at a time, in order.


---

## Biovia v2 (stages 40–69, released as 2.0.0)

The v2 combined huge update is graphics-only (never gameplay) plus a spacious
tidy UI, stronger runtime lightness, deeper hand-authored biology, FA/EN and
accessibility. Honest summary of what is built and measured:

- **Graphics:** procedural PBR material library (nine kinds, tier-capped
  procedural albedo/normal/roughness maps), per-tier cinematic lighting rig
  (fog, soft shadows, light shafts, exposure adaptation), post chain (optional
  DOF, bloom, FXAA, vignette/grain; env probe reflections), GPU-animated
  instanced blood cells and ambient/organ FX particles, skin SSS **approximation**
  (rim shell, high/ultra only), organ heartbeat/lung/brain/liver/kidney idle
  animation, living SVG/DOM labs (tissue, cell, organelle, DNA/RNA/protein,
  micro, plants, ecology, evolution, physiology, genetics) with ambient
  tier-capped particles.
- **Weak-system behaviour:** quality tiers potato→ultra auto-detected and
  overridable; frame-time governor steps tier down; DPR capped; particles,
  shadows, post effects and texture resolution shrink with tier; frames pause
  when hidden/off-screen and dispose on exit; battery saver lowers tier when
  unplugged ≤20% (where Battery Status API exists). Measured weak profile is
  Chromium headless SwiftShader software WebGL + 4× CPU throttle (container
  lower bound, not real GPU).
- **UI:** design tokens 2.0, canvas-dominant explore (≥75% viewport), floating
  panels/sheets, maximum three home choices, animated micro-interactions with
  reduced-motion stop, floating first-journey guide (home → body → heart →
  cell → DNA).
- **Biology depth:** 18/18 atlas parts with plain + expert layers, 5 tissue
  scenes, molecular facts with ranged `[Estimate]` numbers, 8 cell
  misconception cards, 51 glossary terms, 319 quiz questions, 30 missions —
  all bilingual and sourced.
- **Release:** v2.0.0 at https://github.com/khiyarusa/Biovia/releases/tag/v2.0.0 with web zip + unsigned desktop bundles and `SHA256SUMS` (`docs/release-checksums-2.0.0.txt`).
- **Honesty limits:** the 3D body/labs use procedural `[Illustrative]`
  geometry, not a licensed medical atlas; SVG/DOM labs are not 3D PBR;
  real-GPU and physical-device FPS and a human science review remain open
  gaps. See `docs/honesty-audit-v2.md`, `docs/a11y-v2.md`,
  `docs/release-notes-2.0.0.md` and `PROGRESS.md`.

Created by **Amin** — Telegram [@mozrd](https://t.me/mozrd) · Rubika @angosht0.
