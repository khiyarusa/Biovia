---
name: performance-budgets
description: Performance budgets + adaptive quality governor for weak systems.
---

# performance-budgets

Performance budgets + adaptive quality governor for weak systems.

## When to use

- Perf work, quality tiers, bundle/asset budgets.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Budgets are numbers in docs/perf-budgets.md, enforced in CI where possible.
- Governor: EMA frame time, step down fast, up slow, hysteresis anti-oscillation.
- Potato tier is a real supported target, not an afterthought.
- Measure on weak profile; record device/profile with numbers.

## Patterns

- Tier table: pixelRatio, particles, post, shadows, LOD bias per tier.
- Route code-splitting; engine lazy; dependency >100KB gzip needs ADR.
- Asset budgets: models draco, textures atlas+resize, fonts subset.
- Memory: disposal registry + 20-navigation heap check.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Optimizing without measuring; micro-opts while bundle balloons.
- Governor oscillation visible as flicker: min 5s between up-steps.
- Blocking main thread with sim: fixed-step budget <2ms, chunk work.

## Verification

- [ ] Budgets recorded in PROGRESS
- [ ] CI bundle gate green
- [ ] Potato >=30fps main modes
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- web.dev performance
- stage-02/18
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
