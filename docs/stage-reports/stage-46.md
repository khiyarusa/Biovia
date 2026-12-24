# Stage 46 — Cinematic Lighting

## Stage evidence

| Field | Content |
|---|---|
| Stage | 46 — Per-tier lighting rig, fog, soft shadows, HDR tone mapping, light shafts |
| What changed | Added `src/scene/lighting.ts` (`lightingFor` per tier: hemi/key/fill/rim, fog color+density, ACES exposure, shadow map size, volumetric shafts flag; `exposureFor` zoom-adaptive exposure; `createLightShafts` additive gradient shaft planes); wired into `src/scene/SceneEngine.ts` (PCFSoft shadow map when tier allows, animated shafts, fog, exposure adaptation on camera moves, cleanup in dispose); body/organs cast+receive shadows; unit test `tests/unit/lighting.test.ts`. |
| Screenshots | `docs/screenshots/stage-46/` — 6 PNGs: home en/fa, body high en / potato fa, body high light en, body medium fa; before baseline is `docs/screenshots/stage-45/` |
| Tests | `tests/unit/lighting.test.ts` 3 passed; full unit suite 38 files / 201 passed; lint/typecheck/build pass; E2E in CI |
| Performance | Weak profile SwiftShader + 4x CPU: high 1.6 fps (26,561 tris / 55 draws, shadows+shafts), potato 6.5 fps (25,292 tris / 24 draws), DCL 177/164 ms; entry 111.5 KB gzip, lazy 456.7 KB gzip |
| Science added | None |
| Not tested | Real-GPU shadow quality/softness; WebGPU lighting path |
| Blockers | None |

## Notes

- Technique honesty: lighting is real-time directional + hemisphere lights with
  PCF soft shadow maps and additive billboard light shafts; it is not raytraced
  or physically simulated global illumination.
- Potato/low skip shadows and shafts while keeping the teal/rose palette and
  ACES tone mapping, so the weak mode stays art-directed.
