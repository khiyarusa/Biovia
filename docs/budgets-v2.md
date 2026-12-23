# Biovia v2 Per-Tier Budgets (Stage 40)

Reference for later CI perf gates (Stage 63). The container weak profile is
Chromium SwiftShader software WebGL with 4x CPU throttle; real-GPU numbers must
be re-measured on hardware and reported honestly.

| Tier | Frame budget (ms) | Target FPS | Draw calls | Triangles | Texture memory (MB) | JS heap (MB) | Startup DCL (ms) |
|---|---|---|---|---|---|---|---|
| potato | 33.3 | 30 | 70 | 70,000 | 8 | 96 | 2500 |
| low | 22.2 | 45 | 100 | 120,000 | 16 | 128 | 2200 |
| medium | 16.7 | 60 | 140 | 200,000 | 32 | 160 | 1800 |
| high | 16.7 | 60 | 180 | 300,000 | 64 | 200 | 1500 |
| ultra | 16.7 | 60 | 220 | 400,000 | 96 | 256 | 1500 |

Sources of truth:
- `src/features/quality/budgets.ts` → `V2_TIER_BUDGETS` (unit-tested).
- Bundle budgets stay in `scripts/check-bundle.mjs` (entry JS ≤ 120 KB gzip,
  Explore3D ≤ 180 KB gzip, CSS ≤ 25 KB gzip, lazy ≤ 1500 KB gzip).

Measurement policy:
- Frame time is measured with rAF on the named profile and reported; software
  WebGL FPS is a container lower bound, never presented as real-GPU performance.
- Texture memory is the sum of generated procedural map bytes tracked by the
  material pipeline; heap uses `performance.memory` where the browser exposes it.
- Startup is DOMContentLoaded under 4x CPU throttle.
