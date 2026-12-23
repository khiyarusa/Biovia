# Stage 68 — Release 2.0 Packaging — GitHub Actions Heavy Builds, Checksums

> Biovia v2 combined huge update (docs/90-v2-huge-update-plan.md): GTA
> VI-level **graphics only** (never gameplay) + spacious tidy animated UI +
> extreme runtime lightness + deeper biology hidden until needed + design
> system + beginner clarity + fa/en + accessibility. This stage file is
> the contract: build exactly this, prove it with the evidence listed,
> then move to stage 69.

## Read first

- `AGENTS.md`, `docs/90-v2-huge-update-plan.md`, `PROGRESS.md`, previous
  stage report. Verify actual repo/CI state; never trust a claim of done.
- Anti-overthinking: short reasoning, small steps, act now. Stuck >20 min
  on one bug: note it in PROGRESS.md, take a fallback/next task, return.
- Never wait for approval inside this plan. Heavy builds on GitHub Actions.

## Scope — in

- Version 2.0.0 single-source; web bundle + desktop packaging via GitHub Actions heavy builds; artifacts + SHA256SUMS; unsigned honestly labelled if no certs (never fake signing).
- Install/upgrade/offline tests as far as the environment honestly allows; gaps labelled, not hidden.
- Download size may grow (allowed); runtime lightness budgets from stage 62/63 still enforced.

## Scope — out

- Later stages' work; drive-by refactors unrelated to this stage.
- Any gameplay mechanic. Any inflated count or stub presented as done.

## Acceptance

- CI artifacts + checksums in repo; packaging evidence in report.

## Quality gates (all mandatory)

- CI green on HEAD (fix red CI first, before any new work); lint, format,
  typecheck, validate, unit tests, build, bundle check, E2E as applicable.
- Screenshots in `docs/screenshots/stage-68/`: home + affected scales,
  fa + en, weak + high tier. Perf numbers on the named weak profile.
- fa/en parity + RTL/LTR correct; keyboard + screen-reader labels;
  reduced-motion respected; loading/empty/error/offline states designed.
- No gameplay additions. No inflated counts. No stubs marked done.
  Honesty labels on every science claim added, with sources.
- Stage report `docs/stage-reports/stage-68.md` using the AGENTS.md
  evidence template (tests with counts, perf, science added, not tested,
  blockers). Update PROGRESS.md in the same change as the evidence.
- Commit: `Stage 68: <what + evidence>`; push to `main`; verify CI green.
  A stage is done only with pushed commit + CI green + PROGRESS evidence.
