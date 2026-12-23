# 00 — Vision: Why Biovia Exists

> Biovia turns the hardest idea in school biology — scale, from a whole body down to a molecule — into a journey you can take with one finger.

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

Most learners can recite 'cells are the building blocks of life' without believing it, because nothing in their experience connects a heartbeat to a mitochondrion. Biovia makes that connection physical: zoom in, and the body becomes organs, organs tissues, tissues cells, cells machinery, and machinery reads DNA.

This document fixes the why, the audience, the promises, and the non-goals. Later documents decide how; if a how contradicts this why, the how changes.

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

## 1. The problem

Biology is taught as disconnected facts at disconnected scales.

- Anatomy, histology, cell biology, and genetics arrive as separate chapters with separate pictures
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Learners memorise organelle names without knowing where a cell sits inside a body
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Scale is invisible:** a textbook cell and a textbook heart print the same size `[Illustrative]`
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Vocabulary arrives before curiosity, so beginners feel stupid before they feel interested
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Existing 3D anatomy tools target professionals and overwhelm or price out beginners
  - Performance check: measure this on the weak-system profile before calling it done.
- Persian-speaking learners get translated leftovers instead of a designed experience
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. The promise

One journey, six levels, zero required vocabulary to start.

- Start at the whole body and zoom continuously to DNA without changing apps or modes
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Every level answers one plain question:** where, what does it do, what is it made of
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- A beginner reaches a cell and understands what they see within five minutes
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Depth is always one deliberate tap away, never dumped on the first screen
  - Performance check: measure this on the weak-system profile before calling it done.
- **The experience feels like a lab bench, not a lecture:** touch, peel, compare, test
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Honesty labels teach scientific thinking alongside the facts themselves
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Audience, in priority order

Design for the first audience; serve the others without harming the first.

- **Primary:** curious beginners, roughly age 10 and up, with no biology background
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Secondary:** school students revising structure and function across scales
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Tertiary:** teachers demonstrating on a classroom screen or weak laptop
  - Performance check: measure this on the weak-system profile before calling it done.
- Persian and English speakers equally; neither is the 'translation' of the other
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Users on old phones, school computers, and integrated graphics `[Planned]` targets
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Explicitly not primary:** medical professionals, researchers, patients seeking advice
  - Check: a first-time user can find this without being told a technical term first.

## 4. The zoom idea

Zoom is not a camera trick; it is the curriculum.

- **Each level is made of the next:** that sentence is the whole syllabus
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Transitions show containment — the cell you enter came from that tissue, in that organ
  - Performance check: measure this on the weak-system profile before calling it done.
- Breadcrumb and scale keep orientation while size changes by orders of magnitude
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Returning outward is as instructive as going in:** context is restored, not lost
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Free exploration and guided missions share the same zoom path and state
  - Check: a first-time user can find this without being told a technical term first.
- Any feature that cannot locate itself on the zoom path probably does not belong
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Design principles

Five principles, ranked, for resolving arguments.

- **Beginner success first:** if a feature confuses a first-timer, it moves or hides
  - Performance check: measure this on the weak-system profile before calling it done.
- **Honesty over spectacle:** a labelled simplification beats a gorgeous falsehood
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Tidy over complete:** three clear choices beat twelve complete ones on home
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Smooth over sharp:** frame rate on weak hardware beats resolution on strong hardware
  - Check: a first-time user can find this without being told a technical term first.
- **Both languages or neither:** a feature ships in fa and en together
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- When principles clash, the higher-ranked one wins and the decision is logged
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Non-goals

What Biovia refuses to become, stated early.

- **Not a medical tool:** no diagnosis, symptom checking, or treatment content
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Not a professional anatomy atlas:** clinical detail is out of scope
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Not a game with points for their own sake; missions serve understanding
  - Check: a first-time user can find this without being told a technical term first.
- **Not a social platform:** no accounts, feeds, or user-generated content in v1
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Not dependent on connected AI:** the finished tool works without it
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Not a chemistry or physics lab:** molecules appear only where biology needs them
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. What success looks like

Observable outcomes, not download counts.

- A beginner, unaided, zooms body to cell and can say what changed at each level
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- A learner explains in their own words how DNA instructions become a protein
  - Check: a first-time user can find this without being told a technical term first.
- Persian users complete the same journey with no missing or awkward strings
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- The full journey runs smoothly on the defined weak-system profile
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Teachers can run a five-minute demonstration without opening settings
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Every science claim a user can tap carries a label and a source trail
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Risks to the vision

Named now so they can be designed against.

- **Clutter creep:** each feature begs for home-screen space until home is a dashboard
  - Check: a first-time user can find this without being told a technical term first.
- **Spectacle drift:** visual wow quietly replaces accurate structure
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Scope explosion:** every organ, disease, and species demanded at once
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Performance debt:** assets grow until weak systems are silently abandoned
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Translation decay:** English races ahead and Persian becomes a stale subset
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **False authority:** pretty 3D makes simplifications look like verified fact
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Differentiation

Why this is not just another anatomy viewer.

- The continuous scale journey is the product, not a navigation gimmick
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Beginner-first with a three-choice home, where competitors open with menus
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Honesty labels as a visible, teachable system rather than fine print
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Persian-first-class design, including terminology and RTL, from day one
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Weak-system performance as a headline feature with published budgets
  - Performance check: measure this on the weak-system profile before calling it done.
- Missions that teach the zoom path itself, not trivia bolted onto models
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Long-term direction

Growth that deepens the journey instead of widening the menu.

- More organs and tissues at the same quality bar, not more home choices
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Plant and microbe journeys only if they reuse the same zoom grammar `[Planned]`
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Teacher mission packs that travel the existing path with new questions `[Planned]`
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Richer protein folding and gene-expression scenes inside the DNA level `[Planned]`
  - Performance check: measure this on the weak-system profile before calling it done.
- **Accessibility depth:** narration and tactile-friendly descriptions `[Planned]`
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Every expansion re-passes beginner, honesty, language, and performance gates
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Vision test for any proposed feature

| Question | Required answer |
|---|---|
| Where does it live on the zoom path? | A named level, or inside Missions/Library |
| Can a beginner ignore it safely? | Yes, until they choose it deliberately |
| What honesty label does its content carry? | Named before building starts |
| Does it work in fa RTL and en LTR? | Both, in the same release |
| What does it cost on weak hardware? | Measured, within docs/07 budgets |
| Does home still have three choices? | Yes, verified by screenshot |

## The sentence to remember

> A body is made of organs, organs of tissues, tissues of cells, cells of
> machinery, and machinery reads DNA. Biovia lets you travel that sentence.

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | The problem | Anatomy, histology, cell biology, and genetics arrive as separate chapters with separate pictures |
| 2 | The promise | Start at the whole body and zoom continuously to DNA without changing apps or modes |
| 3 | Audience, in priority order | Primary |
| 4 | The zoom idea | Each level is made of the next |
| 5 | Design principles | Beginner success first |
| 6 | Non-goals | Not a medical tool |
| 7 | What success looks like | A beginner, unaided, zooms body to cell and can say what changed at each level |
| 8 | Risks to the vision | Clutter creep |
| 9 | Differentiation | The continuous scale journey is the product, not a navigation gimmick |
| 10 | Long-term direction | More organs and tissues at the same quality bar, not more home choices |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] Anatomy, histology, cell biology, and genetics arrive as separate chapters with separate pictures — The problem
- [ ] Learners memorise organelle names without knowing where a cell sits inside a body — The problem
- [ ] Scale is invisible — The problem
- [ ] Start at the whole body and zoom continuously to DNA without changing apps or modes — The promise
- [ ] Every level answers one plain question — The promise
- [ ] A beginner reaches a cell and understands what they see within five minutes — The promise
- [ ] Primary — Audience, in priority order
- [ ] Secondary — Audience, in priority order
- [ ] Tertiary — Audience, in priority order
- [ ] Each level is made of the next — The zoom idea
- [ ] Transitions show containment — the cell you enter came from that tissue, in that organ — The zoom idea
- [ ] Breadcrumb and scale keep orientation while size changes by orders of magnitude — The zoom idea
- [ ] Beginner success first — Design principles
- [ ] Honesty over spectacle — Design principles
- [ ] Tidy over complete — Design principles
- [ ] Not a medical tool — Non-goals
- [ ] Not a professional anatomy atlas — Non-goals
- [ ] Not a game with points for their own sake; missions serve understanding — Non-goals
- [ ] A beginner, unaided, zooms body to cell and can say what changed at each level — What success looks like
- [ ] A learner explains in their own words how DNA instructions become a protein — What success looks like
- [ ] Persian users complete the same journey with no missing or awkward strings — What success looks like
- [ ] Clutter creep — Risks to the vision
- [ ] Spectacle drift — Risks to the vision
- [ ] Scope explosion — Risks to the vision
- [ ] The continuous scale journey is the product, not a navigation gimmick — Differentiation
- [ ] Beginner-first with a three-choice home, where competitors open with menus — Differentiation
- [ ] Honesty labels as a visible, teachable system rather than fine print — Differentiation
- [ ] More organs and tissues at the same quality bar, not more home choices — Long-term direction
- [ ] Plant and microbe journeys only if they reuse the same zoom grammar `[Planned]` — Long-term direction
- [ ] Teacher mission packs that travel the existing path with new questions `[Planned]` — Long-term direction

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
