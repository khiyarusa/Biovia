# Stage 53 — Organelle Scale

## Stage evidence

| Field | Content |
|---|---|
| Stage | 53 — Living organelle detail, expert layer, tier-budgeted organelle traffic |
| What changed | `cells.ts` + schema: sourced bilingual `expert` layer for nucleus, mitochondria, ER, Golgi, lysosome, ribosome; `organelleParticleCount(labelDensity)` tier-capped traffic budget (2–12). `CellExplorer.tsx`: nucleus pores + chromatin squiggles, multiple mitochondria cristae + energy glow, ER/Golgi budding vesicles moving along a short path, lysosome digesting particles, ribosome growing protein-chain hint; all counts use the tier helper. Organelle detail panel now has a "Tell me more" expert `<details>` with honesty badge. `/explore/organelle` deep link routes to the cell explorer. CSS transform/opacity-only animations + reduced-motion stop. |
| Screenshots | `docs/screenshots/stage-53/` — home en/fa, body high en / potato fa, organelle mitochondria en, nucleus fa, golgi en, lysosome en, ribosome fa |
| Tests | Full unit suite 39 files / 219 passed (2 new organelle depth/budget tests); lint, typecheck, format, validate, build, check:bundle pass; E2E in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: body high 0.8 fps, body potato 7.3 fps (14,540 tris / 26 draws). DCL 137 ms high / 1,227 ms potato. Entry 111.8 KB gzip, lazy 469.3 KB gzip; organelle traffic glyphs 2 (potato) vs 7 (high) |
| Science added | 6 expert organelle records, both languages, `[Verified fact]`, sourced to Alberts et al. Molecular Biology of the Cell (NCBI Bookshelf) |
| Not tested | Organelle visuals are SVG/DOM; real-GPU organelle scene not built (cell lab remains DOM/SVG) |
| Blockers | None |

## Honesty notes

- Organelle visuals are stylised `[Illustrative]` diagrams; vesicle/digest
  particle counts are tier density cues, not real molecule counts.
- Cristae, pores and chromatin are simplified shapes, not structural models.
