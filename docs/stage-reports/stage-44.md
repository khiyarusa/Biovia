# Stage 44 — Graphics Engine Core

## Stage evidence

| Field | Content |
|---|---|
| Stage | 44 — Tiers, adaptive quality, LOD, instancing budgets, diagnostics |
| What changed | Extended `QualitySettings` with DOF/grain/envMap/volumetric/maxParticles/shadowMapSize per tier; explicit frustum culling on meshes and `frustumCulled=false` on instanced cells; diagnostics moved behind the More panel (hidden by default); updated perf E2E and harness to open More; added scene disposal/instancing/tier-budget unit tests. |
| Screenshots | `docs/screenshots/stage-44/` — home en/fa, body high en / potato fa, cell en, dna fa |
| Tests | Unit: `tests/unit/scene.test.ts` + `quality.test.ts` 19 passed; full suite 36 files / 195 passed in CI (perf E2E updated); lint/typecheck/build pass |
| Performance | Weak profile SwiftShader + 4x CPU: high 1.7 fps, 21,379 triangles, 40 draw calls; potato 2.6 fps, 38,684 triangles, 26 draw calls (per-instance cell draw calls = 1 instanced mesh, not 260) |
| Science added | None |
| Not tested | Real-GPU governor oscillation over minutes; WebGPU path |
| Blockers | None |

## Notes

- `evaluateGovernor` hysteresis (downgrade fast, upgrade after 30 good windows)
  remains the runtime auto-degrade/recover logic and is unit-tested.
- Cell instancing is one `InstancedMesh` draw call with tier-capped instance count.
- Disposal test confirms repeated build/dispose clears scene children; listener
  and texture cleanup will be extended by the material pipeline in Stage 45.
- Evidence correction: Stage 43 final test counts are 192 unit (loading-state test
  moved to unit) + 2 motion E2E, not 191 + 3; corrected in PROGRESS.
