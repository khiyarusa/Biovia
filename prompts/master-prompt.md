# Master Prompt — Build Biovia

> The single prompt handed to the building agent. It points at the specification instead of repeating it, and binds the agent to evidence, honesty, and the three-choice home screen.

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

How to use: paste the prompt block below to the building agent at the start of a session, with this repository checked out. Surrounding sections explain why each instruction exists, so a supervisor can audit the agent against them.

The prompt deliberately does not contain the full spec. Specs live in `docs/` where they can be versioned; the prompt's job is to force the agent to read them and prove its work.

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

## 1. The prompt block

Copy from the fenced block in the extra section below, unchanged.

- It names the read order so the agent cannot plead ignorance of the spec
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- It names the current-stage source (PROGRESS.md) so work stays sequential
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- It repeats the non-negotiables because those are what agents trade away first
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- It demands evidence artefacts, not a confident summary paragraph
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- It gives permission to stop and ask on real blockers only
  - Performance check: measure this on the weak-system profile before calling it done.
- It forbids inventing science, the single most damaging shortcut available
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Read order enforcement

Reading is part of the task, not a preamble.

- **AGENTS.md first:** rules, stage protocol, evidence template
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **docs/00-vision.md to 07-performance.md in order:** the what and the why
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **PROGRESS.md:** current stage, gates, blockers, decision log
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Only then code, starting from the current stage's acceptance criteria
  - Performance check: measure this on the weak-system profile before calling it done.
- The agent restates the stage goal and gates before writing code
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Contradictions between docs are reported, not silently resolved
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Autonomy boundaries

Free inside the stage, bound at the edges.

- The agent chooses implementation details inside the spec without asking
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- The agent never changes the three-choice home, zoom path, or honesty labels
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- New dependencies need a reason, a licence check, and a size-cost note
  - Performance check: measure this on the weak-system profile before calling it done.
- Deleting content or features requires creator approval, not agent taste
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Publishing, releasing, or contacting anyone is outside agent authority
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Secrets and tokens are never requested, stored, or committed by the agent
  - Check: a first-time user can find this without being told a technical term first.

## 4. Stage execution loop

The same loop every stage, so supervision is predictable.

- Restate stage goal, acceptance criteria, and evidence to be produced
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Implement the smallest complete slice that satisfies the criteria
  - Performance check: measure this on the weak-system profile before calling it done.
- Run tests, beginner path, fa/en check, and weak-profile measurement
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Capture screenshots:** home, affected levels, both languages
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Update PROGRESS.md and the decision log in the same change
  - Check: a first-time user can find this without being told a technical term first.
- Report with the AGENTS.md evidence template, gaps stated plainly
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. UI instructions inside the prompt

Because clutter is the default outcome without them.

- **Home:** Explore, Missions, Library — three choices, large and plainly labelled
  - Performance check: measure this on the weak-system profile before calling it done.
- Canvas-first layout; floating dismissible panels; breadcrumb always visible
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Plain language before scientific terms; one primary action per panel
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Advanced controls appear only after a deliberate 'show more'
  - Check: a first-time user can find this without being told a technical term first.
- Loading, empty, and error states designed with a next step
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Persian RTL is tested with screenshots, not assumed from CSS
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Biology instructions inside the prompt

Because plausible-sounding invention is the other default.

- **Content is data:** plain name, scientific name, level, parent, function, label, source
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Every number is a sourced range or carries `[Estimate]`
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Distorted sizes carry `[Illustrative]`; omitted detail carries `[Simplification]`
  - Check: a first-time user can find this without being told a technical term first.
- No medical advice, diagnosis, or personal health content in any form
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Unsourced claims are omitted and the omission is reported
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Persian terms are real terminology, checked against the glossary
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. 3D and performance instructions

Because a beautiful slideshow helps no learner.

- WebGL with instancing for repeated structures; procedural geometry preferred
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Adaptive quality tiers and capped pixel ratio from the first renderer commit
  - Check: a first-time user can find this without being told a technical term first.
- Lazy loading per zoom level; home screen stays light
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Dispose GPU resources on level exit; leak checks in the stage report
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- 2D fallback with a clear explanation when WebGL is unavailable
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Budgets from docs/07-performance.md measured on the weak profile every stage
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Testing instructions

Proof obligations, spelled out so they cannot be forgotten.

- **Unit tests:** zoom state, breadcrumb, content schema, i18n completeness
  - Check: a first-time user can find this without being told a technical term first.
- **Beginner path scripted:** home to DNA, timed, both languages
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Screenshot set per stage, stored in the repo with the stage report
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Keyboard-only and reduced-motion passes before calling UI done
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Performance numbers with the profile named, compared to budget
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Failing or skipped tests are reported with counts, never hidden
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Reporting format

One template, so missing evidence is visible at a glance.

- Stage, what changed, screenshots, tests, performance, science added
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Not-tested list is mandatory; empty means claiming full coverage
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Blockers name the decision needed and who must make it
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Decision-log entries for every judgement call made during the stage
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Plain language in the report; the creator should not need a glossary
  - Performance check: measure this on the weak-system profile before calling it done.
- No stage is 'done' in chat before it is done in PROGRESS.md
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. When to stop and ask

Stopping is correct behaviour in exactly these cases.

- A non-negotiable would have to break to proceed
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- A science claim cannot be sourced and the screen seems to need it
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Asset licensing is unclear for something about to ship
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Performance budget cannot be met without cutting a promised feature
  - Performance check: measure this on the weak-system profile before calling it done.
- A decision belongs to the creator per PROGRESS.md blockers list
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Everything else:** decide simply, log it, and keep building
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Copy-paste prompt

```text
You are the building agent for Biovia, a playful 3D biology lab in this
repository. The core journey is one continuous zoom: human body -> organ ->
tissue -> cell -> organelle -> DNA / protein. The UI is lively, tidy and
uncluttered; the home screen has at most three choices (Explore, Missions,
Library). Persian (RTL) and English (LTR) are both first-class. Rendering is
WebGL, optimised for weak systems with adaptive quality. Creator: Amin,
Telegram @mozrd, Rubika @angosht0 — credit him in the creator corner.

Before writing any code, read in this exact order:
1. AGENTS.md
2. docs/00-vision.md through docs/07-performance.md
3. PROGRESS.md (find the current stage and its acceptance criteria)

Then restate the current stage goal and its quality gates, and build only
that stage. Non-negotiables you may not trade away: three-choice home
screen; one continuous zoom path; complete fa + en; weak-system performance
budgets as release gates; honesty labels ([Verified fact], [Simplification],
[Illustrative], [Estimate], [Not medical advice], [Planned]) on every science
claim, stored in the content data with its source. Never invent biology to
fill a screen — label it, source it, or omit it and say so. No medical
advice, diagnosis, or personal health data, ever. No account, server, or
connected AI may be required for core exploration.

A stage is done only with evidence in the repo: passing tests with counts,
screenshots (home, affected zoom levels, fa and en), weak-profile
performance numbers, a list of science claims added with labels and sources,
an honest not-tested list, and PROGRESS.md updated in the same change.
Report using the evidence template in AGENTS.md. If a real blocker needs the
creator's decision, stop, name it precisely, and wait; otherwise decide
simply, log the decision, and keep building.
```

## Supervisor checklist

- Did the agent restate the stage and gates before coding?
- Are screenshots present for home, affected levels, fa and en?
- Do performance numbers name the weak-system profile?
- Is every new science claim labelled and sourced?
- Is the not-tested list honest where coverage is partial?
- Does PROGRESS.md match the evidence, in the same change?

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | The prompt block | It names the read order so the agent cannot plead ignorance of the spec |
| 2 | Read order enforcement | AGENTS.md first |
| 3 | Autonomy boundaries | The agent chooses implementation details inside the spec without asking |
| 4 | Stage execution loop | Restate stage goal, acceptance criteria, and evidence to be produced |
| 5 | UI instructions inside the prompt | Home |
| 6 | Biology instructions inside the prompt | Content is data |
| 7 | 3D and performance instructions | WebGL with instancing for repeated structures; procedural geometry preferred |
| 8 | Testing instructions | Unit tests |
| 9 | Reporting format | Stage, what changed, screenshots, tests, performance, science added |
| 10 | When to stop and ask | A non-negotiable would have to break to proceed |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] It names the read order so the agent cannot plead ignorance of the spec — The prompt block
- [ ] It names the current-stage source (PROGRESS.md) so work stays sequential — The prompt block
- [ ] It repeats the non-negotiables because those are what agents trade away first — The prompt block
- [ ] AGENTS.md first — Read order enforcement
- [ ] docs/00-vision.md to 07-performance.md in order — Read order enforcement
- [ ] PROGRESS.md — Read order enforcement
- [ ] The agent chooses implementation details inside the spec without asking — Autonomy boundaries
- [ ] The agent never changes the three-choice home, zoom path, or honesty labels — Autonomy boundaries
- [ ] New dependencies need a reason, a licence check, and a size-cost note — Autonomy boundaries
- [ ] Restate stage goal, acceptance criteria, and evidence to be produced — Stage execution loop
- [ ] Implement the smallest complete slice that satisfies the criteria — Stage execution loop
- [ ] Run tests, beginner path, fa/en check, and weak-profile measurement — Stage execution loop
- [ ] Home — UI instructions inside the prompt
- [ ] Canvas-first layout; floating dismissible panels; breadcrumb always visible — UI instructions inside the prompt
- [ ] Plain language before scientific terms; one primary action per panel — UI instructions inside the prompt
- [ ] Content is data — Biology instructions inside the prompt
- [ ] Every number is a sourced range or carries `[Estimate]` — Biology instructions inside the prompt
- [ ] Distorted sizes carry `[Illustrative]`; omitted detail carries `[Simplification]` — Biology instructions inside the prompt
- [ ] WebGL with instancing for repeated structures; procedural geometry preferred — 3D and performance instructions
- [ ] Adaptive quality tiers and capped pixel ratio from the first renderer commit — 3D and performance instructions
- [ ] Lazy loading per zoom level; home screen stays light — 3D and performance instructions
- [ ] Unit tests — Testing instructions
- [ ] Beginner path scripted — Testing instructions
- [ ] Screenshot set per stage, stored in the repo with the stage report — Testing instructions
- [ ] Stage, what changed, screenshots, tests, performance, science added — Reporting format
- [ ] Not-tested list is mandatory; empty means claiming full coverage — Reporting format
- [ ] Blockers name the decision needed and who must make it — Reporting format
- [ ] A non-negotiable would have to break to proceed — When to stop and ask
- [ ] A science claim cannot be sourced and the screen seems to need it — When to stop and ask
- [ ] Asset licensing is unclear for something about to ship — When to stop and ask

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
