# Stage 62 — Runtime Lightness

## Stage evidence

| Field | Content |
|---|---|
| Stage | 62 — Idle+intent prefetch, battery-saver respect, off-screen/hidden pause audit, startup/memory numbers |
| What changed | New `src/lib/prefetch.ts` (`prefetchOnIdle` with requestIdleCallback + timeout fallback, `prefetchOnIntent`, bound scheduler methods). `ExplorePage.tsx`: prefetches only adjacent lab chunks on idle and module chunks on pointer-enter/keyboard-focus intent; never prefetches DNA/other assets from home. New `src/features/quality/useBatterySaver.ts` (`shouldUseBatterySaver`: only unplugged ≤20%; hook wired into `Explore3D` to step tier down and expose `html[data-battery-saver]`). Existing `SceneEngine` visibility + IntersectionObserver pause and disposal audited/retained. New unit tests `tests/unit/prefetch.test.ts` (3) and `tests/unit/battery.test.ts` (1). |
| Screenshots | `docs/screenshots/stage-62/` — home en/fa, body high en / potato fa, cell en, dna fa |
| Tests | Full unit suite 44 files / 230 passed (4 new); lint, typecheck, format, validate, build, check:bundle pass; E2E in CI (beginner E2E fix commit b3329c7 seeds potato tier for software-WebGL responsiveness) |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.8 fps (57,572 tris / 104 draws, scene FPS sample), potato 7.4 fps (14,540 tris / 26 draws). DCL 142 ms high / 908 ms potato, wall 296/1,389 ms, heap 13.6/12.1 MB, entry JS 113.5 KB gzip, lazy 477.3 KB gzip across 31 chunks (home entry loads no lab chunks) |
| Science added | None |
| Not tested | Real battery hardware (Battery Status API absent in headless Chromium; pure rule unit-tested); real low-end phone GPU (SwiftShader lower bound used) |
| Blockers | None |

## Before / after (weak profile, stage 61 → 62)

| Metric | Before (Stage 61) | After (Stage 62) |
|---|---|---|
| Entry JS gzip | 113.1 KB | 113.5 KB |
| Lazy chunks total | 477.1 KB | 477.3 KB |
| Home DCL (weak) | 146 ms (stage 60 record) | 142 ms |
| Body high DCL | 234 ms | 142 ms (run variance; 3D high steady-state still ~0.8 fps SwiftShader) |
| Body potato DCL | 1,275 ms | 908 ms |
| Body potato fps | 5.8 | 7.4 |
| Body potato heap | 12.1 MB | 12.1 MB |

## Runtime-lightness checklist

- Startup: home is a tiny entry chunk; Explore/3D/labs are lazy route chunks.
- Streaming/prefetch: only adjacent sections prefetched on idle inside Explore,
  and on hover/focus intent; nothing heavy loads on home.
- Pause/dispose: `SceneEngine` pauses frames when tab hidden or canvas off-screen
  (IntersectionObserver), disposes geometries/materials/post/env probe on exit.
- Battery: Battery Status API rule lowers tier when unplugged ≤20%.
- Heavy builds/evidence matrices run on GitHub Actions; local box stays light.
- Honest limit: 3D high tier with full DOF+bloom is still slow on software
  WebGL (container lower bound); real GPU numbers remain unmeasured.
