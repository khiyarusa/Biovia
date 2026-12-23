---
name: i18n-rtl-fa-en
description: Persian RTL + English i18n: strings, bidi, numerals, fonts, layout mirroring.
---

# i18n-rtl-fa-en

Persian RTL + English i18n: strings, bidi, numerals, fonts, layout mirroring.

## When to use

- Any user-visible text or layout.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- FA and EN are both first-class; key parity enforced by types+tests.
- Logical CSS properties only (margin-inline-start), no left/right.
- Bidi-isolate Latin terms/numbers inside FA sentences (<bdi>).
- FA copy written/reviewed, not raw machine translation.

## Patterns

- Vazirmatn (FA) + Inter (EN) subsets, font-display swap, no CLS.
- Numerals: locale formatting, Persian digits option in settings.
- Arrows/sliders/progress/charts mirror in RTL; media/3D do not.
- Search normalization: ی/ي, ک/ك, ة/ه, ZWNJ handling.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- String concatenation for sentences (use interpolation templates).
- Truncating FA labels; test longest strings at 320px.
- Date/number hard-coding.

## Verification

- [ ] Parity test green
- [ ] RTL screenshots inspected
- [ ] 320px FA layout holds
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- Unicode bidi basics
- stage-01/17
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
