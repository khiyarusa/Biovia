---
name: react-typescript-ui
description: React+TS UI engineering: strict types, stores, components, floating panels, beginner-proof flows.
---

# react-typescript-ui

React+TS UI engineering: strict types, stores, components, floating panels, beginner-proof flows.

## When to use

- Any UI work in Biovia.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Strict TS, no any; props typed; discriminated unions for state.
- Thin components: logic in hooks/stores/sim, not JSX.
- Home max 3 primary choices; advanced behind 'More'.
- Every surface: loading/empty/error/offline states.

## Patterns

- Zustand stores versioned+persisted with migrations.
- Floating inspector: collapsible, bottom-sheet on mobile.
- Forms: controlled, validated, error text FA/EN, focus first error.
- Lists virtualized when >100 rows; keys stable IDs.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- useEffect for derived state; prop drilling >3 levels (use store/context).
- Hard-coded strings (i18n parity test catches).
- Index-as-key in reorderable lists.

## Verification

- [ ] Typecheck+lint clean
- [ ] States screenshot-tested
- [ ] Keyboard journey works
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- React docs
- stage-01 design system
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
