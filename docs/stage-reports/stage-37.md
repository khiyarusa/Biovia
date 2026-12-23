# Stage 37 — Performance, Accessibility & Polish for Weak Systems (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 37 — Performance, Accessibility & Polish (Part B) |
| What changed | Settings now expose and persist High contrast, Larger text and Colorblind-safe palette alongside existing Reduce motion/Persian numerals/quality/density/language; App applies `data-high-contrast`, `data-large-text`, `data-colorblind-safe`, `data-persian-numerals` and `data-reduce-motion` to `<html>`. Added token overrides for light/dark high contrast (thicker borders), 112.5% large-text scale, Okabe-Ito-inspired colorblind palette with striped progress bars and badge border cues; form inputs get max-inline-size guard. Bug-bash pass verified loading/empty/error states: root ErrorBoundary, route Suspense skeleton, Explore/Missions/Library boundaries, Gallery/Fossils/Pollination/Fungi/Search empty states, Flashcards caught-up state, offline banner; focus styles and reduced-motion CSS remain enforced. FA/EN copy. |
| Screenshots | `docs/screenshots/stage-37/a11y-settings.png`, `high-contrast.png`, `keyboard-focus.png`, `perf-diagnostics.png` |
| Tests | `npm run test`: 33 files, 185 passed, 0 failed, 0 skipped. Playwright a11y-routes suite: 3 passed (axe zero critical on 10 routes, keyboard-only home→Library→Settings, display options attributes/persistence/computed contrast/Axe). Perf spec: 1 passed. Lint, format, typecheck, validate (953 i18n keys parity), build, bundle (initial JS 111.0 KB gzip; Explore3D 136.5 KB gzip; CSS 3.1 KB gzip) pass. |
| Performance | Same budgets as Stage 36; CSS grew only to 3.1 KB gzip (budget ≤25 KB); entry JS 111.0 KB gzip (≤120 KB). |
| Science added | No new claims. |
| Not tested | Real low-end device/screen-reader spoken pass; high-contrast print rendering; colorblindness simulation screenshots beyond palette CSS checks. |
| Blockers | Science reviewer open; real low-end hardware measurement still open for release notes. |

## Bug-bash notes

- Fixed mobile form overflow risk with `max-inline-size: 100%` on inputs/selects.
- Verified display preferences survive reload and keep Axe critical violations at zero on Settings.
- All previously built labs retain empty/error/loading coverage; no placeholder or "coming soon" strings in shipped surfaces.
