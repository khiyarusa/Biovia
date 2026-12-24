# Stage 47 — Post-Processing Chain

## Stage evidence

| Field | Content |
|---|---|
| Stage | 47 — DOF, bloom, AA, reflections/env probes, refraction, toggles, cost table |
| What changed | Added `src/scene/post.ts`: per-tier `postChainFor`, `POST_DISABLE_ORDER`, procedural equirect env-probe `createEnvProbeTexture`; `SceneEngine` composer now runs RenderPass → BokehPass (DOF) → UnrealBloomPass → FXAA → Grade (vignette + animated grain), applies env probe to `scene.environment` when tier enables it, and exposes `setPostEffects`. Added `postEffects` setting (default true) + Settings toggle FA/EN; harness measures post-on vs post-off high scene for cost table; unit tests `tests/unit/post.test.ts`. |
| Screenshots | `docs/screenshots/stage-47/` — home en/fa, body high en / potato fa, body post-off en, body medium fa |
| Tests | `tests/unit/post.test.ts` 3 passed; full unit suite 39 files / 204 passed; lint/typecheck/build/check:bundle pass; E2E in CI |
| Performance | Weak profile SwiftShader + 4x CPU: high post ON 0.7 fps (53,108 tris / 96 draws); high post OFF 2.2 fps (26,546 tris / 40 draws); potato 6.1 fps (25,292 tris / 24 draws). DCL 345/491/217 ms. Entry 111.5 KB gzip, lazy 459.0 KB gzip |
| Science added | None |
| Not tested | Real-GPU DOF quality; SSR/planar reflections not implemented (see honesty note) |
| Blockers | None |

## Effect cost table (weak software profile, high tier)

| Effect | Approx added triangles | Approx added draws | Frame cost observed |
|---|---|---|---|
| DOF + bloom + FXAA + grade vs off | +26,562 | +56 | 2.2 fps → 0.7 fps (SwiftShader full-res Bokeh pass is expensive) |
| Potato chain (bloom/fxaa/vignette off) | 0 | 0 | 6.1 fps |

## Honesty notes

- Reflections use a procedural equirect environment-map probe (`scene.environment`),
  not screen-space reflections or ray tracing.
- Refraction is only physical-material `transmission` on membrane materials at
  high/ultra (disabled on weak tiers); it is not a screen-space refraction pass.
- On a software WebGL container DOF is very expensive; real-GPU numbers remain
  unmeasured. Auto-disable order is defined in `POST_DISABLE_ORDER`
  (`grain → vignette → bloom → dof → fxaa`) for Stage 63 gates/governor wiring.
