---
name: ecology-sim
description: Ecosystem/population simulation: logistic, predator-prey, food webs, climate, evolution selection.
---

# ecology-sim

Ecosystem/population simulation: logistic, predator-prey, food webs, climate, evolution selection.

## When to use

- Ecology, evolution, microbiology growth, plants.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- RK4 fixed-step ODEs; populations clamped >=0; extinction threshold.
- Energy accounting: 10% rule visible in pyramid, sums checked.
- Presets validated stable-ish baseline; chaos introduced by user/events.
- Toy model labeled; no real-ecosystem prediction claims.

## Patterns

- Species data: trophic, growth, consumption, efficiency bounded.
- Shannon diversity + health score explained in plain language.
- Selection sim: allele freq bounded, drift stronger in small pops.
- Charts: log scale option when populations span orders.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Numerical blowup/NaN charts: clamp, adapt dt, guard.
- All-extinct dead end: end state + summary + restart.
- Event spam: rate-limit log, plain-language entries.

## Verification

- [ ] Equilibrium/oscillation tests
- [ ] Energy sums test
- [ ] 100-year fast-forward budget
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- OpenStax Biology ecology
- stages 10-11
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
