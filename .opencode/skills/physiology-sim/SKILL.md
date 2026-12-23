---
name: physiology-sim
description: Body-system toy simulations: heart/ECG, neuron, homeostasis feedback; bounded, labeled, honest.
---

# physiology-sim

Body-system toy simulations: heart/ECG, neuron, homeostasis feedback; bounded, labeled, honest.

## When to use

- Heart, brain, digestion/breathing/immune/endocrine stages.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Toy models labeled in UI; ranges cited in data comments.
- Feedback loops damped and convergent; parameters bounded; no NaN to UI.
- Sim pure + fixed-step + seeded; React only renders state.
- No diagnostic/medical-advice language anywhere.

## Patterns

- ECG parametric P-QRS-T phase-locked to beat; period=60/HR tested.
- Neuron all-or-none + refractory; myelin faster than unmyelinated.
- Glucose-insulin etc: negative feedback, equilibrium tested.
- Flow particle speed proportional to sim flow, visually capped.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Unstable ODE blowup: clamp + RK4/fixed dt + tests at extremes.
- Sound on by default (never; opt-in, volume capped).
- Health misinformation: copy review checklist.

## Verification

- [ ] Bounds/extreme tests
- [ ] Convergence tests
- [ ] Disclaimer + toy labels FA/EN
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- OpenStax A&P
- stages 07-09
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
