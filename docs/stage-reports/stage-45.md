# Stage 45 — PBR Materials & Texture Pipeline

## Stage evidence

| Field | Content |
|---|---|
| Stage | 45 — PBR material library, procedural maps, per-tier texture pipeline |
| What changed | Rewrote `src/scene/materials.ts` with a 9-kind procedural PBR library (`createPBRMaterial`: skin, organ, muscle, bone, membrane, cytoplasm, blood, plant, microbe) generating albedo/normal/roughness `DataTexture` maps via deterministic value noise + kind height functions; per-tier resolution caps (32/64/128/256/512 px), cached texture sets, texture-memory estimator, `disposePbrCache()`; `src/scene/bodyModel.ts` now uses the PBR library for skin/limbs/organs/blood and disposes the cache; documented in `docs/procedural-materials.md`. |
| Screenshots | `docs/screenshots/stage-45/` — home en/fa, body high en / potato fa, cell en, dna fa; plus body ultra/low within stage set |
| Tests | `tests/unit/materials.test.ts` (3) + `scene.test.ts`: 15 passed; full unit suite 37 files / 198 passed; lint/typecheck/build pass; E2E in CI |
| Performance | Weak profile SwiftShader + 4x CPU: high 1.6 fps (21,379 tris / 40 draws), potato 7.1 fps (25,292 tris / 24 draws), DCL 171/144 ms; entry 111.5 KB gzip, lazy 455.9 KB gzip. Texture memory: body kinds 4.0 MB @ high, 0.25 MB @ potato (budget 64 / 8 MB) |
| Science added | None. Materials are visual `[Illustrative]` / `[Simplification]`; no anatomical claim added. |
| Not tested | Real-GPU texture bandwidth/compression (KTX2/basis not used; procedural `DataTexture` only); material gallery is shown through the body scene rather than a separate gallery route |
| Blockers | None |

## Notes

- No external textures/models/HDRI were added; all maps are procedural and
  licence-free by construction. Existing font licences unchanged.
- Weak tiers drop clearcoat/sheen/transmission and use smaller maps, keeping
  the art-directed look without expensive physical features.
