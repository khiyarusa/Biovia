# 06 — Learning and Accessibility: Missions, Review, and Everyone Included

> How Biovia teaches without lecturing — guided missions, gentle quizzes, spaced review — and how every learner, including keyboard, screen-reader, and reduced-motion users, travels the same zoom path.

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

Explore builds curiosity; Missions and Library turn curiosity into memory. This document specifies the learning layer so it stays glued to the zoom journey instead of becoming a trivia game beside it, and the accessibility requirements that are release gates, not polish.

Accessibility here is concrete: keyboard paths, text equivalents, motion control, contrast, target sizes, and Persian RTL correctness — each testable, each attached to a stage gate.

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

## 1. Learning model

Curiosity first, guidance second, testing last and gently.

- Free exploration is always available and never locked behind missions
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Missions give a goal inside the zoom path, such as tracing oxygen's route
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Feedback explains the biology, not just right or wrong
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Review resurfaces visited entities before they are forgotten
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Progress is shown as places understood, not points farmed
  - Performance check: measure this on the weak-system profile before calling it done.
- No streaks, shame mechanics, or loss aversion aimed at children
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Mission design

Short, located, and completable by zooming.

- Each mission names a starting level, a goal entity, and a plain-language question
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Hints escalate gently:** nudge, narrower hint, guided path — never instant answer
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Wrong turns are safe; the breadcrumb always offers the way back
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Mission length targets two to five minutes for beginners
  - Performance check: measure this on the weak-system profile before calling it done.
- Difficulty ramps by scale depth and vocabulary, introduced gradually
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Missions reference entity ids, so content corrections fix missions too
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. First missions

The opening set teaches the journey itself.

- Find the heart and zoom to a heart muscle cell
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Follow oxygen from lung tissue to a red blood cell `[Simplification]` route
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Find where proteins are built, starting from the whole body
  - Performance check: measure this on the weak-system profile before calling it done.
- **Compare a neuron and a muscle cell:** same parts, different emphasis
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Read a gene:** DNA to message to ribosome to protein, step by step
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Each first mission ends by returning outward, restoring body context
  - Check: a first-time user can find this without being told a technical term first.

## 4. Quizzes

Questions that send you back into the body, not away from it.

- Quiz items live inside missions and Library review, never on home
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Visual questions use the scene:** 'tap the organelle that reads the message'
  - Performance check: measure this on the weak-system profile before calling it done.
- Answer options use plain language with scientific terms paired
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Explanations link back to the entity and its honesty label
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- No timers by default; speed is not the skill being taught
  - Check: a first-time user can find this without being told a technical term first.
- Quiz content inherits labels and sources from entity records
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Review and memory

Spaced, kind, and built from places actually visited.

- Review cards generate from visited entities and completed missions
  - Performance check: measure this on the weak-system profile before calling it done.
- **Cards ask one thing:** name, job, location on the zoom path, or scale
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Intervals widen with success and shrink kindly after misses
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Review lives in Library with a quiet due indicator, not a nagging badge
  - Check: a first-time user can find this without being told a technical term first.
- Saved discoveries pin entities for deliberate revisiting
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Progress data stays on device by default; no account required `[Planned]`
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Feedback language

Warm, specific, and scientifically careful.

- **Praise names the achievement:** 'You found the ribosome — protein builder'
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Corrections state the fact with its label, without scolding
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Hints never give medical or personal-health framing
  - Check: a first-time user can find this without being told a technical term first.
- Persian feedback is authored warmly, not translated stiffly
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Failure states offer a smaller next step, not a restart punishment
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Completion summaries restate the zoom path travelled, reinforcing scale
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Keyboard and focus

The whole journey without a pointer.

- Tab order follows reading order in both LTR and RTL layouts
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Parts list provides a keyboard route to every pickable structure
  - Check: a first-time user can find this without being told a technical term first.
- Arrow keys orbit, plus/minus zoom levels, Enter commits, Esc goes back
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Focus is always visible and never trapped inside a panel
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Shortcuts are listed in Library and do not fight screen-reader keys
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Keyboard completion of the beginner path is a stage gate
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Screen readers and text equivalents

The scene has a faithful text twin.

- Level changes announce level, focus, parent path, and scale
  - Check: a first-time user can find this without being told a technical term first.
- Every entity's panel content is real text, not baked into canvas
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Canvas has a text description of the current scene and its parts
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Decorative motion and imagery are hidden from assistive technology
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Honesty labels are read aloud, not conveyed by colour or icon alone
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- fa and en screen-reader passes are both tested `[Planned]` tooling
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Motion, contrast, and targets

Comfort settings that actually change behaviour.

- Reduced motion replaces zoom flight with crossfade and stops idle motion
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Contrast meets recognised guidance for text and essential controls
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Structure colours pair with labels or patterns, never colour alone
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Touch targets meet minimum size guidance, with enlarged 3D hit proxies
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Text scaling to large sizes keeps panels usable without overlap
  - Performance check: measure this on the weak-system profile before calling it done.
- Sound, if any, is optional, off by default for ambience, and never required
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. RTL and language accessibility

Persian is an accessibility feature, not a localisation task.

- **Full RTL mirroring:** breadcrumb, panels, mission flow, progress rail
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Mixed-direction text (Persian with DNA, ATP, units) renders correctly
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Persian digits and units follow the chosen convention consistently
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Language switch preserves zoom state, mission state, and focus
  - Performance check: measure this on the weak-system profile before calling it done.
- Fonts and line height suit Persian script at large text sizes
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- A Persian reader reviews layout screenshots every stage
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Accessibility gate checklist

- [ ] Beginner path completed by keyboard only, fa and en.
- [ ] Screen reader announces every level change with path and scale.
- [ ] Reduced motion: no zoom flight, no idle animation, same content.
- [ ] Contrast and target-size checks pass on home and panels.
- [ ] Large text scaling keeps home at three readable choices.
- [ ] RTL screenshots reviewed by a Persian reader.

## Mission record sketch

| Field | Notes |
|---|---|
| `id`, title {fa, en} | Plain-language goal |
| `startLevel`, `goalEntityId` | Located on the zoom path |
| `hints[]` {fa, en} | Escalating, never instant answer |
| `feedback` {fa, en} | Explains the biology, with labels |
| `difficulty` | Scale depth plus vocabulary load |

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | Learning model | Free exploration is always available and never locked behind missions |
| 2 | Mission design | Each mission names a starting level, a goal entity, and a plain-language question |
| 3 | First missions | Find the heart and zoom to a heart muscle cell |
| 4 | Quizzes | Quiz items live inside missions and Library review, never on home |
| 5 | Review and memory | Review cards generate from visited entities and completed missions |
| 6 | Feedback language | Praise names the achievement |
| 7 | Keyboard and focus | Tab order follows reading order in both LTR and RTL layouts |
| 8 | Screen readers and text equivalents | Level changes announce level, focus, parent path, and scale |
| 9 | Motion, contrast, and targets | Reduced motion replaces zoom flight with crossfade and stops idle motion |
| 10 | RTL and language accessibility | Full RTL mirroring |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] Free exploration is always available and never locked behind missions — Learning model
- [ ] Missions give a goal inside the zoom path, such as tracing oxygen's route — Learning model
- [ ] Feedback explains the biology, not just right or wrong — Learning model
- [ ] Each mission names a starting level, a goal entity, and a plain-language question — Mission design
- [ ] Hints escalate gently — Mission design
- [ ] Wrong turns are safe; the breadcrumb always offers the way back — Mission design
- [ ] Find the heart and zoom to a heart muscle cell — First missions
- [ ] Follow oxygen from lung tissue to a red blood cell `[Simplification]` route — First missions
- [ ] Find where proteins are built, starting from the whole body — First missions
- [ ] Quiz items live inside missions and Library review, never on home — Quizzes
- [ ] Visual questions use the scene — Quizzes
- [ ] Answer options use plain language with scientific terms paired — Quizzes
- [ ] Review cards generate from visited entities and completed missions — Review and memory
- [ ] Cards ask one thing — Review and memory
- [ ] Intervals widen with success and shrink kindly after misses — Review and memory
- [ ] Praise names the achievement — Feedback language
- [ ] Corrections state the fact with its label, without scolding — Feedback language
- [ ] Hints never give medical or personal-health framing — Feedback language
- [ ] Tab order follows reading order in both LTR and RTL layouts — Keyboard and focus
- [ ] Parts list provides a keyboard route to every pickable structure — Keyboard and focus
- [ ] Arrow keys orbit, plus/minus zoom levels, Enter commits, Esc goes back — Keyboard and focus
- [ ] Level changes announce level, focus, parent path, and scale — Screen readers and text equivalents
- [ ] Every entity's panel content is real text, not baked into canvas — Screen readers and text equivalents
- [ ] Canvas has a text description of the current scene and its parts — Screen readers and text equivalents
- [ ] Reduced motion replaces zoom flight with crossfade and stops idle motion — Motion, contrast, and targets
- [ ] Contrast meets recognised guidance for text and essential controls — Motion, contrast, and targets
- [ ] Structure colours pair with labels or patterns, never colour alone — Motion, contrast, and targets
- [ ] Full RTL mirroring — RTL and language accessibility
- [ ] Mixed-direction text (Persian with DNA, ATP, units) renders correctly — RTL and language accessibility
- [ ] Persian digits and units follow the chosen convention consistently — RTL and language accessibility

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
