# Stage 20 — Ecology Simulator: Food Webs, Populations & Climate (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 20 — Ecology Simulator (Part A) |
| What changed | New Ecology lab section (`#/explore/ecology`): hand-authored species library for temperate forest, desert and pond (producers, herbivores, predators, decomposers) with FA/EN names, roles, notes, sources; food-web picker with producer-required validation and 10% energy-pyramid bars; population sims (`src/sim/ecology.ts`): logistic growth graph with r/K controls, predator-prey cycle graph with seeded invasive-species event; FA/EN copy. |
| Screenshots | `docs/screenshots/stage-20/ecology-species-en.png`, `ecology-populations-fa.png` |
| Tests | `npm run test`: 22 files, 116 passed, 0 failed, 0 skipped. Playwright ecology suite: 2 passed. Lint, typecheck, validate (536 i18n keys parity), build, bundle pass. |
| Performance | SVG/DOM only. |
| Science added | Trophic roles, 10% energy-transfer rule, logistic growth and predator-prey cycles `[Simplification]` (OpenStax Biology 2e — Ecology); invasive event labelled toy model. |
| Not tested | Human ecology review; species-specific real parameters. |
| Blockers | Science reviewer open. |
