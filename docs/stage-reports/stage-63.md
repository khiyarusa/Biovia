# Stage 63 — Perf Gates + Visual QA in CI

## Stage evidence

| Field | Content |
|---|---|
| Stage | 63 — CI perf budget gate, visual QA matrix job, deliberately-broken budget test |
| What changed | New `src/features/quality/perfGate.ts`: `parseDiagnostics` + `checkPerfRecord` enforcing entry bundle ≤145 KB, per-tier startup (DCL), JS heap, draw calls and triangles from `docs/budgets-v2.md`/`V2_TIER_BUDGETS`. New `scripts/check-perf.ts` + `npm run check:perf` wired into CI `quality` job (reads `docs/perf/stage-62.json`). New `scripts/visual-qa.mjs` + `npm run visual:qa`: computes PNG manifest, writes human-reviewable `visual-diff-report.md` (changed images are review warnings, missing baseline shots fail), baseline in `docs/visual-baselines/manifest.json`. New CI job `visual-qa` runs `STAGE=63 npm run evidence:v2` then `npm run visual:qa` and uploads `docs/screenshots/stage-63/` + `docs/perf/stage-63.json` as artifacts. New `tests/unit/perfGate.test.ts` includes a deliberately broken budget sample proving the gate fails (entry, DCL, heap, draws, triangles). |
| Screenshots | `docs/screenshots/stage-63/` — home en dark / fa light, body high en / potato fa, cell en, dna fa + `visual-diff-report.md` (6 unchanged vs baseline) |
| Tests | Full unit suite 45 files / 233 passed (new perfGate 3); lint, typecheck, format, validate, build, `check:bundle`, `check:perf` pass; E2E + new visual-qa job in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.8 fps (57,572 tris / 104 draws), potato 7.4 fps (14,540 tris / 26 draws). Stage-62 gate record: entry 113.5 KB ≤145, DCL 142/908 ms ≤1500/2500, heap 13.6/12.1 MB ≤200/96, draws 104/26 ≤180/70, tris 57,572/14,540 ≤300,000/70,000 |
| Science added | None |
| Not tested | Pixel-level visual regression thresholds (diff is manifest-based human review, not pixel difference — chosen to avoid flaky false reds); real-GPU perf gate (weak software profile used) |
| Blockers | None |

## Perf gate output (local run, same code CI runs)

```
Perf gate passed for docs/perf/stage-62.json
 ✓ entryJsKb 113.5 <= 145
 ✓ high: 57572 tris/104 draws within 300000/180, dcl 142<=1500 ms, heap 13.6<=200 MB
 ✓ potato: 14540 tris/26 draws within 70000/70, dcl 908<=2500 ms, heap 12.1<=96 MB
```

Deliberately broken test (`tests/unit/perfGate.test.ts`): a record with
entryJsKb 999, DCL 99999, heap 999, triangles budget+1 and draws budget+1
must return `ok=false` with all five violations — proving the gate can fail.

## CI evidence

- Stage-62 CI run: `51529101176` (quality includes `check:perf`; e2e green).
- Stage-63 CI run: see the push commit `Stage 63` — `quality` (check:perf),
  `e2e`, `v2-evidence` and the new `visual-qa` artifact job must all be green
  for this stage to be done.
- Heavy screenshot matrix and perf capture run on GitHub Actions; local box
  only runs unit tests + the deterministic perf gate.
