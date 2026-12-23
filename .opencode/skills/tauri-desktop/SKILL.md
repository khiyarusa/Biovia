---
name: tauri-desktop
description: Tauri 2 desktop packaging: bundles, capabilities, icons, installers, release workflow.
---

# tauri-desktop

Tauri 2 desktop packaging: bundles, capabilities, icons, installers, release workflow.

## When to use

- Desktop shell, packaging, release stage.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Least-privilege capabilities; no shell/fs access without need+ADR.
- Version single-source from package.json into Tauri + UI.
- Unsigned builds labeled honestly with OS warning guidance.
- Heavy builds on GitHub Actions matrix, not local weak machines.

## Patterns

- Bundle targets: NSIS/MSI, DMG, AppImage+deb; checksums published.
- Asset protocol scoped; CSP strict; no remote code.
- Upgrade preserves local progress (test with old profile).
- Clean-VM install matrix evidence before tagging release.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Secrets in CI logs; over-broad token permissions.
- Icon/metadata drift between OSes.
- Auto-update without signing decision (document, don't ship).

## Verification

- [ ] All OS artifacts green or waived in notes
- [ ] Checksums present
- [ ] Install/upgrade/uninstall tested
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- tauri.app v2 docs
- stage-39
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
