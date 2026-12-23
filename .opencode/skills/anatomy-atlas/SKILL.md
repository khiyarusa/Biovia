---
name: anatomy-atlas
description: Human anatomy content + layered body rendering: systems, parts data, tours, clipping/explode/X-ray.
---

# anatomy-atlas

Human anatomy content + layered body rendering: systems, parts data, tours, clipping/explode/X-ray.

## When to use

- Anatomy stage or any body-part content/UI.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Curated major parts, hand-authored; never claim 206/600 completeness.
- Part record: id, fa/en names+desc+fact, system, layer, related[], meshName.
- Educational only: disclaimer visible; no diagnosis language.
- Model licensing: CC0/CC-BY with attribution, or procedural; record in repo.

## Patterns

- Layers cross-fade via material opacity + depth handling; isolate = fade others to 8%.
- Explode offsets precomputed per part; clip plane for slice view.
- Search FA/EN fuzzy with Arabic-char normalization (ی/ي ک/ك).
- Tours: steps reference part ids, camera focus + copy, exit anytime.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Mesh name drift vs data: validator fails build if mismatch.
- Transparent layer sorting making organs invisible: renderOrder plan.
- Copy errors: source-check facts, simplify+label when unsure.

## Verification

- [ ] Validator: meshes+locales complete
- [ ] Search قلب/heart both work
- [ ] Tours complete E2E
- [ ] Disclaimer present FA/EN
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- OpenStax Anatomy & Physiology (CC-BY)
- docs stage-03
- Relevant stage file in `docs/stages/` (its §13 budgets and §14 screenshots bind).

## Workflow

1. Read the stage file section that invokes this skill; note its budgets.
2. Check existing code/data first — extend patterns, do not duplicate them.
3. Implement the smallest complete slice; test it before expanding.
4. Run unit + relevant E2E/visual tests locally; fix, do not skip.
5. Capture/inspect screenshots (FA + EN, light + dark where relevant).
6. Record evidence in PROGRESS.md: commit, CI link, measured numbers.
7. If blocked >20 minutes on one bug, note it and move to the next task.
8. Never claim done on your own word: pushed commit + green CI + evidence.
