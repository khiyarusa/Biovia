# Stage 48 — Particles & Instanced Life

## Stage evidence

| Field | Content |
|---|---|
| Stage | 48 — GPU-instanced particles, ambient living motion, pause/reduced-motion |
| What changed | New `src/scene/particles.ts`: tier-capped GPU-animated instanced blood cells (static instance matrices set once, drift/pulse in vertex shader via `uTime`, per-instance `aSeed`), single-draw-call additive ambient motes shader, `bloodCellCountFor(tier)` density table, and `shouldPauseFrame`. Body scene now uses both bundles and takes a `calm` flag; `SceneEngine` pauses updates when the tab is hidden or the canvas is off-screen (IntersectionObserver), and supports `setCalmMotion` from the `reduceMotion` setting. `Explore3D` passes `reduceMotion` into the engine. No CPU per-particle loop on any tier (instance matrices use `StaticDrawUsage`). |
| Screenshots | `docs/screenshots/stage-48/` — home en dark / fa light, body high en, body potato fa, cell en, dna fa |
| Tests | `tests/unit/scene.test.ts` 17 passed (parts 209 total); lint, typecheck, format, build, check:bundle pass; E2E in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU throttle: high 0.8 fps (53,108 tris / 98 draws); potato 7 fps (14,540 tris / 25 draws). DCL 131 ms high / 406 ms potato. Entry 111.5 KB gzip, lazy 460.6 KB gzip |
| Science added | None (blood cells and plasma motes are labelled `[Illustrative]` scene graphics) |
| Not tested | Real-GPU particle motion/fps; GPU shader path only exercised in SwiftShader |
| Blockers | None |

## Per-tier particle counts (body scene)

| Tier | Blood cells (instanced) | Ambient motes (Points) | Max particles preset |
|---|---|---|---|
| ultra | 260 | 320 | 320 |
| high | 260 | 220 | 220 |
| medium | 144 | 120 | 120 |
| low | 72 | 60 | 60 |
| potato | 36 | 30 | 30 |

## Honesty notes

- Blood cells and motes in the body scene are `[Illustrative]`: counts and
  sizes are art-directed for density tiers, not real blood counts or scale.
- GPU instancing is real for blood cells (`InstancedMesh`, one draw call) and
  motes (`Points`, one draw call). Molecules/ribosomes/cilia/pollen/plankton
  remain DOM/SVG lab graphics from earlier stages; no new biological particle
  system was faked for them in this stage.
- Reduced motion holds shader time at a static pose; it does not remove the
  particles (information is never motion-only).
