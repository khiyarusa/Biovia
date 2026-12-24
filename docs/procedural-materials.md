# Procedural Materials & Asset Licences (Stage 45)

All Stage 45 PBR maps are generated procedurally in code by
`src/scene/materials.ts` (`buildTextures` / `createPBRMaterial`) from
deterministic value noise and kind-specific height functions.

- No external texture, HDRI, model, or image asset was added.
- Each material gets albedo (`map`), tangent-space `normalMap`, and
  `roughnessMap` generated as `THREE.DataTexture` at a per-tier resolution.
- Resolution caps: potato 32, low 64, medium 128, high 256, ultra 512 px.
- Procedural kind library: skin, organ, muscle, bone, membrane, cytoplasm,
  blood, plant, microbe.
- Texture memory is estimated in `textureMemoryMb(tier, kinds)` and unit-tested
  against `V2_TIER_BUDGETS[tier].textureMb`.
- Existing third-party licences (fonts: Inter, Vazirmatn via @fontsource, both
  SIL Open Font License) remain as recorded in the repo; no new external asset
  ships in this stage.
