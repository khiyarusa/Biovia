# 02 — Zoom and Navigation: Never Lost, Always Oriented

> How a learner travels from a whole body to a molecule and back, always knowing where they are, how big things really are, and how to return.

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

Zoom is Biovia's curriculum (docs/00), so navigation is not chrome around the product — it is the product. This document specifies the ladder, transitions, breadcrumbs, search, and anti-disorientation rules that keep a six-level journey feeling like one place.

Every rule serves a beginner on a phone or school computer, possibly in Persian RTL, possibly on weak hardware where transitions must stay smooth at low quality.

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

## 1. The zoom ladder

Six named stops; free camera movement never invents a seventh.

- **Stops:** Body, Organ, Tissue, Cell, Organelle, DNA/Protein, always in this order
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Zoom-in targets a chosen part; zoom-out returns to its actual parent
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Pinch or scroll suggests zoom, but level changes are deliberate, animated steps
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Each stop has a plain-language title and a one-line 'you are here' summary
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Skipping levels is allowed only via search or missions, with the path shown
  - Performance check: measure this on the weak-system profile before calling it done.
- The ladder is visible as a slim progress rail, not a menu of buttons
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Transitions

Containment must be visible, not implied.

- Zoom-in keeps the chosen part centred while surroundings fade and scale away
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- A brief label states the size change is illustrative `[Illustrative]`
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Transition duration is short, consistent, and skippable by tapping
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Reduced-motion mode replaces flight with a calm crossfade and scale cue
  - Performance check: measure this on the weak-system profile before calling it done.
- Weak-quality tiers simplify transition effects before dropping frames
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Interrupting a transition lands in a valid level, never between worlds
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Breadcrumb trail

Position is always readable at a glance.

- Trail shows Body / Heart / Cardiac tissue / Cell with the current stop emphasised
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Each crumb is tappable and returns to that exact level and focus
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Trail truncates gracefully on narrow screens without hiding the current stop
  - Performance check: measure this on the weak-system profile before calling it done.
- RTL layout mirrors the trail correctly, including separator direction
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Screen-reader text announces the full path on every level change
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- The trail is data from the zoom state model, not hand-built per screen
  - Check: a first-time user can find this without being told a technical term first.

## 4. Scale indicator

Real size, honestly framed, at every stop.

- A scale chip states typical real size of the current focus `[Estimate]`
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **A familiar comparison accompanies it:** coin, hair width, grain of sand
  - Performance check: measure this on the weak-system profile before calling it done.
- The chip updates per level and per focused entity, with units localised
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Tapping the chip opens a short 'how big is this really?' explanation
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Illustrative on-screen size is never presented as real size
  - Check: a first-time user can find this without being told a technical term first.
- Scale content comes from entity data, so corrections propagate everywhere
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Choosing what to zoom into

Targets are generous, named, and forgiving.

- Tappable parts highlight on hover or first tap and name themselves plainly
  - Performance check: measure this on the weak-system profile before calling it done.
- A second tap or a clear 'zoom in' button commits the level change
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Small structures get enlarged hit areas so precision is not required
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- A list alternative ('parts at this level') mirrors 3D picking for accessibility
  - Check: a first-time user can find this without being told a technical term first.
- Unavailable deeper levels explain themselves instead of silently doing nothing
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Overview-only organs say so, with what is available instead `[Planned]` content
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Camera behaviour

The camera serves orientation, not cinematography.

- Orbit and pan are bounded so the subject cannot be lost off-screen
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- A reset-view button always restores the level's canonical framing
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Auto-rotation, if any, stops on first interaction and respects reduced motion
  - Check: a first-time user can find this without being told a technical term first.
- Camera state is per level and restored when returning via breadcrumb
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- No camera move may hide the breadcrumb, scale chip, or back control
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Touch, mouse, and keyboard camera controls reach equivalent viewpoints
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Search and jump

For learners who know a name and want to go straight there.

- Search accepts Persian and English, plain and scientific names
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Results show the full zoom path, so a jump still teaches containment
  - Check: a first-time user can find this without being told a technical term first.
- Jumping animates or crossfades through intermediate levels briefly
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Recent and saved places appear in Library, not as home clutter
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Misspellings and partial names still find the entity where feasible
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Search never returns medical advice; it searches the biology model only
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Back, history, and resume

Leaving is easy; returning is exact.

- Back moves one level out to the true parent, every time, no surprises
  - Check: a first-time user can find this without being told a technical term first.
- A dedicated Body button returns to the whole-body stop in one action
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Session resume restores level, focus, language, and camera framing
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Missions can deep-link into a level and return the learner afterwards
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- History is a simple stack aligned with the ladder, not a browser maze
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Losing state on rotation, resize, or language switch is a bug, full stop
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Anti-disorientation rules

The failure mode is a learner who cannot say where they are.

- Every level change announces new level, focus name, and parent context
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Colour and lighting families stay consistent per system across levels
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- The parent structure remains faintly visible as a ghost where feasible
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Info panels repeat the entity's path in one line before details
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Beginner testing includes 'where are you now?' at each stop
  - Performance check: measure this on the weak-system profile before calling it done.
- If testers hesitate, navigation changes — the learner is never blamed
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Navigation state model

One state object, tested like science data.

- **State:** current level, focus entity id, breadcrumb ids, camera, language
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- All navigation actions are pure transitions over this state, unit-tested
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Rendering and panels subscribe to state; neither owns navigation truth
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Deep links encode level and entity id, validated against the content model
  - Performance check: measure this on the weak-system profile before calling it done.
- Invalid deep links land safely at Body with a plain explanation
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- State shape changes are versioned so saved places survive updates
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Ladder reference

| Stop | Title shown | Back goes to | Scale chip example `[Estimate]` |
|---|---|---|---|
| Body | Your body | Home | about 1.7 m tall |
| Organ | Heart | Body | about 12 cm long |
| Tissue | Cardiac muscle tissue | Heart | millimetre-scale bundles |
| Cell | Heart muscle cell | Tissue | about 100 µm long |
| Organelle | Mitochondrion | Cell | about 1–2 µm |
| DNA / protein | A gene and its protein | Organelle (nucleus) | nanometres |

## Navigation acceptance moments

- From home, a beginner reaches a named cell in under five minutes unaided.
- At any stop, the learner can point to the breadcrumb and say where they are.
- Back pressed repeatedly always ends at Body, then Home — never a dead end.

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | The zoom ladder | Stops |
| 2 | Transitions | Zoom-in keeps the chosen part centred while surroundings fade and scale away |
| 3 | Breadcrumb trail | Trail shows Body / Heart / Cardiac tissue / Cell with the current stop emphasised |
| 4 | Scale indicator | A scale chip states typical real size of the current focus `[Estimate]` |
| 5 | Choosing what to zoom into | Tappable parts highlight on hover or first tap and name themselves plainly |
| 6 | Camera behaviour | Orbit and pan are bounded so the subject cannot be lost off-screen |
| 7 | Search and jump | Search accepts Persian and English, plain and scientific names |
| 8 | Back, history, and resume | Back moves one level out to the true parent, every time, no surprises |
| 9 | Anti-disorientation rules | Every level change announces new level, focus name, and parent context |
| 10 | Navigation state model | State |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] Stops — The zoom ladder
- [ ] Zoom-in targets a chosen part; zoom-out returns to its actual parent — The zoom ladder
- [ ] Pinch or scroll suggests zoom, but level changes are deliberate, animated steps — The zoom ladder
- [ ] Zoom-in keeps the chosen part centred while surroundings fade and scale away — Transitions
- [ ] A brief label states the size change is illustrative `[Illustrative]` — Transitions
- [ ] Transition duration is short, consistent, and skippable by tapping — Transitions
- [ ] Trail shows Body / Heart / Cardiac tissue / Cell with the current stop emphasised — Breadcrumb trail
- [ ] Each crumb is tappable and returns to that exact level and focus — Breadcrumb trail
- [ ] Trail truncates gracefully on narrow screens without hiding the current stop — Breadcrumb trail
- [ ] A scale chip states typical real size of the current focus `[Estimate]` — Scale indicator
- [ ] A familiar comparison accompanies it — Scale indicator
- [ ] The chip updates per level and per focused entity, with units localised — Scale indicator
- [ ] Tappable parts highlight on hover or first tap and name themselves plainly — Choosing what to zoom into
- [ ] A second tap or a clear 'zoom in' button commits the level change — Choosing what to zoom into
- [ ] Small structures get enlarged hit areas so precision is not required — Choosing what to zoom into
- [ ] Orbit and pan are bounded so the subject cannot be lost off-screen — Camera behaviour
- [ ] A reset-view button always restores the level's canonical framing — Camera behaviour
- [ ] Auto-rotation, if any, stops on first interaction and respects reduced motion — Camera behaviour
- [ ] Search accepts Persian and English, plain and scientific names — Search and jump
- [ ] Results show the full zoom path, so a jump still teaches containment — Search and jump
- [ ] Jumping animates or crossfades through intermediate levels briefly — Search and jump
- [ ] Back moves one level out to the true parent, every time, no surprises — Back, history, and resume
- [ ] A dedicated Body button returns to the whole-body stop in one action — Back, history, and resume
- [ ] Session resume restores level, focus, language, and camera framing — Back, history, and resume
- [ ] Every level change announces new level, focus name, and parent context — Anti-disorientation rules
- [ ] Colour and lighting families stay consistent per system across levels — Anti-disorientation rules
- [ ] The parent structure remains faintly visible as a ghost where feasible — Anti-disorientation rules
- [ ] State — Navigation state model
- [ ] All navigation actions are pure transitions over this state, unit-tested — Navigation state model
- [ ] Rendering and panels subscribe to state; neither owns navigation truth — Navigation state model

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
