# Stage 63 — Perf Gates + Visual QA in CI — Budgets Enforced, Screenshot Regression

> Biovia v2 combined huge update (docs/90-v2-huge-update-plan.md): GTA
> VI-level **graphics only** (never gameplay) + spacious tidy animated UI +
> extreme runtime lightness + deeper biology hidden until needed + design
> system + beginner clarity + fa/en + accessibility. This stage file is
> the contract: build exactly this, prove it with the evidence listed,
> then move to stage 64.

## Read first

- `AGENTS.md`, `docs/90-v2-huge-update-plan.md`, `PROGRESS.md`, previous
  stage report. Verify actual repo/CI state; never trust a claim of done.
- Anti-overthinking: short reasoning, small steps, act now. Stuck >20 min
  on one bug: note it in PROGRESS.md, take a fallback/next task, return.
- Never wait for approval inside this plan. Heavy builds on GitHub Actions.

## Scope — in

- CI perf gates: bundle, startup, frame-time proxy scenes, draw calls/triangles/texture memory per tier — red CI blocks stage completion.
- Visual QA in CI: screenshot matrix (scales × fa/en × tiers × themes) as artifacts; regression diff with human-reviewable output, no flaky false reds left unaddressed.
- Heavy matrices run on GitHub Actions; local box stays light.

## Scope — out

- Later stages' work; drive-by refactors unrelated to this stage.
- Any gameplay mechanic. Any inflated count or stub presented as done.

## Acceptance

- CI run links/IDs in report showing gates green; a deliberately-broken budget proven to fail (then reverted) or equivalent test.

## Quality gates (all mandatory)

- CI green on HEAD (fix red CI first, before any new work); lint, format,
  typecheck, validate, unit tests, build, bundle check, E2E as applicable.
- Screenshots in `docs/screenshots/stage-63/`: home + affected scales,
  fa + en, weak + high tier. Perf numbers on the named weak profile.
- fa/en parity + RTL/LTR correct; keyboard + screen-reader labels;
  reduced-motion respected; loading/empty/error/offline states designed.
- No gameplay additions. No inflated counts. No stubs marked done.
  Honesty labels on every science claim added, with sources.
- Stage report `docs/stage-reports/stage-63.md` using the AGENTS.md
  evidence template (tests with counts, perf, science added, not tested,
  blockers). Update PROGRESS.md in the same change as the evidence.
- Commit: `Stage 63: <what + evidence>`; push to `main`; verify CI green.
  A stage is done only with pushed commit + CI green + PROGRESS evidence.
