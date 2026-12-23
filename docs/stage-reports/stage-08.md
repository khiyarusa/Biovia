# Stage 08 — Cell Explorer: Organelles, Membrane & Transport (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 08 — Cell Explorer (Part A) |
| What changed | New Cell explorer section within Explore (`#/explore/cell`) with three switchable cell types (animal, plant, bacteria) and compare table; hand-authored data for 12 organelles (nucleus, mitochondria, ribosome, ER, Golgi, lysosome, vacuole, chloroplast, cell wall, membrane, cytoskeleton, flagellum) with FA/EN names, scientific names, functions, sources, labels, presence per cell type, notes; interactive SVG cell with clickable/keyboard organelles and named button list; pure transport simulation (`src/sim/transport.ts`) with diffusion, osmosis (tonicity slider + cell wall effect), facilitated diffusion (saturation, no ATP) and active transport (ATP cost, stops at 0 ATP); transport lab UI with live rate/direction/ATP/volume output and reset; cell data schema validated in CI. |
| Screenshots | `docs/screenshots/stage-08/cell-explorer-animal-en.png`, `cell-explorer-plant-fa.png`, `cell-transport-osmosis-en.png`, `cell-compare.png` |
| Tests | `npm run test`: 15 files, 71 passed, 0 failed, 0 skipped. Playwright cell suite: 3 passed (type switch/compare/zoom/scale; osmosis + active transport; FA/RTL + mitochondrion detail). Lint, typecheck, validate (12 organelles, 3 cell types, 199 i18n keys parity), build, bundle: initial 84.8 KB gzip. |
| Performance | SVG-based cell view is lightweight; initial JS 84.8 KB gzip, no new 3D cost. Weak-profile FPS for 3D recorded in stage 04/05. |
| Science added | Cell size ranges animal 10–30 µm `[Estimate]`, plant 10–100 µm `[Estimate]`, bacteria 1–5 µm `[Estimate]` (OpenStax Biology 2e); organelle functions and annotations labelled `[Verified fact]` or `[Simplification]` with sources (OpenStax Biology 2e, Alberts Molecular Biology of the Cell via NCBI Bookshelf). No medical advice. |
| Not tested | Human biology review; real mobile touch; transport animation performance on low-end devices. |
| Blockers | Science reviewer open. |
