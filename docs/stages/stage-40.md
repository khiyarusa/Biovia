# Stage 40 — Truth Audit, Visual/Perf Baseline, Budgets & Screenshot Harness

> Biovia v2 combined huge update (docs/90-v2-huge-update-plan.md): GTA
> VI-level **graphics only** (never gameplay) + spacious tidy animated UI +
> extreme runtime lightness + deeper biology hidden until needed + design
> system + beginner clarity + fa/en + accessibility. This stage file is
> the contract: build exactly this, prove it with the evidence listed,
> then move to stage 41.

## Read first

- `AGENTS.md`, `docs/90-v2-huge-update-plan.md`, `PROGRESS.md`, previous
  stage report. Verify actual repo/CI state; never trust a claim of done.
- Anti-overthinking: short reasoning, small steps, act now. Stuck >20 min
  on one bug: note it in PROGRESS.md, take a fallback/next task, return.
- Never wait for approval inside this plan. Heavy builds on GitHub Actions.

## Scope — in

- Audit v1 honestly: what is real, shallow, stub-like, or inflated; list every gap with file paths in the stage report — fix nothing cosmetic before measuring.
- Capture baseline screenshots (home + every scale body/organ/tissue/cell/organelle/DNA + each lab, fa + en, weak + high tier) into docs/screenshots/stage-40/.
- Measure baseline: startup time, per-scene fps/frame-time, draw calls, triangles, texture memory, JS heap, bundle sizes; record weak-profile numbers.
- Write explicit per-tier budgets (potato/low/medium/high/ultra): frame time, draw calls, triangles, texture MB, heap, startup — these become CI gates in stage 63.
- Build/extend the screenshot + perf harness so every later stage can produce comparable evidence in CI (GitHub Actions), not only locally.

## Scope — out

- Later stages' work; drive-by refactors unrelated to this stage.
- Any gameplay mechanic. Any inflated count or stub presented as done.

## Acceptance

- Baseline report exists with real measured numbers (no estimates presented as measurements).
- Budget table committed and referenced from the v2 plan; harness runs in CI and uploads artifacts.

## Quality gates (all mandatory)

- CI green on HEAD (fix red CI first, before any new work); lint, format,
  typecheck, validate, unit tests, build, bundle check, E2E as applicable.
- Screenshots in `docs/screenshots/stage-40/`: home + affected scales,
  fa + en, weak + high tier. Perf numbers on the named weak profile.
- fa/en parity + RTL/LTR correct; keyboard + screen-reader labels;
  reduced-motion respected; loading/empty/error/offline states designed.
- No gameplay additions. No inflated counts. No stubs marked done.
  Honesty labels on every science claim added, with sources.
- Stage report `docs/stage-reports/stage-40.md` using the AGENTS.md
  evidence template (tests with counts, perf, science added, not tested,
  blockers). Update PROGRESS.md in the same change as the evidence.
- Commit: `Stage 40: <what + evidence>`; push to `main`; verify CI green.
  A stage is done only with pushed commit + CI green + PROGRESS evidence.
