---
name: accessibility
description: Accessibility: keyboard, screen readers, contrast, motion, colorblind-safe design.
---

# accessibility

Accessibility: keyboard, screen readers, contrast, motion, colorblind-safe design.

## When to use

- Every feature; mandatory in stage 18 audit.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- WCAG AA contrast; focus always visible; targets >=44px.
- 3D/canvas always has text/list mirror; selection announced (live region).
- Color never sole encoding: shape/letter/icon/pattern second cue.
- Reduce-motion, high-contrast, larger-text options honored everywhere.

## Patterns

- Semantic HTML first; ARIA only where native insufficient.
- Focus management on dialog open/close, route change to heading.
- Sim results summarized in text, not only chart/canvas.
- Keyboard alternative for drag, hover, and 3D selection.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Div-buttons, missing labels, focus traps, autoplay motion/sound.
- Axe-clean but keyboard-broken: manual journey required.

## Verification

- [ ] Axe 0 critical all routes
- [ ] Keyboard-only main flows
- [ ] SR spot-check recorded
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- WCAG 2.2 AA
- stage-18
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
