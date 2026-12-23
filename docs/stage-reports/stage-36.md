# Stage 36 — Performance, Accessibility & Polish for Weak Systems (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 36 — Performance, Accessibility & Polish (Part A) |
| What changed | Added explicit per-mode performance budgets (`src/features/quality/budgets.ts`) for home, Explore 3D and labs (initial JS, lazy chunks, triangles, draw calls, target FPS) with tier-scaled limits and a synthetic frame-time proxy verified through the adaptive governor; CI bundle check now also enforces the 3D chunk ≤180 KB gzip, CSS ≤25 KB gzip and offline shell version. Weak iGPU tuning: 4-core devices now start at medium tier. Explore 3D exposes `SceneEngine.getStats()` (triangles, draw calls, sampled FPS, tier) and a Performance diagnostics panel; Playwright perf spec checks measured scene stats stay within budget. A11y: stronger visible focus outline on all interactive elements incl. `<summary>`, axe check extended to zero critical violations across 10 main routes, keyboard-only E2E path from home (Tab/Enter) to Library Settings, token contrast test (≥4.5:1). FA/EN copy. |
| Screenshots | `docs/screenshots/stage-36/a11y-settings.png`, `keyboard-focus.png`, `perf-diagnostics.png` (`high-contrast.png` is produced in Stage 37 once the high-contrast/large-text/colorblind options land there). |
| Tests | `npm run test`: 33 files, 184 passed, 0 failed, 0 skipped. Playwright: perf spec 1 passed, a11y routes + keyboard 2 passed. Lint, format, typecheck, validate (950 i18n keys parity), build, bundle (initial JS 110.8 KB gzip; Explore3D 136.5 KB gzip), check:bundle offline shell pass. |
| Performance | Enforced in CI: home entry JS ≤120 KB gzip (110.8 actual), Explore3D chunk ≤180 KB gzip (136.5 actual), CSS ≤25 KB gzip (2.8 actual), scene diagnostics measured in Playwright under 200k triangles / 400 draws budget on medium tier; frame-time governor downgrades at >1.25× budget and upgrades only after 30 good windows (unit-tested). Real SwiftShader FPS is software-only and reported as a container lower bound in earlier stage reports. |
| Science added | No new claims. |
| Not tested | Real weak iGPU hardware FPS (container has SwiftShader only); Lighthouse-style mobile network emulation; screen-reader spoken pass; visual contrast snapshot diffs beyond token math. |
| Blockers | Science reviewer open; real low-end device still needed for final FPS measurement. |

## Notes

- `budgetFor(tier)` scales triangle/draw-call limits with instance caps; `frameTimeVerdict` classifies slow/fast frames for the governor proxy.
- Dynamic high-contrast, large-text and colorblind palette options are scoped to Stage 37.
