# Stage 52 — Cell Scale

## Stage evidence

| Field | Content |
|---|---|
| Stage | 52 — Cell graphics refresh: membrane lipids, cytoplasm flow, cytoskeleton, transport gates, distinct cell types |
| What changed | `cells.ts` + `cellsSchema.ts`: added neuron, muscle and red-blood cell types (bilingual summaries, size ranges, sources; `presentIn` updated honestly — mature human red blood cells lack nucleus/mitochondria/ribosome/ER/Golgi/lysosome; muscle/neuron keep them). `CellExplorer.tsx`: distinct SVG shape for each of 6 cell types, tier-capped shimmering phospholipid perimeter ring (heads + tails), drifting cytoplasm motes, animated cytoskeleton filaments, channel-gate proteins opening/closing in the transport visual, and `hasCellWall` now only plant/bacteria. `styles.css`: transform/opacity-only keyframes + reduced-motion stop rule. Unit test schema expectations updated. |
| Screenshots | `docs/screenshots/stage-52/` — home en/fa, body high en / potato fa, cell animal high en, cell plant en, neuron en, muscle en, red-blood fa, cell potato fa |
| Tests | Full unit suite 39 files / 217 passed; lint, typecheck, format, validate, build, check:bundle pass; E2E in CI (cell.spec unchanged path) |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: body high 0.8 fps, body potato 6.8 fps (14,540 tris / 26 draws). DCL 107 ms high / 879 ms potato. Entry 111.8 KB gzip, lazy 467.9 KB gzip; lipid glyph count 8 (potato) vs 22 (high) |
| Science added | Cell type summaries (neuron, muscle fiber, red blood cell) with OpenStax Biology / Alberts sources, `[Estimate]` size ranges; `[Simplified]` RBC absence claims labelled verified facts in summary |
| Not tested | Cell lab is SVG/DOM (no GPU cell scene); transport animation verified by DOM presence + CSS, not screenshot frame diff |
| Blockers | None |

## Honesty notes

- Lipid heads/tails, cytoplasm motes and cytoskeleton lines are `[Illustrative]`
  tier-capped diagrams, not molecular simulations.
- Transport visual shows simplified diffusion/osmosis/facilitated/active
  transport cues; the existing explanatory copy keeps its simplification label.
- Adding cell types is graphics/content depth only — no gameplay added.
