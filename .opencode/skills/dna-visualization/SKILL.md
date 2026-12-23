---
name: dna-visualization
description: DNA/RNA/protein visualization: helix, transcription, translation, mutation diff.
---

# dna-visualization

DNA/RNA/protein visualization: helix, transcription, translation, mutation diff.

## When to use

- DNA stage, genetics visuals.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Codon table is single source of truth, fully unit-tested (64 codons).
- Bases encoded by letter+shape+color (A/T/C/G always labeled).
- Sequence strip and 3D highlight stay in sync both directions.
- Mutation classification exact: silent/missense/nonsense/frameshift.

## Patterns

- Helix: instanced base pairs, backbone tube/line, windowed for long seq.
- Ribosome steps codon-by-codon; tRNA anticodon shown; chain grows.
- Paste handling: validate chars, report bad positions, cap length.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- T/U confusion in transcription: explicit test.
- Frameshift diff rendering unreadable: highlight from first changed AA.
- Long sequence perf: virtualize strip, window 3D.

## Verification

- [ ] 64-codon tests
- [ ] Mutation class tests
- [ ] Invalid paste handled kindly
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- OpenStax Biology molecular genetics
- stage-05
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
