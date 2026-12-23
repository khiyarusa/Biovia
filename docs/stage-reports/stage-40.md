# Stage 40 — Truth Audit, Visual/Perf Baseline, Budgets & Screenshot Harness

## Stage evidence

| Field | Content |
|---|---|
| Stage | 40 — Truth audit, visual/perf baseline, budgets & screenshot harness |
| What changed | Added `docs/v2-audit-v1.md` (honest v1 gap audit), `docs/budgets-v2.md` (per-tier budgets), `V2_TIER_BUDGETS` in `src/features/quality/budgets.ts` + unit test, generic v2 evidence harness `scripts/v2-capture.ts` (`npm run evidence:v2`), CI job `v2-evidence` uploading screenshots + perf JSON. Scene stats now count all passes via `renderer.info.autoReset = false`. |
| Screenshots | `docs/screenshots/stage-40/` — 16 PNGs: home en dark / fa light, body high en / potato fa, cell en/fa, dna en/fa, genetics, physiology, ecology, evolution, micro, plants, missions, library |
| Tests | `npm run test`: 34 files, 188 passed, 0 failed, 0 skipped; `npm run lint`, `format:check`, `typecheck`, `validate`, `build`, `check:bundle` all pass locally; E2E job run in CI on push |
| Performance | Weak profile: Chromium headless SwiftShader software WebGL + 4x CPU throttle (container lower bound, NOT real GPU). `docs/perf/stage-40.json`: high 1.8 fps (21,379 tris / 40 draws), potato 3.3 fps (38,684 tris / 26 draws); DCL 129/152 ms; heap 9.5/10.1 MB; entry JS 111.3 KB gzip, lazy 454.7 KB gzip, CSS 3.0 KB gzip |
| Science added | None (audit only). Existing honesty labels untouched; visual limits labelled `[Illustrative]`/`[Simplification]`. |
| Not tested | Real GPU hardware performance (only software WebGL available in container); desktop Tauri installers remain unbuilt/unsigned (v1 blocker); E2E full suite deferred to CI job |
| Blockers | None new |

## Baseline findings

- The body scene is procedural primitives with flat materials; most labs are DOM/SVG.
- The old screenshot script was an if-chain; replaced for v2 by `scripts/v2-capture.ts`
  which captures fa/en + high/potato sets and writes `docs/perf/stage-NN.json`.
- High-tier stats previously reported post-pass values (1 triangle/1 draw); fixed to
  reset and accumulate renderer info across passes.

## Evidence paths

- `docs/v2-audit-v1.md`
- `docs/budgets-v2.md`
- `docs/perf/stage-40.json`
- `docs/screenshots/stage-40/`
