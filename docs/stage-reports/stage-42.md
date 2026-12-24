# Stage 42 — Spacious Shell Redesign

## Stage evidence

| Field | Content |
|---|---|
| Stage | 42 — Canvas-dominant shell, floating panels, ≤3 home choices, guided entry |
| What changed | `ExplorePage` now uses `.explore-page` + horizontal `.section-rail`; `Explore3D` canvas fills `.hero-canvas` (no 70vh inline cap), atlas controls are a collapsible floating glass panel with a Parts toggle; shell uses `100vh` flex layout so the body canvas dominates; Home gets animated aurora/orb hero background; mobile rules keep controls compact. Added `tests/e2e/layout.spec.ts` measuring canvas ≥75% viewport at 1280×900 and 390×844, beginner home→cell path, and panel dismiss/reopen. |
| Screenshots | `docs/screenshots/stage-42/` — 7 PNGs: home en/fa, body high en + potato fa, home mobile fa, body mobile en, body desktop light |
| Tests | Unit 35 files / 191 passed; `npx playwright test tests/e2e/layout.spec.ts`: 3 passed, 0 failed, 0 skipped; lint, typecheck, build pass locally; full E2E in CI |
| Performance | SwiftShader + 4x CPU (weak profile): high 1.7 fps / potato 2.9 fps, DCL 401/483 ms; entry 111.4 KB gzip, CSS 4.3 KB gzip (`docs/perf/stage-42.json`) |
| Science added | None |
| Not tested | Real GPU; manual screen-reader walkthrough |
| Blockers | None |

## Acceptance

- Canvas dominance is measured in the E2E test on desktop and mobile viewports.
- Beginner home → cell scripted path passes; home still has exactly three choices
  (`home-choices` regression test + E2E).
- Panels are dismissible and never stacked three deep.
