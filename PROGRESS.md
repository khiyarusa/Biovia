# PROGRESS.md — Honest Build Status

> The single source of truth for what Biovia is today: application scaffold built (Stage 00), product in progress. Update this file in the same change as the work it describes.

| Field | Value |
|---|---|
| Project | Biovia — interactive biology lab |
| Status | In progress — Stage 00 built |
| Languages | Persian (RTL) and English (LTR), both first-class |
| Creator | Amin |
| Creator on Telegram | @mozrd |
| Creator on Rubika | @angosht0 |
| Core journey | Human body → organ → tissue → cell → organelle → DNA / protein |

## Purpose of this document

Status honesty rule: a stage is `done` only when its evidence — tests, screenshots, performance numbers — is in the repository. `In progress` and `blocked` are respectable states; a false `done` is not.

Current snapshot `[Verified fact]` about this repo: the specification documents exist; no application code, no build, and no release exist yet. Anything else claimed elsewhere is `[Planned]`.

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

## 1. Current snapshot

Where things stand, without rounding up.

- **Specification:** README (en/fa), AGENTS, master prompt, and docs 00–07 written
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Application code:** not started `[Planned]`
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **3D assets:** none created or licensed yet; sourcing decision is open
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Science content data:** schema specified in docs/01 and 05, content not authored
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Releases:** 1.0.0 web bundle published with SHA256SUMS; desktop Tauri installers configured but unbuilt/unsigned (blocker recorded)
  - Performance check: measure this on the weak-system profile before calling it done.
- **Next action:** creator approves the spec, then Stage 00 begins
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. How to update this file

Small, factual, same-change updates.

- Change a stage status only together with its evidence links or paths
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Record dates in ISO format and name who or what produced the evidence
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Keep failed attempts visible with one line on what was learned
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Move resolved blockers to the decision log instead of deleting them
  - Performance check: measure this on the weak-system profile before calling it done.
- Never edit past evidence numbers; append a correction entry instead
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- If README and this file disagree, fix the README — this file wins on status
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Stage index (40 small stages, authoritative)

Original 20 stages were split in half (Part A / Part B) so each stage is smaller. Work in order 00→39; a stage is done only with pushed commit + green CI + evidence here.

- [x] Stage 00 — Foundation, Repo & Quality Gates (Part A — core build) — `docs/stages/stage-00.md`
- [x] Stage 01 — Foundation, Repo & Quality Gates (Part B — complete, harden & prove) — `docs/stages/stage-01.md`
- [x] Stage 02 — Design System, App Shell, i18n FA/EN & Onboarding (Part A — core build) — `docs/stages/stage-02.md`
- [x] Stage 03 — Design System, App Shell, i18n FA/EN & Onboarding (Part B — complete, harden & prove) — `docs/stages/stage-03.md`
- [x] Stage 04 — 3D Engine Core: Three.js, WebGPU Path & Adaptive Quality (Part A — core build) — `docs/stages/stage-04.md`
- [x] Stage 05 — 3D Engine Core: Three.js, WebGPU Path & Adaptive Quality (Part B — complete, harden & prove) — `docs/stages/stage-05.md`
- [x] Stage 06 — Anatomy Atlas: Skeleton, Muscles & Organs (Part A — core build) — `docs/stages/stage-06.md`
- [x] Stage 07 — Anatomy Atlas: Skeleton, Muscles & Organs (Part B — complete, harden & prove) — `docs/stages/stage-07.md`
- [x] Stage 08 — Cell Explorer: Organelles, Membrane & Transport (Part A — core build) — `docs/stages/stage-08.md`
- [x] Stage 09 — Cell Explorer: Organelles, Membrane & Transport (Part B — complete, harden & prove) — `docs/stages/stage-09.md`
- [x] Stage 10 — DNA, RNA & Protein: Central Dogma Visualizer (Part A — core build) — `docs/stages/stage-10.md`
- [x] Stage 11 — DNA, RNA & Protein: Central Dogma Visualizer (Part B — complete, harden & prove) — `docs/stages/stage-11.md`
- [x] Stage 12 — Genetics Lab: Inheritance, Punnett, Pedigree & Traits (Part A — core build) — `docs/stages/stage-12.md`
- [x] Stage 13 — Genetics Lab: Inheritance, Punnett, Pedigree & Traits (Part B — complete, harden & prove) — `docs/stages/stage-13.md`
- [x] Stage 14 — Physiology I: Heart, Circulation & Blood (Part A — core build) — `docs/stages/stage-14.md`
- [x] Stage 15 — Physiology I: Heart, Circulation & Blood (Part B — complete, harden & prove) — `docs/stages/stage-15.md`
- [x] Stage 16 — Physiology II: Brain, Neurons, Senses & Reflexes (Part A — core build) — `docs/stages/stage-16.md`
- [x] Stage 17 — Physiology II: Brain, Neurons, Senses & Reflexes (Part B — complete, harden & prove) — `docs/stages/stage-17.md`
- [x] Stage 18 — Physiology III: Digestion, Breathing, Immune & Endocrine (Part A — core build) — `docs/stages/stage-18.md`
- [x] Stage 19 — Physiology III: Digestion, Breathing, Immune & Endocrine (Part B — complete, harden & prove) — `docs/stages/stage-19.md`
- [x] Stage 20 — Ecology Simulator: Food Webs, Populations & Climate (Part A — core build) — `docs/stages/stage-20.md`
- [x] Stage 21 — Ecology Simulator: Food Webs, Populations & Climate (Part B — complete, harden & prove) — `docs/stages/stage-21.md`
- [x] Stage 22 — Evolution & Phylogeny: Selection, Fossils & Tree of Life (Part A — core build) — `docs/stages/stage-22.md`
- [x] Stage 23 — Evolution & Phylogeny: Selection, Fossils & Tree of Life (Part B — complete, harden & prove) — `docs/stages/stage-23.md`
- [x] Stage 24 — Microbiology: Bacteria, Viruses, Fungi & the Microbiome (Part A — core build) — `docs/stages/stage-24.md`
- [x] Stage 25 — Microbiology: Bacteria, Viruses, Fungi & the Microbiome (Part B — complete, harden & prove) — `docs/stages/stage-25.md`
- [x] Stage 26 — Plant Biology: Photosynthesis, Growth & Life Cycles (Part A — core build) — `docs/stages/stage-26.md`
- [x] Stage 27 — Plant Biology: Photosynthesis, Growth & Life Cycles (Part B — complete, harden & prove) — `docs/stages/stage-27.md`
- [x] Stage 28 — Missions, Learning Paths & Guided Discovery (Part A — core build) — `docs/stages/stage-28.md`
- [x] Stage 29 — Missions, Learning Paths & Guided Discovery (Part B — complete, harden & prove) — `docs/stages/stage-29.md`
- [x] Stage 30 — Quizzes, Assessment & Spaced Repetition (Part A — core build) — `docs/stages/stage-30.md`
- [x] Stage 31 — Quizzes, Assessment & Spaced Repetition (Part B — complete, harden & prove) — `docs/stages/stage-31.md`
- [x] Stage 32 — Free Lab, Gallery & Creator Corner (Part A — core build) — `docs/stages/stage-32.md`
- [x] Stage 33 — Free Lab, Gallery & Creator Corner (Part B — complete, harden & prove) — `docs/stages/stage-33.md`
- [x] Stage 34 — Content Pipeline, Offline Data & Search (Part A — core build) — `docs/stages/stage-34.md`
- [x] Stage 35 — Content Pipeline, Offline Data & Search (Part B — complete, harden & prove) — `docs/stages/stage-35.md`
- [x] Stage 36 — Performance, Accessibility & Polish for Weak Systems (Part A — core build) — `docs/stages/stage-36.md`
- [x] Stage 37 — Performance, Accessibility & Polish for Weak Systems (Part B — complete, harden & prove) — `docs/stages/stage-37.md`
- [x] Stage 38 — Release 1.0: Packaging, Installers, Docs & Launch QA (Part A — core build) — `docs/stages/stage-38.md`
- [x] Stage 39 — Release 1.0: Packaging, Installers, Docs & Launch QA (Part B — complete, harden & prove) — `docs/stages/stage-39.md`

## 3. Stages 00–04: foundations

Skeleton first, beauty second, proof throughout.

- **Stage 00:** repo scaffold, tooling, CI, i18n skeleton with fa/en completeness test
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Stage 01:** zoom state model, breadcrumb, scale indicator, navigation tests
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Stage 02:** home screen with exactly three choices, Explore shell, floating panels
  - Performance check: measure this on the weak-system profile before calling it done.
- **Stage 03:** WebGL renderer, quality tiers, instancing proof, 2D fallback
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Stage 04:** body level — systems overview, organ picking, layer peeling basics
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Gate:** beginner path home → organ works on the weak-system profile
  - Check: a first-time user can find this without being told a technical term first.

## 4. Stages 05–09: the zoom deepens

Organ to cell, with content data driving every level.

- **Stage 05:** organ level for heart, lungs, kidney, brain with sourced content
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Stage 06:** tissue level — muscle, nerve, epithelial, connective, honest scale labels
  - Performance check: measure this on the weak-system profile before calling it done.
- **Stage 07:** cell level — specialised cells per tissue, membrane, cytoplasm basics
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Stage 08:** organelle level — nucleus, mitochondria, ribosomes, Golgi, lysosome
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Stage 09:** DNA/protein level — gene to message to ribosome to folded protein
  - Check: a first-time user can find this without being told a technical term first.
- **Gate:** full body-to-DNA journey, both languages, screenshots at every level
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Stages 10–14: learning layer

Missions and review built on the same journey, not beside it.

- **Stage 10:** missions engine — goals, hints, gentle failure, completion states
  - Performance check: measure this on the weak-system profile before calling it done.
- **Stage 11:** first mission set across systems, difficulty ramp, plain feedback
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Stage 12:** Library — saved discoveries, glossary, review cards from visited entities
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Stage 13:** quizzes inside missions and Library, never a separate home choice
  - Check: a first-time user can find this without being told a technical term first.
- **Stage 14:** creator corner, about, honesty-label explainer, settings inside Library
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Gate:** a beginner finishes a first mission unaided in under five minutes
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Stages 15–19: hardening and release

Make it fast, accessible, and shippable — or say why not.

- **Stage 15:** performance pass against docs/07 budgets on real weak hardware
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Stage 16:** accessibility pass — keyboard, screen-reader text, reduced motion, contrast
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Stage 17:** content audit — every claim re-checked against its source and label
  - Check: a first-time user can find this without being told a technical term first.
- **Stage 18:** packaging, offline behaviour, asset licence file, release notes draft
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Stage 19:** release candidate, final beginner test, creator approval, publish
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Gate:** all budgets green or the release notes name exactly what is not
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Quality gates that never move

These apply to every stage, including the boring ones.

- Home screen still shows at most three choices, verified by screenshot
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- fa and en string completeness test passes; RTL layout screenshot attached
  - Check: a first-time user can find this without being told a technical term first.
- Weak-profile performance numbers recorded, not estimated
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- New science claims listed with honesty labels and sources
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Keyboard and reduced-motion path still reaches the same information
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- PROGRESS.md updated in the same change as the code
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Blockers and open decisions

Named early, owned clearly.

- **3D asset strategy:** procedural geometry vs licensed models — creator decision
  - Check: a first-time user can find this without being told a technical term first.
- **Minimum hardware target:** exact device or profile to test against — creator decision
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Science review:** who checks content beyond the building agent's sources
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Licence for the project and any third-party assets before release
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Distribution channel:** web first, packaged app later, or both `[Planned]`
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Each blocker gets an owner and a date; unowned blockers block the stage
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Decision log

Why things are the way they are, so they are not re-argued weekly.

- 2026-12-23 (Stage 02): Home cards follow AGENTS.md — Explore / Missions / Library — not the stage-02 sample labels, because the three-choice rule is a non-negotiable.
- 2026-12-23 (Stage 22): Evolution content lives in `src/content/evolution.ts` with a zod validator (repo convention) and pure sims in `src/sim/evolution.ts`; fossils and misconception cards shipped in Part A because the Stage 22 task list and E2E require them, hardening deferred to Stage 23. Tree labels declutter below 125% zoom to avoid collisions.
- 2026-12-23 (Stage 23): Evolution lab is DOM/SVG only, so adaptive quality trims SVG density (histogram bars, labels, timeline markers) instead of GPU settings; defined in `evolutionLod` with unit test.
- 2026-12-23 (Stage 24): Micro lab split per stage files — Part A ships bacteria, virus, resistance; fungi and microbiome land in Part B. SIM diagram colony limited to small SVG glyphs; 5000-instance WebGL colony not built (recorded gap).
- 2026-12-23 (Stage 25): Micro adaptive quality caps hyphae segments and hides secondary role cards on low/potato tiers; microbiome remains a labelled non-medical toy.
- 2026-12-23 (Stage 26): Plant lab uses SVG only; growth animation is transform-only and no leaf-particle system was built (recorded gap). Pollination/seasons tabs and screenshots land in Stage 27.
- 2026-12-23 (Stage 27): Pollination caps bees by quality tier (`plantLod`) and shows an empty state when no seeds form; seasons are a labelled mid-latitude deciduous toy.
- 2026-12-23 (Stage 28): Missions use a tiny typed app-event bus and versioned local progress store; 30 missions ship across three paths. Fixed `App.readRoute` so `#/missions` and `#/library` no longer fall through to Explore on reload.
- 2026-12-23 (Stage 29): Parent/teacher view is read-only and local-only with print CSS; adaptive density for Missions hides only secondary DOM blocks, never mission runner content.
- 2026-12-23 (Stage 30): Quiz bank has 315 curated questions (32 hand-written core + 283 composed from existing sourced content records); stored in lazy LibraryPage chunk; LibraryPage moved to lazy route to stay under the 120 KB entry budget.
- 2026-12-23 (Stage 31): SRS uses injected timestamps and bounded SM-2-lite values; flashcard queue capped by quality tier; quiz mastery and weak-spot recommendations persist locally without accounts.
- 2026-12-23 (Stage 32): Free Lab scenes are local-only SVG toy scenes capped at 40 items; PNG export rasterises SVG via canvas; share card downloads only (no forced social).
- 2026-12-23 (Stage 33): Creator corner lives in Library (no home choice); presets validated at CI; Free Lab item cap follows quality tier while the item list mirror stays available for keyboard/SR users.
- 2026-12-23 (Stage 34): Search/Glossary live in a lazy GlobalSearch chunk to protect the 120 KB entry budget; search covers the five scoped types in FA/EN with fuzzy tolerance.
- 2026-12-23 (Stage 35): Web offline uses a cache-versioned service worker registered only in production; settings/missions/scenes load through the shared migration framework; Tauri uses bundled dist assets.
- 2026-12-23 (Stage 36): Perf budgets are explicit per mode and enforced by bundle check + Playwright scene diagnostics; 4-core iGPU devices start at medium; high-contrast/large-text/colorblind options deferred to Stage 37.
- 2026-12-23 (Stage 37): Display options are local settings with CSS token overrides; colorblind mode adds patterned progress bars and badge borders as second cues; bug-bash left real-device FPS as the remaining honest gap.
- 2026-12-23 (Stage 38): Version 1.0.0 is single-source across package/Cargo/Tauri; desktop bundle targets and icons are configured and CI-checked, but no installer was built or signed in this container (no Rust toolchain/certs) and no fake installer screenshot was produced.
- 2026-12-23 (Stage 39): v1.0.0 GitHub Release ships the web bundle zip and SHA256SUMS only; desktop installers remain unbuilt/unsigned and are clearly labelled in release notes and QA matrix, not hidden.
- 2026-12-24 (Stage 48): Blood cells animate entirely in the vertex shader from static instance matrices (no CPU per-particle loop); tier density differs 36→260 cells and 30→320 motes. Reduced motion holds shader time static, and rendering pauses when tab hidden or canvas off-screen.

- Home has three choices — Explore, Missions, Library — to prevent clutter creep
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Zoom is one continuous path, not separate modules per level
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Honesty labels live in content data, enforced by schema tests
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Weak-system budgets are release gates, not aspirations
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Persian and English ship together or not at all
  - Performance check: measure this on the weak-system profile before calling it done.
- New decisions append here with date and reason; old ones are superseded, not erased
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Handover notes

For whoever picks this up next, human or agent.

- Read AGENTS.md and docs 00–07 before touching code; they are the spec
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Trust evidence in this file over summaries in chat or commit messages
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- The creator is Amin — Telegram @mozrd, Rubika @angosht0 — for decisions above
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- When in doubt, simplify the beginner path and label the science honestly
  - Performance check: measure this on the weak-system profile before calling it done.
- Keep this file boring and factual; excitement belongs in the app
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Last updated:** 2026-12-24, Stage 69 complete — Release v2.0.0 published at https://github.com/khiyarusa/Biovia/releases/tag/v2.0.0; combined v2 update (stages 40–69) complete
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Stage table

| Stage | Name | Status | Evidence |
|---|---|---|---|
| — | Specification docs | done | README, AGENTS, docs 00–07, master prompt |
| 00 | Scaffold, CI, i18n skeleton | done | `docs/stage-reports/stage-00.md`, `docs/screenshots/stage-00/`, CI run on stage commit |
| 01 | Zoom state and navigation | done | `docs/stage-reports/stage-01.md`, `docs/screenshots/stage-01/`, 32 unit tests pass |
| 02 | Home (3 choices) and Explore shell | done | `docs/stage-reports/stage-02.md`, `docs/screenshots/stage-02/`, 43 unit + 8 E2E tests pass |
| 03 | WebGL renderer and quality tiers | not started | — |
| 04 | Body level | in progress — engine shipped in stage 04 | `docs/stage-reports/stage-04.md` |
| 05 | Organ level | not started | — |
| 06 | Tissue level | not started | — |
| 07 | Cell level | not started | — |
| 08 | Organelle level | not started | — |
| 09 | DNA / protein level | not started | — |
| 10 | Missions engine | not started | — |
| 11 | First mission set | not started | — |
| 12 | Library and review | not started | — |
| 13 | Quizzes | not started | — |
| 14 | Creator corner and settings | not started | — |
| 15 | Performance pass | not started | — |
| 16 | Accessibility pass | not started | — |
| 17 | Content audit | not started | — |
| 18 | Packaging | not started | — |
| 19 | Release | not started | — |
| 22 | Evolution & Phylogeny Part A | done | `docs/stage-reports/stage-22.md`, `docs/screenshots/stage-22/`, 126 unit + 3 evolution E2E pass, CI green on stage commit |
| 23 | Evolution & Phylogeny Part B | done | `docs/stage-reports/stage-23.md`, `docs/screenshots/stage-23/`, 128 unit + 4 evolution E2E pass, CI green on stage commit |
| 24 | Microbiology Part A | done | `docs/stage-reports/stage-24.md`, `docs/screenshots/stage-24/`, 134 unit + 3 micro E2E pass, CI green on stage commit |
| 25 | Microbiology Part B | done | `docs/stage-reports/stage-25.md`, `docs/screenshots/stage-25/`, 138 unit + 4 micro E2E pass, CI green on stage commit |
| 26 | Plant Biology Part A | done | `docs/stage-reports/stage-26.md`, `docs/screenshots/stage-26/`, 143 unit + 2 plants E2E pass, CI green on stage commit |
| 27 | Plant Biology Part B | done | `docs/stage-reports/stage-27.md`, `docs/screenshots/stage-27/`, 146 unit + 3 plants E2E pass, CI green on stage commit |
| 28 | Missions & Paths Part A | done | `docs/stage-reports/stage-28.md`, `docs/screenshots/stage-28/`, 152 unit + 2 missions E2E pass, CI green on stage commit |
| 29 | Missions & Paths Part B | done | `docs/stage-reports/stage-29.md`, `docs/screenshots/stage-29/`, 154 unit + 3 missions E2E pass, CI green on stage commit |
| 30 | Quizzes Part A | done | `docs/stage-reports/stage-30.md`, `docs/screenshots/stage-30/`, 158 unit + 3 quiz E2E pass, CI green on stage commit |
| 31 | Quizzes Part B | done | `docs/stage-reports/stage-31.md`, `docs/screenshots/stage-31/`, 165 unit + 6 quiz E2E pass, CI green on stage commit |
| 32 | Free Lab & Gallery Part A | done | `docs/stage-reports/stage-32.md`, `docs/screenshots/stage-32/`, 169 unit + 3 freelab E2E pass, CI green on stage commit |
| 33 | Free Lab & Creator Corner Part B | done | `docs/stage-reports/stage-33.md`, `docs/screenshots/stage-33/`, 171 unit + 5 freelab E2E pass, CI green on stage commit |
| 34 | Content Pipeline & Search Part A | done | `docs/stage-reports/stage-34.md`, `docs/screenshots/stage-34/`, 175 unit + 3 search E2E pass, CI green on stage commit |
| 35 | Offline & Migration Part B | done | `docs/stage-reports/stage-35.md`, `docs/screenshots/stage-35/`, 180 unit + 1 offline E2E pass, CI green on stage commit |
| 36 | Performance & A11y Part A | done | `docs/stage-reports/stage-36.md`, `docs/screenshots/stage-36/`, 184 unit + 3 perf/a11y E2E pass, CI green on stage commit |
| 37 | Performance & A11y Part B | done | `docs/stage-reports/stage-37.md`, `docs/screenshots/stage-37/`, 185 unit + 3 a11y + 1 perf E2E pass, CI green on stage commit |
| 38 | Release 1.0 Packaging & Docs Part A | done (desktop bundle blocker recorded) | `docs/stage-reports/stage-38.md`, `docs/screenshots/stage-38/`, 187 unit + 2 help E2E pass, CI green on stage commit |
| 39 | Release 1.0 Launch QA Part B | done (desktop installers unsigned/unavailable, recorded) | `docs/stage-reports/stage-39.md`, `docs/qa-1.0.0.md`, GitHub Release v1.0.0 assets+checksums, CI green on stage commit |
| 40 | v2 truth audit, baseline, budgets & harness | done | `docs/stage-reports/stage-40.md`, `docs/v2-audit-v1.md`, `docs/budgets-v2.md`, `docs/screenshots/stage-40/`, `docs/perf/stage-40.json`, 188 unit pass, CI green on stage commit |
| 41 | Design system 2.0 tokens/components | done | `docs/stage-reports/stage-41.md`, `docs/screenshots/stage-41/`, `docs/perf/stage-41.json`, 191 unit pass, CI green on stage commit |
| 42 | Spacious shell redesign | done | `docs/stage-reports/stage-42.md`, `docs/screenshots/stage-42/`, `docs/perf/stage-42.json`, 191 unit + 3 layout E2E pass, CI green on stage commit |
| 43 | Animated UI system | done | `docs/stage-reports/stage-43.md`, `docs/screenshots/stage-43/`, `docs/perf/stage-43.json`, 192 unit + 2 motion E2E pass, CI green on stage commit |
| 44 | Graphics engine core | done | `docs/stage-reports/stage-44.md`, `docs/screenshots/stage-44/`, `docs/perf/stage-44.json`, 195 unit pass, CI green on stage commit |
| 45 | PBR materials & textures | done | `docs/stage-reports/stage-45.md`, `docs/procedural-materials.md`, `docs/screenshots/stage-45/`, `docs/perf/stage-45.json`, 198 unit pass, CI green on stage commit |
| 46 | Cinematic lighting | done | `docs/stage-reports/stage-46.md`, `docs/screenshots/stage-46/`, `docs/perf/stage-46.json`, 201 unit pass, CI green on stage commit |
| 47 | Post-processing chain | done | `docs/stage-reports/stage-47.md`, `docs/screenshots/stage-47/`, `docs/perf/stage-47.json`, 204 unit pass, CI green on stage commit |
| 48 | Particles & instanced life | done | `docs/stage-reports/stage-48.md`, `docs/screenshots/stage-48/`, `docs/perf/stage-48.json`, 209 unit pass, CI green on stage commit |
| 49 | Body scale skin SSS & living idle | done | `docs/stage-reports/stage-49.md`, `docs/screenshots/stage-49/`, `docs/perf/stage-49.json`, 212 unit pass, CI green on stage commit |
| 50 | Organ scale detail & animation | done | `docs/stage-reports/stage-50.md`, `docs/screenshots/stage-50/`, `docs/perf/stage-50.json`, 215 unit pass, CI green on stage commit |
| 51 | Tissue scale scenes | done | `docs/stage-reports/stage-51.md`, `docs/screenshots/stage-51/`, `docs/perf/stage-51.json`, 217 unit pass, CI green on stage commit |
| 52 | Cell scale graphics refresh | done | `docs/stage-reports/stage-52.md`, `docs/screenshots/stage-52/`, `docs/perf/stage-52.json`, 217 unit pass, CI green after explore init timeout fix |
| 53 | Organelle scale living detail | done | `docs/stage-reports/stage-53.md`, `docs/screenshots/stage-53/`, `docs/perf/stage-53.json`, 219 unit pass, CI green on stage commit |
| 54 | DNA/RNA/protein central dogma visuals | done | `docs/stage-reports/stage-54.md`, `docs/screenshots/stage-54/`, `docs/perf/stage-54.json`, 219 unit + guided DNA E2E, CI green on stage commit |
| 55 | Microbes/plants/ecology/evolution graphics refresh | done | `docs/stage-reports/stage-55.md`, `docs/screenshots/stage-55/`, `docs/perf/stage-55.json`, 220 unit pass, CI green on stage commit |
| 56 | Physiology labs visuals | done | `docs/stage-reports/stage-56.md`, `docs/screenshots/stage-56/`, `docs/perf/stage-56.json`, 220 unit + physiology reduced-motion E2E, CI green on stage commit |
| 57 | Biology depth I (body/organ/tissue) | done | `docs/stage-reports/stage-57.md`, `docs/screenshots/stage-57/`, `docs/perf/stage-57.json`, 221 unit pass, 18/18 atlas expert, 39 glossary terms, CI green on stage commit |
| 58 | Biology depth II (cell/organelle/DNA) | done | `docs/stage-reports/stage-58.md`, `docs/screenshots/stage-58/`, `docs/perf/stage-58.json`, 223 unit pass, 6 molecular facts, 4 new misconceptions, 319 quiz, CI green on stage commit |
| 59 | Biology depth III + honesty audit | done | `docs/stage-reports/stage-59.md`, `docs/honesty-audit-v2.md`, `docs/screenshots/stage-59/`, `docs/perf/stage-59.json`, 226 unit pass, 51 glossary terms, CI green on stage commit |
| 60 | Beginner clarity & guided journey | done | `docs/stage-reports/stage-60.md`, `docs/screenshots/stage-60/`, `docs/perf/stage-60.json`, 226 unit + beginner E2E fa/en, CI green on stage commit |
| 61 | FA/EN RTL + accessibility hardening | done | `docs/stage-reports/stage-61.md`, `docs/a11y-v2.md`, `docs/screenshots/stage-61/`, `docs/perf/stage-61.json`, 226 unit + keyboard journey E2E, CI green after b3329c7 |
| 62 | Runtime lightness | done | `docs/stage-reports/stage-62.md`, `docs/screenshots/stage-62/`, `docs/perf/stage-62.json`, 230 unit pass, CI green on stage commit |
| 63 | Perf gates + visual QA in CI | done | `docs/stage-reports/stage-63.md`, `docs/screenshots/stage-63/`, `docs/visual-baselines/manifest.json`, `docs/perf/stage-63.json`, 233 unit pass, `check:perf` + `visual-qa` CI jobs, CI green on stage commit |
| 64 | Animation everywhere | done | `docs/stage-reports/stage-64.md`, `docs/screenshots/stage-64/`, `docs/perf/stage-64.json`, 233 unit pass, CI green on stage commit |
| 65 | Responsive & input | done | `docs/stage-reports/stage-65.md`, `docs/screenshots/stage-65/`, `docs/perf/stage-65.json`, 233 unit pass, CI green on stage commit |
| 66 | Bug bash & declutter | done | `docs/stage-reports/stage-66.md`, `docs/screenshots/stage-66/`, `docs/perf/stage-66.json`, 233 unit pass, CI green on stage commit |
| 67 | Docs & guides FA/EN + release notes | done | `docs/stage-reports/stage-67.md`, `docs/release-notes-2.0.0.md`, `docs/screenshots/stage-67/`, `docs/screenshots/release-2.0/`, 235 unit pass, docs links test 2/2, CI green on stage commit |
| 68 | Release 2.0 packaging + Actions builds | done (unsigned; clean-VM installs & signing certs logged) | `docs/stage-reports/stage-68.md`, `docs/release-checksums-2.0.0.txt`, `docs/screenshots/stage-68/`, `docs/perf/stage-68.json`, release workflow run 51544489146 success, 5 unsigned installers + web zip + SHA256SUMS verified 9/9, 235 unit pass, CI green on `e1bc7ed` |
| 69 | Final QA & Release 2.0 | done (v2.0.0 published; owner-only gaps logged) | `docs/stage-reports/stage-69.md`, `docs/qa-2.0.0.md`, `docs/screenshots/stage-69/`, `docs/perf/stage-69.json`, GitHub Release v2.0.0 (tag `0121bc3`, workflow run 51547086566 success, assets downloaded & checksums 9/9 OK), 235 unit + 85 Playwright pass, CI green on final HEAD |

## Evidence log

Append one row per completed stage; never rewrite history.

| Date | Stage | Evidence paths | Weak-profile result | Notes |
|---|---|---|---|---|
| — | Specification | `README.md`, `docs/` | n/a | Docs only; no app claimed |
| 2026-12-23 | 00 | `docs/stage-reports/stage-00.md`, `docs/screenshots/stage-00/` | 4x CPU throttle, Chromium headless; see report | Vite+React+TS, Tauri scaffold, tests+CI, 9 unit / 3 E2E+visual passed |
| 2026-12-23 | 01 | `docs/stage-reports/stage-01.md`, `docs/screenshots/stage-01/` | 4x CPU throttle; shell 61.7 KB gzip | Zoom model, quality tiers, state components, content schema, 32 unit tests pass |
| 2026-12-23 | 02 | `docs/stage-reports/stage-02.md`, `docs/screenshots/stage-02/` | 4x CPU throttle; JS 65.4 KB gzip | Design system, kit, shell, 3-choice home, onboarding, settings; 43 unit + 8 Playwright pass |
| 2026-12-23 | 03 | `docs/stage-reports/stage-03.md`, `docs/screenshots/stage-03/` | 4x CPU throttle; DOMContentLoaded 173 ms; fonts 128 KB; JS 66.1 KB gzip | Fonts, translated kit, storage warning, a11y live region, 45 unit + 8 Playwright pass |
| 2026-12-23 | 04 | `docs/stage-reports/stage-04.md`, `docs/screenshots/stage-04/` | SwiftShader software WebGL + 4x CPU: 1.4 fps Medium / 2.7 fps Potato (container lower bound; real GPU not yet measured) | Engine, 3D scene, picking, labels, fallback, post, instancing; 54 unit + 11 Playwright pass |
| 2026-12-23 | 05 | `docs/stage-reports/stage-05.md`, `docs/screenshots/stage-05/` | SwiftShader + 4x CPU: 1.4 fps Medium / 2.7 fps Potato; DCL 148 ms | Post tier mapping, WebGPU opt-in setting, keyboard mirror, 55 unit + 12 Playwright pass |
| 2026-12-23 | 06 | `docs/stage-reports/stage-06.md`, `docs/screenshots/stage-06/` | Procedural atlas 18 parts; initial JS 75.0 KB gzip, lazy 3D 356.3 KB gzip | Atlas data+schema, 7 systems filter, part inspector, 58 unit + 12 Playwright pass |
| 2026-12-23 | 07 | `docs/stage-reports/stage-07.md`, `docs/screenshots/stage-07/` | Potato tier interactive E2E; bundle unchanged ~75 KB initial | Explode/isolate/fade/X-ray/slice, 3 guided tours, 61 unit pass |
| 2026-12-23 | 08 | `docs/stage-reports/stage-08.md`, `docs/screenshots/stage-08/` | SVG cell view; initial JS 84.8 KB gzip | 3 cell types, 12 organelles, 4 transport modes sim; 71 unit + 3 cell E2E pass |
| 2026-12-23 | 09 | `docs/stage-reports/stage-09.md`, `docs/screenshots/stage-09/` | SVG cell view; JS 84.8 KB gzip | Cutaway, zoom-to-organelle, scale bar, misconception callouts; 71 unit + 4 cell E2E pass |
| 2026-12-23 | 10 | `docs/stage-reports/stage-10.md`, `docs/screenshots/stage-10/` | DOM/SVG DNA lab; initial JS 89.9 KB gzip | Helix builder, transcription, translation, interactive codon table; 82 unit + 4 DNA E2E pass |
| 2026-12-23 | 11 | `docs/stage-reports/stage-11.md`, `docs/screenshots/stage-11/` | DOM/SVG lab; initial JS 92.7 KB gzip | Mutation lab + protein fold toy; 82 unit + 6 DNA E2E pass |
| 2026-12-23 | 12 | `docs/stage-reports/stage-12.md`, `docs/screenshots/stage-12/` | DOM tables; initial JS 98.2 KB gzip | Traits library, mono/di Punnett, seeded breeding + chi-square-lite; 88 unit + 4 genetics E2E pass |
| 2026-12-23 | 13 | `docs/stage-reports/stage-13.md`, `docs/screenshots/stage-13/` | DOM/SVG pedigree; JS <100 KB gzip | Pedigree builder, genotype inference, family-risk explainer with disclaimer; 91 unit + 5 genetics E2E pass |
| 2026-12-23 | 14 | `docs/stage-reports/stage-14.md`, `docs/screenshots/stage-14/` | SVG/DOM; initial JS 103.2 KB gzip | Heart toy model, ECG, stenosis, red-cell follow; 96 unit + 2 physiology E2E pass |
| 2026-12-23 | 15 | `docs/stage-reports/stage-15.md`, `docs/screenshots/stage-15/` | SVG/DOM; initial JS ~103 KB gzip | Blood fractions, cell counts, BP cuff explainer with not-medical-advice notice; 100 unit + 3 physiology E2E pass |
| 2026-12-23 | 16 | `docs/stage-reports/stage-16.md`, `docs/screenshots/stage-16/` | SVG/DOM | Neuron/synapse toy, caffeine educational demo, brain atlas 8 regions; 103 unit + 4 physiology E2E pass |
| 2026-12-23 | 17 | `docs/stage-reports/stage-17.md`, `docs/screenshots/stage-17/` | SVG/DOM | Reflex arc timing, eye focus, ear pitch, taste myth-bust; 106 unit + 5 physiology E2E pass |
| 2026-12-23 | 18 | `docs/stage-reports/stage-18.md`, `docs/screenshots/stage-18/` | SVG/DOM | Enzyme pH/temp toy, breathing CO2 feedback, immune timeline + antibody match, vaccine explainer; 110 unit + 6 physiology E2E pass |
| 2026-12-23 | 19 | `docs/stage-reports/stage-19.md`, `docs/screenshots/stage-19/` | SVG/DOM | Glucose-insulin loop, thyroid feedback, homeostasis dashboard; 112 unit + 7 physiology E2E pass |
| 2026-12-23 | 20 | `docs/stage-reports/stage-20.md`, `docs/screenshots/stage-20/` | SVG/DOM | Species library, food-web validation, 10% pyramid, logistic + predator-prey sims; 116 unit + 2 ecology E2E pass |
| 2026-12-23 | 21 | `docs/stage-reports/stage-21.md`, `docs/screenshots/stage-21/` | SVG/DOM | Climate controls, drought/flood flags, Shannon diversity + ecosystem health; 117 unit + 3 ecology E2E pass |
| 2026-12-23 | 22 | `docs/stage-reports/stage-22.md`, `docs/screenshots/stage-22/` | SVG/DOM; sim 1000×200 ≈14 ms/run | Selection/speciation/tree/fossils/myths; 126 unit + 3 evolution E2E pass; CI green on stage commit |
| 2026-12-23 | 23 | `docs/stage-reports/stage-23.md`, `docs/screenshots/stage-23/` | SVG/DOM; initial JS 86.8 KB gzip; evo chunk 9.2 KB gzip | Validators, states, keyboard/SR mirror, adaptive tier mapping; 128 unit + 4 evolution E2E pass |
| 2026-12-23 | 24 | `docs/stage-reports/stage-24.md`, `docs/screenshots/stage-24/` | SVG/DOM; initial JS 88.9 KB gzip; micro chunk 6.1 KB gzip | Bacteria shapes/structures/growth curve, virus cycle stepper + compare, resistance sim; 134 unit + 3 micro E2E pass |
| 2026-12-23 | 25 | `docs/stage-reports/stage-25.md`, `docs/screenshots/stage-25/` | SVG/DOM; initial JS 89.9 KB gzip; micro chunk 8.2 KB gzip | Fungi hyphae/decomposition/lifecycle, microbiome balance, validators, empty states, micro tier LOD; 138 unit + 4 micro E2E pass |
| 2026-12-23 | 26 | `docs/stage-reports/stage-26.md`, `docs/screenshots/stage-26/` | SVG/DOM; initial JS 91.2 KB gzip; plants chunk 3.2 KB gzip | Photosynthesis limiting-factor lab, growth/tropism stepper, stomata/transpiration; 143 unit + 2 plants E2E pass |
| 2026-12-23 | 27 | `docs/stage-reports/stage-27.md`, `docs/screenshots/stage-27/` | SVG/DOM; initial JS 92.2 KB gzip; plants chunk 5.6 KB gzip | Pollination bee/cover/anatomy/dispersal, seasons day/temp tree, validator + tier LOD + empty state; 146 unit + 3 plants E2E pass |
| 2026-12-23 | 28 | `docs/stage-reports/stage-28.md`, `docs/screenshots/stage-28/` | DOM/SVG; initial JS 104.6 KB gzip | 3 paths / 30 missions, event-driven objectives, hints, XP/badges, versioned persistence, route fix; 152 unit + 2 missions E2E pass |
| 2026-12-23 | 29 | `docs/stage-reports/stage-29.md`, `docs/screenshots/stage-29/` | DOM/SVG; initial JS 105.6 KB gzip | Mission validator + 30 missions, parent/teacher print summary, tier LOD, route ErrorBoundary; 154 unit + 3 missions E2E pass |
| 2026-12-23 | 30 | `docs/stage-reports/stage-30.md`, `docs/screenshots/stage-30/` | DOM/SVG; initial JS 106.4 KB gzip; LibraryPage 12.4 KB gzip | 315-question tagged bank, quick/topic/timed exam modes, answer explanations + explorer links, validator; 158 unit + 3 quiz E2E pass |
| 2026-12-23 | 31 | `docs/stage-reports/stage-31.md`, `docs/screenshots/stage-31/` | DOM/SVG; initial JS 107.2 KB gzip; LibraryPage 14.2 KB gzip | SM-2-lite flashcards, due queue, grades, versioned store, mastery/weak-spots + recommended mission, flashcard tier LOD; 165 unit + 6 quiz E2E pass |
| 2026-12-23 | 32 | `docs/stage-reports/stage-32.md`, `docs/screenshots/stage-32/` | DOM/SVG; initial JS 108.6 KB gzip; LibraryPage 18.7 KB gzip | Free Lab spawn/tweak/save, scene validator, gallery rename/delete, PNG/JSON/share card exports; 169 unit + 3 freelab E2E pass |
| 2026-12-23 | 33 | `docs/stage-reports/stage-33.md`, `docs/screenshots/stage-33/` | DOM/SVG; initial JS 109.8 KB gzip; LibraryPage 20.0 KB gzip | Creator corner (Amin/@mozrd/@angosht0, honesty labels, licences), 4 validated presets, freelab tier cap + SR mirror; 171 unit + 5 freelab E2E pass |
| 2026-12-23 | 34 | `docs/stage-reports/stage-34.md`, `docs/screenshots/stage-34/` | DOM/SVG; initial JS 110.4 KB gzip; GlobalSearch 1.6 KB gzip | CI duplicate/view validators, 33-term glossary, FA/EN fuzzy global search + glossary view; 175 unit + 3 search E2E pass |
| 2026-12-23 | 35 | `docs/stage-reports/stage-35.md`, `docs/screenshots/stage-35/` | DOM/SVG; initial JS 110.7 KB gzip; SW cache biovia-shell-v1 | Service worker offline shell + cache versioning, migration framework wired to settings/missions/scenes, CI offline check; 180 unit + 1 offline E2E pass |
| 2026-12-23 | 36 | `docs/stage-reports/stage-36.md`, `docs/screenshots/stage-36/` | Initial JS 110.8 KB gzip; Explore3D 136.5 KB gzip; diagnostics within budget | Per-mode budgets in CI, 4-core medium tuning, 3D stats diagnostics, focus outline, axe 10 routes + keyboard E2E; 184 unit + 3 perf/a11y E2E pass |
| 2026-12-23 | 37 | `docs/stage-reports/stage-37.md`, `docs/screenshots/stage-37/` | Initial JS 111.0 KB gzip; Explore3D 136.5 KB gzip; CSS 3.1 KB gzip | High contrast, larger text, colorblind palette persisted; bug-bash states/focus; 185 unit + 3 a11y E2E + 1 perf E2E pass |
| 2026-12-23 | 38 | `docs/stage-reports/stage-38.md`, `docs/screenshots/stage-38/` | v1.0.0; initial JS 111.3 KB gzip | Version 1.0.0 single-source, Tauri NSIS/MSI/DMG/AppImage/deb config+icons+metadata, in-app Help/FAQ/troubleshooting/release notes, repo docs+CHANGELOG; 187 unit + 2 help E2E pass; desktop installers blocked (no Rust toolchain) |
| 2026-12-23 | 39 | `docs/stage-reports/stage-39.md`, `docs/qa-1.0.0.md`, `docs/screenshots/stage-39/`, `docs/release-checksums-1.0.0.txt` | v1.0.0 web release; entry JS 111.3 KB gzip; 187 unit + 75 Playwright tests | Final QA matrix, web bundle zip + SHA256SUMS GitHub Release v1.0.0 (tag commit 8b648f8, CI run 51462441094); desktop installers not built/signed (blocker recorded honestly) |
| 2026-12-23 | 00 | `docs/stage-reports/stage-00.md`, `docs/screenshots/stage-00/` | 4x CPU throttle, Chromium headless; see report | Vite+React+TS, Tauri scaffold, tests+CI, 9 unit / 3 E2E+visual passed |
| 2026-12-23 | 01 | `docs/stage-reports/stage-01.md`, `docs/screenshots/stage-01/` | 4x CPU throttle; shell 61.7 KB gzip | Zoom model, quality tiers, state components, content schema, 32 unit tests pass |
| 2026-12-23 | 02 | `docs/stage-reports/stage-02.md`, `docs/screenshots/stage-02/` | 4x CPU throttle; JS 65.4 KB gzip | Design system, kit, shell, 3-choice home, onboarding, settings; 43 unit + 8 Playwright pass |
| 2026-12-23 | 03 | `docs/stage-reports/stage-03.md`, `docs/screenshots/stage-03/` | 4x CPU throttle; DOMContentLoaded 173 ms; fonts 128 KB; JS 66.1 KB gzip | Fonts, translated kit, storage warning, a11y live region, 45 unit + 8 Playwright pass |
| 2026-12-23 | 04 | `docs/stage-reports/stage-04.md`, `docs/screenshots/stage-04/` | SwiftShader software WebGL + 4x CPU: 1.4 fps Medium / 2.7 fps Potato (container lower bound; real GPU not yet measured) | Engine, 3D scene, picking, labels, fallback, post, instancing; 54 unit + 11 Playwright pass |
| 2026-12-23 | 05 | `docs/stage-reports/stage-05.md`, `docs/screenshots/stage-05/` | SwiftShader + 4x CPU: 1.4 fps Medium / 2.7 fps Potato; DCL 148 ms | Post tier mapping, WebGPU opt-in setting, keyboard mirror, 55 unit + 12 Playwright pass |
| 2026-12-23 | 06 | `docs/stage-reports/stage-06.md`, `docs/screenshots/stage-06/` | Procedural atlas 18 parts; initial JS 75.0 KB gzip, lazy 3D 356.3 KB gzip | Atlas data+schema, 7 systems filter, part inspector, 58 unit + 12 Playwright pass |
| 2026-12-23 | 07 | `docs/stage-reports/stage-07.md`, `docs/screenshots/stage-07/` | Potato tier interactive E2E; bundle unchanged ~75 KB initial | Explode/isolate/fade/X-ray/slice, 3 guided tours, 61 unit pass |
| 2026-12-23 | 08 | `docs/stage-reports/stage-08.md`, `docs/screenshots/stage-08/` | SVG cell view; initial JS 84.8 KB gzip | 3 cell types, 12 organelles, 4 transport modes sim; 71 unit + 3 cell E2E pass |
| 2026-12-23 | 09 | `docs/stage-reports/stage-09.md`, `docs/screenshots/stage-09/` | SVG cell view; JS 84.8 KB gzip | Cutaway, zoom-to-organelle, scale bar, misconception callouts; 71 unit + 4 cell E2E pass |
| 2026-12-23 | 10 | `docs/stage-reports/stage-10.md`, `docs/screenshots/stage-10/` | DOM/SVG DNA lab; initial JS 89.9 KB gzip | Helix builder, transcription, translation, interactive codon table; 82 unit + 4 DNA E2E pass |
| 2026-12-23 | 11 | `docs/stage-reports/stage-11.md`, `docs/screenshots/stage-11/` | DOM/SVG lab; initial JS 92.7 KB gzip | Mutation lab + protein fold toy; 82 unit + 6 DNA E2E pass |
| 2026-12-23 | 12 | `docs/stage-reports/stage-12.md`, `docs/screenshots/stage-12/` | DOM tables; initial JS 98.2 KB gzip | Traits library, mono/di Punnett, seeded breeding + chi-square-lite; 88 unit + 4 genetics E2E pass |
| 2026-12-23 | 13 | `docs/stage-reports/stage-13.md`, `docs/screenshots/stage-13/` | DOM/SVG pedigree; JS <100 KB gzip | Pedigree builder, genotype inference, family-risk explainer with disclaimer; 91 unit + 5 genetics E2E pass |
| 2026-12-23 | 14 | `docs/stage-reports/stage-14.md`, `docs/screenshots/stage-14/` | SVG/DOM; initial JS 103.2 KB gzip | Heart toy model, ECG, stenosis, red-cell follow; 96 unit + 2 physiology E2E pass |
| 2026-12-23 | 15 | `docs/stage-reports/stage-15.md`, `docs/screenshots/stage-15/` | SVG/DOM; initial JS ~103 KB gzip | Blood fractions, cell counts, BP cuff explainer with not-medical-advice notice; 100 unit + 3 physiology E2E pass |
| 2026-12-23 | 16 | `docs/stage-reports/stage-16.md`, `docs/screenshots/stage-16/` | SVG/DOM | Neuron/synapse toy, caffeine educational demo, brain atlas 8 regions; 103 unit + 4 physiology E2E pass |
| 2026-12-23 | 17 | `docs/stage-reports/stage-17.md`, `docs/screenshots/stage-17/` | SVG/DOM | Reflex arc timing, eye focus, ear pitch, taste myth-bust; 106 unit + 5 physiology E2E pass |
| 2026-12-23 | 18 | `docs/stage-reports/stage-18.md`, `docs/screenshots/stage-18/` | SVG/DOM | Enzyme pH/temp toy, breathing CO2 feedback, immune timeline + antibody match, vaccine explainer; 110 unit + 6 physiology E2E pass |
| 2026-12-23 | 19 | `docs/stage-reports/stage-19.md`, `docs/screenshots/stage-19/` | SVG/DOM | Glucose-insulin loop, thyroid feedback, homeostasis dashboard; 112 unit + 7 physiology E2E pass |
| 2026-12-23 | 20 | `docs/stage-reports/stage-20.md`, `docs/screenshots/stage-20/` | SVG/DOM | Species library, food-web validation, 10% pyramid, logistic + predator-prey sims; 116 unit + 2 ecology E2E pass |
| 2026-12-23 | 21 | `docs/stage-reports/stage-21.md`, `docs/screenshots/stage-21/` | SVG/DOM | Climate controls, drought/flood flags, Shannon diversity + ecosystem health; 117 unit + 3 ecology E2E pass |
| 2026-12-23 | 22 | `docs/stage-reports/stage-22.md`, `docs/screenshots/stage-22/` | SVG/DOM; sim 1000×200 ≈14 ms/run | Selection/speciation/tree/fossils/myths; 126 unit + 3 evolution E2E pass; CI green on stage commit |
| 2026-12-23 | 23 | `docs/stage-reports/stage-23.md`, `docs/screenshots/stage-23/` | SVG/DOM; initial JS 86.8 KB gzip; evo chunk 9.2 KB gzip | Validators, states, keyboard/SR mirror, adaptive tier mapping; 128 unit + 4 evolution E2E pass |
| 2026-12-23 | 24 | `docs/stage-reports/stage-24.md`, `docs/screenshots/stage-24/` | SVG/DOM; initial JS 88.9 KB gzip; micro chunk 6.1 KB gzip | Bacteria shapes/structures/growth curve, virus cycle stepper + compare, resistance sim; 134 unit + 3 micro E2E pass |
| 2026-12-23 | 25 | `docs/stage-reports/stage-25.md`, `docs/screenshots/stage-25/` | SVG/DOM; initial JS 89.9 KB gzip; micro chunk 8.2 KB gzip | Fungi hyphae/decomposition/lifecycle, microbiome balance, validators, empty states, micro tier LOD; 138 unit + 4 micro E2E pass |
| 2026-12-23 | 26 | `docs/stage-reports/stage-26.md`, `docs/screenshots/stage-26/` | SVG/DOM; initial JS 91.2 KB gzip; plants chunk 3.2 KB gzip | Photosynthesis limiting-factor lab, growth/tropism stepper, stomata/transpiration; 143 unit + 2 plants E2E pass |
| 2026-12-23 | 27 | `docs/stage-reports/stage-27.md`, `docs/screenshots/stage-27/` | SVG/DOM; initial JS 92.2 KB gzip; plants chunk 5.6 KB gzip | Pollination bee/cover/anatomy/dispersal, seasons day/temp tree, validator + tier LOD + empty state; 146 unit + 3 plants E2E pass |
| 2026-12-23 | 28 | `docs/stage-reports/stage-28.md`, `docs/screenshots/stage-28/` | DOM/SVG; initial JS 104.6 KB gzip | 3 paths / 30 missions, event-driven objectives, hints, XP/badges, versioned persistence, route fix; 152 unit + 2 missions E2E pass |
| 2026-12-23 | 29 | `docs/stage-reports/stage-29.md`, `docs/screenshots/stage-29/` | DOM/SVG; initial JS 105.6 KB gzip | Mission validator + 30 missions, parent/teacher print summary, tier LOD, route ErrorBoundary; 154 unit + 3 missions E2E pass |
| 2026-12-23 | 30 | `docs/stage-reports/stage-30.md`, `docs/screenshots/stage-30/` | DOM/SVG; initial JS 106.4 KB gzip; LibraryPage 12.4 KB gzip | 315-question tagged bank, quick/topic/timed exam modes, answer explanations + explorer links, validator; 158 unit + 3 quiz E2E pass |
| 2026-12-23 | 31 | `docs/stage-reports/stage-31.md`, `docs/screenshots/stage-31/` | DOM/SVG; initial JS 107.2 KB gzip; LibraryPage 14.2 KB gzip | SM-2-lite flashcards, due queue, grades, versioned store, mastery/weak-spots + recommended mission, flashcard tier LOD; 165 unit + 6 quiz E2E pass |
| 2026-12-23 | 32 | `docs/stage-reports/stage-32.md`, `docs/screenshots/stage-32/` | DOM/SVG; initial JS 108.6 KB gzip; LibraryPage 18.7 KB gzip | Free Lab spawn/tweak/save, scene validator, gallery rename/delete, PNG/JSON/share card exports; 169 unit + 3 freelab E2E pass |
| 2026-12-23 | 33 | `docs/stage-reports/stage-33.md`, `docs/screenshots/stage-33/` | DOM/SVG; initial JS 109.8 KB gzip; LibraryPage 20.0 KB gzip | Creator corner (Amin/@mozrd/@angosht0, honesty labels, licences), 4 validated presets, freelab tier cap + SR mirror; 171 unit + 5 freelab E2E pass |
| 2026-12-23 | 34 | `docs/stage-reports/stage-34.md`, `docs/screenshots/stage-34/` | DOM/SVG; initial JS 110.4 KB gzip; GlobalSearch 1.6 KB gzip | CI duplicate/view validators, 33-term glossary, FA/EN fuzzy global search + glossary view; 175 unit + 3 search E2E pass |
| 2026-12-23 | 35 | `docs/stage-reports/stage-35.md`, `docs/screenshots/stage-35/` | DOM/SVG; initial JS 110.7 KB gzip; SW cache biovia-shell-v1 | Service worker offline shell + cache versioning, migration framework wired to settings/missions/scenes, CI offline check; 180 unit + 1 offline E2E pass |
| 2026-12-23 | 36 | `docs/stage-reports/stage-36.md`, `docs/screenshots/stage-36/` | Initial JS 110.8 KB gzip; Explore3D 136.5 KB gzip; diagnostics within budget | Per-mode budgets in CI, 4-core medium tuning, 3D stats diagnostics, focus outline, axe 10 routes + keyboard E2E; 184 unit + 3 perf/a11y E2E pass |
| 2026-12-23 | 37 | `docs/stage-reports/stage-37.md`, `docs/screenshots/stage-37/` | Initial JS 111.0 KB gzip; Explore3D 136.5 KB gzip; CSS 3.1 KB gzip | High contrast, larger text, colorblind palette persisted; bug-bash states/focus; 185 unit + 3 a11y E2E + 1 perf E2E pass |
| 2026-12-23 | 38 | `docs/stage-reports/stage-38.md`, `docs/screenshots/stage-38/` | v1.0.0; initial JS 111.3 KB gzip | Version 1.0.0 single-source, Tauri NSIS/MSI/DMG/AppImage/deb config+icons+metadata, in-app Help/FAQ/troubleshooting/release notes, repo docs+CHANGELOG; 187 unit + 2 help E2E pass; desktop installers blocked (no Rust toolchain) |
| 2026-12-23 | 39 | `docs/stage-reports/stage-39.md`, `docs/qa-1.0.0.md`, `docs/screenshots/stage-39/`, `docs/release-checksums-1.0.0.txt` | v1.0.0 web release; entry JS 111.3 KB gzip; 187 unit + 75 Playwright tests | Final QA matrix, web bundle zip + SHA256SUMS GitHub Release v1.0.0 (tag commit 8b648f8, CI run 51462441094); desktop installers not built/signed (blocker recorded honestly) |
| 2026-12-24 | 40 | `docs/stage-reports/stage-40.md`, `docs/v2-audit-v1.md`, `docs/budgets-v2.md`, `docs/screenshots/stage-40/`, `docs/perf/stage-40.json` | SwiftShader + 4x CPU: high 1.8 fps / potato 3.3 fps; entry JS 111.3 KB gzip | Audit, per-tier budget table, generic v2 harness + CI artifact job; 188 unit tests pass |
| 2026-12-24 | 41 | `docs/stage-reports/stage-41.md`, `docs/screenshots/stage-41/`, `docs/perf/stage-41.json` | SwiftShader + 4x CPU: high 1.7 / potato 2.9 fps; entry JS 111.4 KB gzip | Design tokens 2.0 typed+CSS, rebuilt components, contrast+token parity tests; 191 unit tests pass |
| 2026-12-24 | 42 | `docs/stage-reports/stage-42.md`, `docs/screenshots/stage-42/`, `docs/perf/stage-42.json` | SwiftShader + 4x CPU; canvas ≥75% viewport desktop+mobile | Canvas-dominant shell, collapsible floating controls, animated home hero; 191 unit + 3 layout E2E pass |
| 2026-12-24 | 43 | `docs/stage-reports/stage-43.md`, `docs/screenshots/stage-43/`, `docs/perf/stage-43.json` | SwiftShader + 4x CPU: high 1.5 / potato 2.7 fps; CSS 4.8 KB gzip | Motion system, lively loading, reduced-motion E2E; 192 unit + 2 motion E2E pass |
| 2026-12-24 | 44 | `docs/stage-reports/stage-44.md`, `docs/screenshots/stage-44/`, `docs/perf/stage-44.json` | SwiftShader + 4x CPU: high 1.7 fps (21,379 tris/40 draws) / potato 2.6 fps (38,684 tris/26 draws) | Tier config fields, frustum culling, hidden diagnostics, disposal/instancing tests; 195 unit pass |
| 2026-12-24 | 45 | `docs/stage-reports/stage-45.md`, `docs/procedural-materials.md`, `docs/screenshots/stage-45/`, `docs/perf/stage-45.json` | SwiftShader + 4x CPU: high 1.6 fps / potato 7.1 fps; texture mem 4.0 MB high / 0.25 MB potato | Procedural 9-kind PBR library, tier caps, memory estimator + dispose; 198 unit pass |
| 2026-12-24 | 46 | `docs/stage-reports/stage-46.md`, `docs/screenshots/stage-46/`, `docs/perf/stage-46.json` | SwiftShader + 4x CPU: high 1.6 fps (26,561 tris/55 draws) / potato 6.5 fps (25,292 tris/24 draws) | Per-tier lighting rig, fog, soft shadows, shafts, exposure adaptation; 201 unit pass |
| 2026-12-24 | 47 | `docs/stage-reports/stage-47.md`, `docs/screenshots/stage-47/`, `docs/perf/stage-47.json` | SwiftShader + 4x CPU: high post-on 0.7 fps / post-off 2.2 fps / potato 6.1 fps | DOF+bloom+FXAA+grade chain, env probe, postEffects toggle, disable order; 204 unit pass |
| 2026-12-24 | 48 | `docs/stage-reports/stage-48.md`, `docs/screenshots/stage-48/`, `docs/perf/stage-48.json` | SwiftShader + 4x CPU: high 0.8 fps (53,108 tris/98 draws) / potato 7 fps (14,540 tris/25 draws) | GPU-animated instanced blood cells + motes, static matrices, visibility/offscreen pause, calm motion; 209 unit pass |
| 2026-12-24 | 49 | `docs/stage-reports/stage-49.md`, `docs/screenshots/stage-49/`, `docs/perf/stage-49.json` | SwiftShader + 4x CPU: high 0.8 fps (57,572 tris/102 draws) / potato 6.5 fps (14,540 tris/25 draws) | Skin SSS rim approximation, layer fade transitions + layer chips, breathing/posture idle; 212 unit pass |
| 2026-12-24 | 50 | `docs/stage-reports/stage-50.md`, `docs/screenshots/stage-50/`, `docs/perf/stage-50.json` | SwiftShader + 4x CPU: high 0.7 fps (57,572 tris/104 draws) / potato 7.7 fps (14,540 tris/26 draws) | Organ FX single-draw GPU particles, heartbeat/lung/brain/liver/kidney idle, sourced expert layers; 215 unit pass |
| 2026-12-24 | 51 | `docs/stage-reports/stage-51.md`, `docs/screenshots/stage-51/`, `docs/perf/stage-51.json` | SwiftShader + 4x CPU: high 0.7 fps / potato 8.3 fps; tissue glyphs 29 high vs 10 potato | New Tissue lab route, 5 sourced tissue scenes, animated SVG, tier density; 217 unit pass |
| 2026-12-24 | 52 | `docs/stage-reports/stage-52.md`, `docs/screenshots/stage-52/`, `docs/perf/stage-52.json` | SwiftShader + 4x CPU: body high 0.8 / potato 6.8 fps; cell SVG 6 types, lipids 22 high vs 8 potato | Lipid ring/cytoplasm/cytoskeleton/transport gate animations, 6 distinct cell types; 217 unit pass; CI had a 3D init timeout flake fixed in f2a5037 |
| 2026-12-24 | 53 | `docs/stage-reports/stage-53.md`, `docs/screenshots/stage-53/`, `docs/perf/stage-53.json` | SwiftShader + 4x CPU: body high 0.8 / potato 7.3 fps; organelle traffic 7 high vs 2 potato | Organelle living details, 6 sourced expert layers, tier-capped traffic; 219 unit pass |
| 2026-12-24 | 54 | `docs/stage-reports/stage-54.md`, `docs/screenshots/stage-54/`, `docs/perf/stage-54.json` | SwiftShader + 4x CPU: body high 0.8 / potato 7.3 fps; DNA step screenshots en+fa | Helix shimmer/legend, transcription bubble, ribosome/tRNA animation, folding glow, central dogma E2E; 219 unit pass |
| 2026-12-24 | 55 | `docs/stage-reports/stage-55.md`, `docs/screenshots/stage-55/`, `docs/perf/stage-55.json` | SwiftShader + 4x CPU: high 0.7 / potato 4.9 fps; ambient particles 27 high vs 9 potato | v2 fog/glow backdrops, tier ambient life, sunlight play, luminous tree nodes; before/after audit; 220 unit pass |
| 2026-12-24 | 56 | `docs/stage-reports/stage-56.md`, `docs/screenshots/stage-56/`, `docs/perf/stage-56.json` | SwiftShader + 4x CPU: high 0.7 / potato 7 fps; physiology SVG/DOM visuals | Heart flow, neuron pulse, digestion journey, immune mini-scene, ambient life, reduced-motion E2E; 220 unit pass |
| 2026-12-24 | 57 | `docs/stage-reports/stage-57.md`, `docs/screenshots/stage-57/`, `docs/perf/stage-57.json` | SwiftShader + 4x CPU: high 0.8 / potato 7 fps; 18/18 atlas expert, 39 glossary terms | 13 atlas expert layers + 6 tissue glossary terms, bilingual/sourced; 221 unit pass |
| 2026-12-24 | 58 | `docs/stage-reports/stage-58.md`, `docs/screenshots/stage-58/`, `docs/perf/stage-58.json` | SwiftShader + 4x CPU: high 0.8 / potato 8.4 fps; 6 molecular facts, 4 new misconceptions, 319 quiz | Molecular facts with ranged estimates, new misconception cards auto-flow to quiz, hidden scale panels; 223 unit pass |
| 2026-12-24 | 59 | `docs/stage-reports/stage-59.md`, `docs/honesty-audit-v2.md`, `docs/screenshots/stage-59/`, `docs/perf/stage-59.json` | SwiftShader + 4x CPU: high 0.8 / potato 5.7 fps; 51 glossary, 319 quiz, 979 i18n keys | +12 area glossary terms, honesty audit table + guardrail tests; 226 unit pass |
| 2026-12-24 | 60 | `docs/stage-reports/stage-60.md`, `docs/screenshots/stage-60/`, `docs/perf/stage-60.json` | SwiftShader + 4x CPU: high 1.0 / potato 10.1 fps; DCL 146/203 ms | Beginner journey overlay home→body→heart→cell→DNA, timed E2E fa+en, disclosure/state audit; 226 unit pass |
| 2026-12-24 | 61 | `docs/stage-reports/stage-61.md`, `docs/a11y-v2.md`, `docs/screenshots/stage-61/`, `docs/perf/stage-61.json` | SwiftShader + 4x CPU: high 0.6 / potato 5.8 fps; contrast all ≥6.0, 996 i18n keys parity | 3D text alternative, keyboard journey E2E, extended axe routes, a11y/contrast report; 226 unit pass; beginner journey overlap fixed in 15a68f8/b3329c7 |
| 2026-12-24 | 62 | `docs/stage-reports/stage-62.md`, `docs/screenshots/stage-62/`, `docs/perf/stage-62.json` | SwiftShader + 4x CPU: high 0.8 / potato 7.4 fps; DCL 142/908 ms; entry 113.5 KB, lazy 477.3 KB | Idle+intent prefetch, battery-saver rule/hook, pause/dispose audit; 230 unit pass; CI run 51529101176 |
| 2026-12-24 | 63 | `docs/stage-reports/stage-63.md`, `docs/screenshots/stage-63/`, `docs/visual-baselines/manifest.json`, `docs/perf/stage-63.json` | SwiftShader + 4x CPU: high 0.8 / potato 7.4 fps; perf gate pass entry 113.5 KB, DCL 151/518 ms; visual diff 6/6 unchanged | CI perf gate + visual-qa artifact job, deliberately-broken budget test; 233 unit pass |
| 2026-12-24 | 64 | `docs/stage-reports/stage-64.md`, `docs/screenshots/stage-64/`, `docs/perf/stage-64.json` | SwiftShader + 4x CPU: high 0.9 / potato 6.8 fps; DCL 146/161 ms; zoom frame sequence en+fa | Scale-change transition, genetics ambient life, motion audit, reduced motion; 233 unit pass |
| 2026-12-24 | 65 | `docs/stage-reports/stage-65.md`, `docs/screenshots/stage-65/`, `docs/perf/stage-65.json` | SwiftShader + 4x CPU: high 0.7 / potato 7.4 fps; DCL 185/827 ms; 390/768/1440 matrix | Touch pinch zoom, mobile bottom sheets, gesture hints, viewport matrix screenshots; 233 unit pass |
| 2026-12-24 | 66 | `docs/stage-reports/stage-66.md`, `docs/screenshots/stage-66/`, `docs/perf/stage-66.json` | SwiftShader + 4x CPU: high 0.9 / potato 8.5 fps; DCL 149/192 ms | Bug bash + declutter: duplicate hint removed, system filter behind More, Persian numerals in blood lab; 233 unit pass |
| 2026-12-24 | 67 | `docs/stage-reports/stage-67.md`, `docs/release-notes-2.0.0.md`, `docs/screenshots/stage-67/`, `docs/screenshots/release-2.0/` | No runtime change; stage-66 weak profile carried: high 0.9 / potato 8.5 fps; entry 113.7 KB gzip | README/guides/FAQ/troubleshooting FA+EN v2 update, in-app help strings, draft 2.0.0 release notes, docs link integrity test; 235 unit pass (46 files) |
| 2026-12-24 | 68 | `docs/stage-reports/stage-68.md`, `docs/release-checksums-2.0.0.txt`, `docs/screenshots/stage-68/`, `docs/perf/stage-68.json` | SwiftShader + 4x CPU: high 0.8 / potato 7.0 fps; DCL 153/1509 ms; entry 113.7 KB gzip | Version 2.0.0 single-source; release workflow built web zip + 5 unsigned Tauri installers (linux/windows/macos) + SHA256SUMS artifact (run 51544489146); 9/9 checksums verified; 235 unit pass |
| 2026-12-24 | 69 | `docs/stage-reports/stage-69.md`, `docs/qa-2.0.0.md`, `docs/screenshots/stage-69/`, `docs/perf/stage-69.json`, `docs/release-checksums-2.0.0.txt` | SwiftShader + 4x CPU: high 0.8 / potato 8.1 fps; DCL 149/1595 ms; entry 113.7 KB gzip | Final QA matrix pass/fail/skip; GitHub Release v2.0.0 published (workflow 51547086566), 10 assets downloaded, 9/9 checksums OK; 235 unit + 85 Playwright pass; final PROGRESS + handoff |

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | Current snapshot | Specification |
| 2 | How to update this file | Change a stage status only together with its evidence links or paths |
| 3 | Stages 00–04: foundations | Stage 00 |
| 4 | Stages 05–09: the zoom deepens | Stage 05 |
| 5 | Stages 10–14: learning layer | Stage 10 |
| 6 | Stages 15–19: hardening and release | Stage 15 |
| 7 | Quality gates that never move | Home screen still shows at most three choices, verified by screenshot |
| 8 | Blockers and open decisions | 3D asset strategy |
| 9 | Decision log | Home has three choices — Explore, Missions, Library — to prevent clutter creep |
| 10 | Handover notes | Read AGENTS.md and docs 00–07 before touching code; they are the spec |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] Specification — Current snapshot
- [ ] Application code — Current snapshot
- [ ] 3D assets — Current snapshot
- [ ] Change a stage status only together with its evidence links or paths — How to update this file
- [ ] Record dates in ISO format and name who or what produced the evidence — How to update this file
- [ ] Keep failed attempts visible with one line on what was learned — How to update this file
- [ ] Stage 00 — Stages 00–04: foundations
- [ ] Stage 01 — Stages 00–04: foundations
- [ ] Stage 02 — Stages 00–04: foundations
- [ ] Stage 05 — Stages 05–09: the zoom deepens
- [ ] Stage 06 — Stages 05–09: the zoom deepens
- [ ] Stage 07 — Stages 05–09: the zoom deepens
- [ ] Stage 10 — Stages 10–14: learning layer
- [ ] Stage 11 — Stages 10–14: learning layer
- [ ] Stage 12 — Stages 10–14: learning layer
- [ ] Stage 15 — Stages 15–19: hardening and release
- [ ] Stage 16 — Stages 15–19: hardening and release
- [ ] Stage 17 — Stages 15–19: hardening and release
- [ ] Home screen still shows at most three choices, verified by screenshot — Quality gates that never move
- [ ] fa and en string completeness test passes; RTL layout screenshot attached — Quality gates that never move
- [ ] Weak-profile performance numbers recorded, not estimated — Quality gates that never move
- [ ] 3D asset strategy — Blockers and open decisions
- [ ] Minimum hardware target — Blockers and open decisions
- [ ] Science review — Blockers and open decisions
- [ ] Home has three choices — Explore, Missions, Library — to prevent clutter creep — Decision log
- [ ] Zoom is one continuous path, not separate modules per level — Decision log
- [ ] Honesty labels live in content data, enforced by schema tests — Decision log
- [ ] Read AGENTS.md and docs 00–07 before touching code; they are the spec — Handover notes
- [ ] Trust evidence in this file over summaries in chat or commit messages — Handover notes
- [ ] The creator is Amin — Telegram @mozrd, Rubika @angosht0 — for decisions above — Handover notes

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

## v2 combined huge update — stage index (40–69, authoritative)

Auto-started 2026-12-24 by owner order after stages 00–39 were verified
complete (pushed + CI green on HEAD + PROGRESS evidence; v1.0.0 released).
Contract: `docs/90-v2-huge-update-plan.md` + `docs/stages/stage-NN.md` +
`prompts/v2-master-prompt.md`. Graphics only (never gameplay), spacious
tidy animated UI, extreme runtime lightness, deeper biology hidden until
needed, design system, beginner clarity, fa/en, accessibility. A stage is
done only with pushed commit + CI green + evidence here.

- [x] Stage 40 — Truth Audit, Visual/Perf Baseline, Budgets & Screenshot Harness — `docs/stages/stage-40.md`
- [x] Stage 41 — Design System 2.0 — Tokens, Typography, Color, Elevation, Themes — `docs/stages/stage-41.md`
- [x] Stage 42 — Spacious Shell Redesign — Canvas-Dominant, Floating Panels, ≤3 Home Choices — `docs/stages/stage-42.md`
- [x] Stage 43 — Animated UI System — Micro-Interactions, Transitions, Reduced Motion — `docs/stages/stage-43.md`
- [x] Stage 44 — Graphics Engine Core — Tiers, Adaptive Quality, LOD, Instancing Budgets — `docs/stages/stage-44.md`
- [x] Stage 45 — PBR Materials & Texture Pipeline — `docs/stages/stage-45.md`
- [x] Stage 46 — Lighting — Volumetric, Fog, HDR Tone Mapping, Soft Shadows — `docs/stages/stage-46.md`
- [x] Stage 47 — Post-Processing — Depth of Field, Bloom, AA, Reflections/Refraction — `docs/stages/stage-47.md`
- [x] Stage 48 — Particles & Instanced Life — Cells, Molecules, Ambient Motion — `docs/stages/stage-48.md`
- [x] Stage 49 — Body Scale — Skin SSS, Anatomy Detail, Living Idle — `docs/stages/stage-49.md`
- [x] Stage 50 — Organ Scale — Heart, Brain, Lungs, Liver, Kidney Detail — `docs/stages/stage-50.md`
- [x] Stage 51 — Tissue Scale — Epithelium, Muscle, Nerve, Blood, Bone — `docs/stages/stage-51.md`
- [x] Stage 52 — Cell Scale — Membrane, Cytoplasm, Cytoskeleton — `docs/stages/stage-52.md`
- [x] Stage 53 — Organelle Scale — Mitochondria, Nucleus, ER, Golgi, Lysosome — `docs/stages/stage-53.md`
- [x] Stage 54 — DNA/RNA/Protein — Helix, Transcription, Translation Visuals — `docs/stages/stage-54.md`
- [x] Stage 55 — Microbes, Plants, Ecology, Evolution — Scene Graphics Refresh — `docs/stages/stage-55.md`
- [x] Stage 56 — Physiology Labs — Circulation, Neurons, Digestion, Immunity Visuals — `docs/stages/stage-56.md`
- [x] Stage 57 — Biology Depth I — Body/Organ/Tissue Hand-Authored Expansion — `docs/stages/stage-57.md`
- [x] Stage 58 — Biology Depth II — Cell/Organelle/DNA Hand-Authored Expansion — `docs/stages/stage-58.md`
- [x] Stage 59 — Biology Depth III — Genetics/Physiology/Micro/Ecology + Honesty Audit — `docs/stages/stage-59.md`
- [x] Stage 60 — Beginner Clarity — Guided First Success, Progressive Disclosure, Plain Language — `docs/stages/stage-60.md`
- [x] Stage 61 — i18n RTL/LTR Full Audit + Accessibility Hardening — `docs/stages/stage-61.md`
- [x] Stage 62 — Runtime Lightness — Startup, Memory, CPU/GPU/Battery, Streaming — `docs/stages/stage-62.md`
- [x] Stage 63 — Perf Gates + Visual QA in CI — Budgets Enforced, Screenshot Regression — `docs/stages/stage-63.md`
- [x] Stage 64 — Animation Everywhere — Scene Journeys, Living Idle, Loading States — `docs/stages/stage-64.md`
- [x] Stage 65 — Responsive & Input — Touch/Mouse/Keyboard, Weak-Device Matrix — `docs/stages/stage-65.md`
- [x] Stage 66 — Bug Bash & Declutter — Remove Clutter, Duplicates, Jargon; Polish — `docs/stages/stage-66.md`
- [x] Stage 67 — Docs & Guides FA/EN, Release-Notes Preparation — `docs/stages/stage-67.md`
- [x] Stage 68 — Release 2.0 Packaging — GitHub Actions Heavy Builds, Checksums — `docs/stages/stage-68.md`
- [x] Stage 69 — Final QA & Release 2.0 — Publish, PROGRESS Evidence, Handoff — `docs/stages/stage-69.md`


## v2 final handoff (stages 40–69)

- **Published release:** https://github.com/khiyarusa/Biovia/releases/tag/v2.0.0 — tag `v2.0.0` on commit `0121bc3`, publish workflow run 51547086566 success. 10 assets (web zip, NSIS exe, MSI, DMG arm64, AppImage, deb, 3 `UNSIGNED-*.txt`, `SHA256SUMS`), downloaded and verified 9/9; checksum copy at `docs/release-checksums-2.0.0.txt`.
- **Final QA:** `docs/qa-2.0.0.md` — unit 235/235 passed (46 files), Playwright 85/85 passed (24 files, CI run 51545962040), perf/bundle/tauri gates pass, release workflow all jobs success. Weak profile (Chromium headless SwiftShader + 4x CPU): high 0.8 fps / potato 8.1 fps, DCL 149/1595 ms, entry 113.7 KB gzip.
- **Stages 40–69 evidence:** stage reports in `docs/stage-reports/stage-40.md` … `stage-69.md`, screenshots in `docs/screenshots/stage-40/` … `stage-69/` plus `docs/screenshots/release-2.0/`, perf recordings `docs/perf/stage-40.json` … `stage-69.json`, visual manifest `docs/visual-baselines/manifest.json`, audits `docs/honesty-audit-v2.md`, `docs/a11y-v2.md`, `docs/budgets-v2.md`, `docs/v2-audit-v1.md`.
- **Known limits / owner-only items:** real-GPU / physical-device FPS not measured (software WebGL lower bound only); human screen-reader pass (NVDA/VoiceOver) not performed; clean-VM install/upgrade on physical OSes not performed; desktop bundles unsigned unless owner supplies signing certificates; independent human biology review still open; 3D visuals are procedural `[Illustrative]` geometry, SVG/DOM labs are animated illustrations, and cross-scale zoom is a cinematic section transition, not a continuous 3D morph; visual QA is manifest-based human review, not pixel-threshold diff.
- **How to release a future version:** bump version single-source (package.json/package-lock/Cargo.toml/tauri.conf.json via `npm version X --no-git-tag-version` + edits), update the release notes (`docs/release-notes-<version>.md`), push tag `vX` — `.github/workflows/release.yml` builds web + Tauri bundles on Actions, generates checksums and publishes the release. Never fake signing; label unsigned artifacts honestly.
- **Creator corner intact:** Biovia by Amin — Telegram @mozrd, Rubika @angosht0.
