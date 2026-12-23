---
name: visual-regression
description: Screenshot + visual-regression testing: baselines, diffs, FA/EN, themes, tiers.
---

# visual-regression

Screenshot + visual-regression testing: baselines, diffs, FA/EN, themes, tiers.

## When to use

- Adding/updating screenshots or visual tests.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Screenshots are evidence: generated AND visually inspected.
- Baseline changes only with reviewed diffs; never blind --update.
- Cover FA/EN, light/dark, desktop/mobile, quality tiers where relevant.
- Deterministic: seeded sims, frozen animations, fixed viewport/fonts.

## Patterns

- Playwright visual comparisons, tuned thresholds per surface.
- Disable animations / set reduced-motion in visual runs.
- Mask dynamic regions (FPS counter, dates) explicitly.
- Store stage screenshots in docs/screenshots/stage-NN/.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Flaky diffs from particles/timers: seed + freeze.
- Huge baseline churn from one token change: review grouped.
- Screenshot of wrong locale/theme claimed as coverage.

## Verification

- [ ] Diffs reviewed
- [ ] Determinism: two runs identical
- [ ] Stage screenshot list complete
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- Playwright visual comparisons docs
- stage files §14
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
