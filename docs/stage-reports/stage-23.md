# Stage 23 — Evolution & Phylogeny: Selection, Fossils & Tree of Life (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 23 — Evolution & Phylogeny (Part B) |
| What changed | Hardened the evolution lab: validation is enforced in CI (`validateEvolutionData` rejects cycles, duplicate ids, dangling parents, reversed age ranges, missing Honesty labels, too few fossils/myths); loading skeleton + ErrorBoundary around lab sections; empty state when the fossil age filter hides all fossils; offline banner verified; keyboard/screen-reader mirrors added (screen-reader text histogram mirror, labelled timeline dots with ages, labelled zoom/pan, text node list); adaptive-quality mapping (`src/features/evolution/lod.ts`): potato/low halve histogram bars and thin tree/timeline labels, medium/high/ultra restore full detail. |
| Screenshots | `docs/screenshots/stage-23/home-en.png`, `home-fa.png`, `selection-sim.png`, `tree-of-life.png`, `fossil-timeline.png`, `common-ancestor-fa.png` |
| Tests | `npm run test`: 25 files, 128 passed, 0 failed, 0 skipped (includes evolution unit tests + adaptive-quality test). Playwright evolution suite: 4 passed (50 generations, tree ancestor, fossil select, myths, speciation, fa RTL, potato density, empty fossil state, offline banner). Lint, format, typecheck, validate (623 i18n keys parity), build, bundle check pass. |
| Performance | SVG/DOM only. Initial JS 86.8 KB gzip; evolution lab lazy chunk 9.2 KB gzip. Selection sim 1000×200 remains ≈14 ms/run from Stage 22. |
| Science added | No new claims; all Stage 22 claims keep labels and sources in `src/content/evolution.ts`. |
| Not tested | 4x CPU-throttled manual walkthrough; screen-reader spoken pass; 500-node tree pan (tree has 19 nodes). |
| Blockers | Science reviewer open. |

## QA notes

- `npm run validate` fails on malformed evolution content; unit tests cover cyclic tree, duplicate ids, missing parent and reversed fossil ranges.
- Keyboard path: tabs are buttons, selects/sliders are native controls, timeline markers are buttons with fossil name + age labels, tree has zoom slider + pan buttons, fossil cards have "Show fossil details" buttons, and node details are text cards.
- Quality tiers in this stage: potato `{6 bars, minimal tree labels, transitional-only markers}`, low `{6 bars, medium labels, transitional-only markers}`, medium `{12 bars, medium labels, all markers}`, high/ultra `{12 bars, full labels, all markers}`.
