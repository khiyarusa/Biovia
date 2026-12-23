# Stage 35 — Content Pipeline, Offline Data & Search (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 35 — Content Pipeline, Offline Data & Search (Part B) |
| What changed | Added cache-versioned web service worker (`public/sw.js`, `biovia-shell-v1`) with install/activate/fetch handling, old-cache deletion, offline navigation fallback and runtime asset caching; registered in production builds via `src/lib/offline.ts` (skipped in dev). Tauri already bundles built web assets via `frontendDist: ../../../dist` (asserted in test). Added versioned data-migration framework (`src/lib/migrations.ts`: chained migrations, legacy v0 flat data, envelopes, future-version/missing-step/throwing-step safety) and routed settings, missions progress and Free Lab scenes through it with legacy v0 support; CI bundle check now verifies built `dist/sw.js` exists and matches the shared cache version constant. |
| Screenshots | `docs/screenshots/stage-35/search-fa.png`, `search-en.png`, `glossary.png` |
| Tests | `npm run test`: 32 files, 180 passed, 0 failed, 0 skipped. Playwright offline test: 1 passed (service worker ready, offline reload renders shell); search suite remains 3 passed. Lint, format, typecheck, validate (946 i18n keys parity), build, bundle (initial JS 110.7 KB gzip; offline shell present), tauri check pass. |
| Performance | Service worker cache-first for `/assets/` and cached navigation; no network added to normal flow. No 4x-throttle manual measurement for this stage. |
| Science added | No new claims. |
| Not tested | 4x CPU-throttled manual walkthrough; real Tauri offline build on desktop; multi-version upgrade from a prior released build (framework unit-tested with synthetic v0→v1 chains); screen-reader spoken pass. |
| Blockers | Science reviewer open; release signing/artifacts handled in later stages. |

## Notes

- Migration framework returns safe failure with a reason so every store keeps its backup + default recovery path.
- Offline shell version is single-checked in CI (`biovia-shell-v1`).
