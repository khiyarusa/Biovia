---
name: cell-rendering
description: Cell scenes: organelles, membrane, instanced particles, transport/osmosis visualization.
---

# cell-rendering

Cell scenes: organelles, membrane, instanced particles, transport/osmosis visualization.

## When to use

- Cell, microbiology, plant cell work.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Presence matrix per cell type is data-validated (chloroplast: plant only).
- Particles instanced, count by tier; sim fixed-step seeded.
- Stylized scale labeled 'not to scale' where sizes are exaggerated.
- Organelle colors + shapes + labels: never color-only identity.

## Patterns

- Membrane: fresnel shader sphere, cutaway via clipping plane.
- Ribosomes/proteins: InstancedMesh with per-instance color jitter.
- Transport: crossing probability from gradient+permeability; ATP gates active.
- Osmosis: volume eased toward equilibrium, clamped, explained.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Particle sim in React state (use refs + typed arrays).
- Equilibrium never reached due to dt dependence: fixed step.
- Compare mode camera desync on mobile: sync optional.

## Verification

- [ ] Presence matrix tests green
- [ ] Transport equilibrium unit test
- [ ] Tier particle counts honored
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- OpenStax Biology 2e cell chapter
- stage-04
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
