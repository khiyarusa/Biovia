# Stage 51 — Tissue Scale

## Stage evidence

| Field | Content |
|---|---|
| Stage | 51 — Epithelium, muscle, nerve, blood, bone tissue scenes with hand-authored facts |
| What changed | New `src/content/tissues.ts` (5 bilingual tissues with sourced function + fact and honesty labels, `validateTissues`, tier-based glyph count helper) and `src/features/tissue/TissueLab.tsx` (SVG scenes: epithelial sheet, contracting muscle fibers, nerve bundle signal pulses, tier-instanced blood cells with white cells/platelets, bone trabeculae). New `#/explore/tissue` route + nav entry in `ExplorePage.tsx`. CSS transform/opacity-only tissue animations + reduced-motion stop rule in `styles.css`. FA/EN keys added; `validate-content.ts` now validates tissues. |
| Screenshots | `docs/screenshots/stage-51/` — home en/fa, body high en / potato fa, tissue epithelium en light, tissue epithelium fa dark, muscle en, blood fa light, nerve potato en |
| Tests | Full unit suite 39 files / 217 passed (new `tests/unit/tissue.test.ts` 2); lint, typecheck, format, validate, build, check:bundle pass; E2E in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.7 fps (57,572 tris / 104 draws), potato 8.3 fps (14,540 tris / 26 draws). DCL 143 ms high / 1,507 ms potato. Entry 111.8 KB gzip, lazy 466.7 KB gzip; tissue SVG glyph counts 10 (potato) vs 29 (high) |
| Science added | 5 tissues × (function + fact), both languages, labelled + sourced to OpenStax Biology/Anatomy 2e (muscle contraction fact marked `[Simplification]`) |
| Not tested | Tissue scenes are SVG/DOM, not WebGL; real-GPU tissue fps not applicable (no GPU tissue scene yet) |
| Blockers | None |

## Honesty notes

- Tissue scenes are stylised SVG `[Illustrative]` diagrams; glyph counts
  are tier-based visual density, not real cell counts.
- Nerve signal dots and muscle contraction are simplified animation cues.
- Same palette/lighting language as the body/organ scenes (teal/rose/violet
  accents) for continuity.
