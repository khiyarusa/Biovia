---
name: genetics
description: Inheritance logic: Punnett, dominance modes, pedigrees, probability copy.
---

# genetics

Inheritance logic: Punnett, dominance modes, pedigrees, probability copy.

## When to use

- Genetics lab, breeding, pedigree, evolution allele freq.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Exact enumeration for Punnett; sampling seeded + reproducible.
- Dominance modes: complete, codominance, multiple alleles, sex-linked.
- Simplified traits (eye color) labeled simplified in UI.
- Probability copy busts gambler's fallacy; no medical risk advice.

## Patterns

- Cross engine returns genotype/phenotype ratios as fractions + %.
- Pedigree inference by constraint propagation; impossible flagged.
- Breeding histogram vs expected with 'surprising?' chi-square-lite.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Ratio rounding hiding rare outcomes: show counts too.
- Sex-linked carrier logic errors: dedicated tests.
- Pedigree layout overlap: simple layered layout + drag.

## Verification

- [ ] Mono/di/blood/sex-linked tests
- [ ] Impossible pedigree test
- [ ] Seeded breeding reproducible
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- OpenStax Biology genetics
- stage-06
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
