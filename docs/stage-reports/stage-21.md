# Stage 21 — Ecology Simulator: Food Webs, Populations & Climate (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 21 — Ecology Simulator (Part B) |
| What changed | Climate tab: temperature/rainfall/CO2 sliders driving toy producer-growth index with drought/flood flags and explanation; biodiversity panel with four species-share sliders, Shannon diversity index H and ecosystem health score; explicit toy-model notes; added unit + E2E coverage. |
| Screenshots | `docs/screenshots/stage-21/ecology-species-en.png`, `ecology-populations-fa.png` |
| Tests | `npm run test`: 22 files, 117 passed, 0 failed, 0 skipped. Playwright ecology suite: 3 passed. Lint, typecheck, validate, build, bundle pass. |
| Performance | SVG/DOM only. |
| Science added | Climate-growth response toy model and Shannon diversity/health metrics `[Simplification]`; not a climate forecast or policy tool (OpenStax Biology 2e — Ecology). |
| Not tested | Human ecology review; real climate datasets. |
| Blockers | Science reviewer open. |
