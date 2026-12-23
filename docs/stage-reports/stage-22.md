# Stage 22 — Evolution & Phylogeny: Selection, Fossils & Tree of Life (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 22 — Evolution & Phylogeny (Part A) |
| What changed | New Evolution lab section (`#/explore/evolution`, lazy-loaded): natural selection simulator with variation/heritability/pressure sliders, seeded allele-frequency tracking, fixation/loss messages, trait histogram and mean-over-generations graph; speciation toy with isolated/gene-flow toggle and reproductive-isolation progress meter; zoomable/pannable tree of life with 19 sourced major groups and common-ancestor path finder (keyboard controls + text list); fossil timeline with scrubber, 5 curated fossils (3 transitional) and dating-method explainer; 5 misconception cards with sources. Pure sim logic in `src/sim/evolution.ts`, validated content in `src/content/evolution.ts` + zod schema wired into `scripts/validate-content.ts`; FA/EN copy. |
| Screenshots | `docs/screenshots/stage-22/home-en.png`, `home-fa.png`, `selection-sim.png`, `tree-of-life.png`, `fossil-timeline.png`, `common-ancestor-fa.png` |
| Tests | `npm run test`: 24 files, 126 passed, 0 failed, 0 skipped. Playwright evolution suite: 3 passed. Lint, format, typecheck, validate (621 i18n keys parity, 19 tree nodes, 5 fossils, 5 myths), build, bundle (initial JS 86.6 KB gzip), tauri check pass. |
| Performance | SVG/DOM only; no 3D. Selection sim 1000 diploid individuals × 200 generations: ~14 ms/run average (10 runs 135.6 ms, Node 24 container, single core). Tree has 19 nodes; 500-node pan bench not measured (gap). Headless Chromium screenshots. |
| Science added | Tree ages and splits `[Estimate]`/`[Verified fact]` (OpenStax Biology 2e — Evolution and Phylogeny; UC Berkeley Understanding Evolution); fossil ages, locations, dating methods and transitional forms (OpenStax, Understanding Evolution); five evolution misconception corrections (OpenStax, Understanding Evolution). Selection/speciation/drift/histogram models labelled `[Simplification]`/`[Illustrative]` toy models. |
| Not tested | 4x CPU throttle manual walkthrough for this stage; screen-reader spot-check beyond roles/live regions; 500-node tree pan; real-device touch. |
| Blockers | Science reviewer still open (existing blocker). |

## Walkthrough note

1. Open Explore → Evolution lab. The Selection tab explains the controls in plain words; press "Run 15 generations" (or 50) to see the trait mean, allele frequency and histogram shift.
2. Switch to Speciation, step divergence, toggle isolation to see gene flow pull the populations back together.
3. Switch to Tree of life, pick any two groups; the shared path and common ancestor highlight in the diagram and text. Zoom slider and pan buttons are keyboard accessible.
4. Fossil timeline: drag the age slider, pick a fossil to see location/significance/dating method and transitional badge.
5. Misconceptions: myth and corrected explanation side by side with label and source.

## Not built (out of scope / deferred to Stage 23)

- Hardening tasks listed for Stage 23 (loading/empty/error/offline states, fuller keyboard mirror, adaptive-quality tier definition, validator expansion) are left for Stage 23.
