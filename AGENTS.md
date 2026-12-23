# AGENTS.md — Rules for the Building Agent

> You are building Biovia, a zoom-into-the-body biology lab. These rules override your habits; when a rule and a shortcut conflict, the rule wins.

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

This file is the contract for any coding agent in this repository. Biovia's failure modes are known in advance: cluttered UI, invented science, a slideshow on weak hardware, and stages claimed done without evidence. Every rule below prevents one of those.

Read order is mandatory: this file, `docs/00-vision.md` to `docs/07-performance.md` in order, `PROGRESS.md`, then `prompts/master-prompt.md`. Do not start coding from the README alone.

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

## 1. Mission and non-negotiables

Five promises you may not trade away for speed or features.

- **Home screen has at most three choices:** Explore, Missions, Library — always
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- The zoom journey body → organ → tissue → cell → organelle → DNA/protein is one continuous path
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Persian RTL and English LTR are both complete in every release, no exceptions
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Weak-system performance budgets in docs/07-performance.md are release gates
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Science honesty labels are part of the data model, not decoration added later
  - Performance check: measure this on the weak-system profile before calling it done.
- Creator corner credits Amin, Telegram @mozrd, Rubika @angosht0
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Read before you write

Context first; the specs already decided most arguments.

- Read all eight docs before the first commit; note contradictions instead of guessing
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Check PROGRESS.md for the current stage and its exact acceptance criteria
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Search the codebase for an existing pattern before inventing a new one
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- If a spec point is ambiguous, choose the simpler beginner-facing option and log it
  - Performance check: measure this on the weak-system profile before calling it done.
- Never silently reinterpret a non-negotiable; flag it in the stage report
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Keep a decision-log entry for every judgement call you make
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Stage protocol

Small stages, each provable, in order.

- Work only the current stage from PROGRESS.md; do not leapfrog to prettier work
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- A stage ends with code, tests, screenshots, performance numbers, PROGRESS update
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Commit messages name the stage number and what evidence was produced
  - Performance check: measure this on the weak-system profile before calling it done.
- If blocked after one serious attempt, write the blocker down and take a listed fallback
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Do not mark a stage done in PROGRESS.md before its evidence exists in the repo
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Half-finished stages stay visibly half-finished; never round up
  - Check: a first-time user can find this without being told a technical term first.

## 4. Evidence, not claims

Your summary is not proof; artefacts are.

- Attach screenshots of home, each zoom level touched, and both languages
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Report test results with counts:** passed, failed, skipped
  - Performance check: measure this on the weak-system profile before calling it done.
- Report frame rate and load time on the weak-system profile, profile named
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- List every science claim you added with its honesty label and source
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- State plainly what you did not test; an honest gap beats a confident guess
  - Check: a first-time user can find this without being told a technical term first.
- If CI is red, the stage is not done, whatever your local run said
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Architecture rules

Boring structure, lively surface.

- Separate content data, scene/rendering, UI, and learning logic into clear modules
  - Performance check: measure this on the weak-system profile before calling it done.
- Biology content is data with labels and sources, never strings buried in render code
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **One state model for zoom position:** level, focus entity, breadcrumb, scale
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Rendering reads state; it never owns navigation truth
  - Check: a first-time user can find this without being told a technical term first.
- No feature may require an account, a server, or connected AI to function
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Prefer procedural geometry and instancing over heavy downloaded models
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Biology content rules

You are an editor with sources, not an author inventing facts.

- Every entity has plain name, scientific name, level, parent, function, honesty label
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Numbers are ranges with units and `[Estimate]` where the science is approximate
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Scale is labelled `[Illustrative]` whenever sizes are distorted for visibility
  - Check: a first-time user can find this without being told a technical term first.
- No diagnosis, symptom, treatment, or personalised health content, ever
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- If you cannot source a claim, omit it and note the omission in the stage report
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Persian terminology is reviewed as terminology, not word-by-word translation
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. UI rules

Tidy, lively, uncluttered — in that order when they conflict.

- Maximum three choices on home; new features go inside Explore, Missions, or Library
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- The 3D canvas is the screen; panels float, dismiss easily, never stack three deep
  - Check: a first-time user can find this without being told a technical term first.
- Plain language first, scientific term second, jargon never unexplained
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- One primary action per panel; advanced actions hide behind 'more'
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Motion explains zoom and layer changes; decorative motion is cut first
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Empty, loading, and error states are designed, with a next step in plain words
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Performance rules

Weak hardware is the reference, not the exception.

- Cap device pixel ratio and adapt quality tiers before dropping frames
  - Check: a first-time user can find this without being told a technical term first.
- **Instance repeated geometry:** cells, fibres, villi, alveoli, ribosomes
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Lazy-load per zoom level; the home screen downloads no DNA assets
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Dispose geometries, textures, and listeners when leaving a level
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Profile before optimising and after; keep both numbers in the stage report
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- A feature that breaks the budget ships reduced or not at all
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Testing and visual QA

Beginners and screenshots catch what unit tests miss.

- Unit tests cover zoom state, breadcrumb logic, content schema, i18n completeness
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Scripted beginner path:** home → heart → tissue → cell → DNA, timed and recorded
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Screenshot set per stage:** home, each level, fa and en, weak-quality tier
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Keyboard-only and reduced-motion passes are part of done, not polish later
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Test WebGL-unavailable fallback and confirm the 2D explanation renders
  - Performance check: measure this on the weak-system profile before calling it done.
- Regression-test the three-choice home so features cannot creep onto it
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Git, release, and secrets

Clean history, no surprises.

- Small commits per stage; never commit secrets, tokens, or personal data
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Do not force-push or rewrite shared history without the creator's explicit word
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Release notes state what is verified, what is simplified, and known limits
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Asset licences are recorded next to the asset before it ships
  - Performance check: measure this on the weak-system profile before calling it done.
- Version numbers follow PROGRESS.md stages, not marketing optimism
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- If unsure whether to publish, stop and ask the creator instead of shipping
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Stage evidence template

Copy this into every stage report; empty fields mean the stage is not done.

| Field | Required content |
|---|---|
| Stage | Number and name from PROGRESS.md |
| What changed | Files and behaviour, in plain language |
| Screenshots | Home, affected zoom levels, fa + en |
| Tests | Command, pass/fail/skip counts |
| Performance | Weak-profile fps, load time, quality tier reached |
| Science added | Each claim, honesty label, source |
| Not tested | Honest list of gaps |
| Blockers | Anything needing the creator's decision |

## Forbidden shortcuts

- Claiming a stage done from a summary while CI or screenshots are missing.
- Adding a fourth home-screen choice 'temporarily'.
- Inventing a cell count, size, or function to fill an info panel.
- Shipping English-only strings with a promise to translate later.
- Raising quality defaults because the development machine is fast.

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | Mission and non-negotiables | Home screen has at most three choices |
| 2 | Read before you write | Read all eight docs before the first commit; note contradictions instead of guessing |
| 3 | Stage protocol | Work only the current stage from PROGRESS.md; do not leapfrog to prettier work |
| 4 | Evidence, not claims | Attach screenshots of home, each zoom level touched, and both languages |
| 5 | Architecture rules | Separate content data, scene/rendering, UI, and learning logic into clear modules |
| 6 | Biology content rules | Every entity has plain name, scientific name, level, parent, function, honesty label |
| 7 | UI rules | Maximum three choices on home; new features go inside Explore, Missions, or Library |
| 8 | Performance rules | Cap device pixel ratio and adapt quality tiers before dropping frames |
| 9 | Testing and visual QA | Unit tests cover zoom state, breadcrumb logic, content schema, i18n completeness |
| 10 | Git, release, and secrets | Small commits per stage; never commit secrets, tokens, or personal data |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] Home screen has at most three choices — Mission and non-negotiables
- [ ] The zoom journey body → organ → tissue → cell → organelle → DNA/protein is one continuous path — Mission and non-negotiables
- [ ] Persian RTL and English LTR are both complete in every release, no exceptions — Mission and non-negotiables
- [ ] Read all eight docs before the first commit; note contradictions instead of guessing — Read before you write
- [ ] Check PROGRESS.md for the current stage and its exact acceptance criteria — Read before you write
- [ ] Search the codebase for an existing pattern before inventing a new one — Read before you write
- [ ] Work only the current stage from PROGRESS.md; do not leapfrog to prettier work — Stage protocol
- [ ] A stage ends with code, tests, screenshots, performance numbers, PROGRESS update — Stage protocol
- [ ] Commit messages name the stage number and what evidence was produced — Stage protocol
- [ ] Attach screenshots of home, each zoom level touched, and both languages — Evidence, not claims
- [ ] Report test results with counts — Evidence, not claims
- [ ] Report frame rate and load time on the weak-system profile, profile named — Evidence, not claims
- [ ] Separate content data, scene/rendering, UI, and learning logic into clear modules — Architecture rules
- [ ] Biology content is data with labels and sources, never strings buried in render code — Architecture rules
- [ ] One state model for zoom position — Architecture rules
- [ ] Every entity has plain name, scientific name, level, parent, function, honesty label — Biology content rules
- [ ] Numbers are ranges with units and `[Estimate]` where the science is approximate — Biology content rules
- [ ] Scale is labelled `[Illustrative]` whenever sizes are distorted for visibility — Biology content rules
- [ ] Maximum three choices on home; new features go inside Explore, Missions, or Library — UI rules
- [ ] The 3D canvas is the screen; panels float, dismiss easily, never stack three deep — UI rules
- [ ] Plain language first, scientific term second, jargon never unexplained — UI rules
- [ ] Cap device pixel ratio and adapt quality tiers before dropping frames — Performance rules
- [ ] Instance repeated geometry — Performance rules
- [ ] Lazy-load per zoom level; the home screen downloads no DNA assets — Performance rules
- [ ] Unit tests cover zoom state, breadcrumb logic, content schema, i18n completeness — Testing and visual QA
- [ ] Scripted beginner path — Testing and visual QA
- [ ] Screenshot set per stage — Testing and visual QA
- [ ] Small commits per stage; never commit secrets, tokens, or personal data — Git, release, and secrets
- [ ] Do not force-push or rewrite shared history without the creator's explicit word — Git, release, and secrets
- [ ] Release notes state what is verified, what is simplified, and known limits — Git, release, and secrets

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

## v2 combined huge update (stages 40–69)

Stages 00–39 are complete and v1.0.0 is released. Current contract:
`docs/90-v2-huge-update-plan.md`, stage files `docs/stages/stage-40.md`
to `stage-69.md`, pointer prompt `prompts/v2-master-prompt.md`. Graphics
only — never gameplay. All rules above still apply; where the v2 plan is
stricter (budgets, evidence, declutter), the stricter rule wins.
