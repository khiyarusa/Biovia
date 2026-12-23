# Stage 24 — Microbiology: Bacteria, Viruses, Fungi & the Microbiome (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 24 — Microbiology (Part A) |
| What changed | New lazy-loaded Micro lab (`#/explore/micro`): bacteria explorer with 4 shapes, 8 cell structures, 3 sourced doubling-time examples and a logistic binary-fission growth curve (seeded-free, bounded); virus replication cycle stepper (attach → enter → replicate → assemble → release) with SVG diagram and virus-vs-cell comparison table; antibiotic resistance simulator with dose/adherence/days sliders, seeded selection with fitness cost, chart, stewardship message labelled `[Not medical advice]`. Content in `src/content/micro.ts` with zod schema wired into `scripts/validate-content.ts`; pure sims in `src/sim/micro.ts`; FA/EN copy. |
| Screenshots | `docs/screenshots/stage-24/bacteria-colony.png`, `virus-cycle.png`, `resistance-sim.png` (`microbiome-fa.png` belongs to Stage 25's microbiome scope and is produced there). |
| Tests | `npm run test`: 25 files, 134 passed, 0 failed, 0 skipped. Playwright micro suite: 3 passed. Lint, format, typecheck, validate (663 i18n keys parity, 4 shapes, 8 structures, 5 cycle steps), build, bundle (initial JS 88.9 KB gzip), tauri check pass. |
| Performance | SVG/DOM only. Micro lab lazy chunk 6.1 KB gzip. Growth curve 61 points; no WebGL colony of 5000 rendered — budget item not applicable to SVG stage, noted as gap. |
| Science added | Bacterial shapes/structures `[Verified fact]` (OpenStax Microbiology — The Structure of Prokaryotes); doubling time ranges `[Estimate]` (OpenStax Biology 2e, OpenStax Microbiology); virus cycle stages and virus-vs-cell comparison `[Verified fact]`/`[Simplification]` (OpenStax Microbiology/ Biology 2e); antibiotic resistance model labelled `[Simplification]` toy with `[Not medical advice]` stewardship note. |
| Not tested | 4x CPU throttle manual pass; colony 5000 instancing; screen-reader spoken pass. |
| Blockers | Science reviewer open. |

## Walkthrough note

1. Open Explore → Micro lab. Bacteria tab shows shape buttons; click a shape, inspect structures, pick an example doubling time or slide it, and read the growth curve/result.
2. Virus cycle tab: click Next stage or any stage chip to walk attach → release; the completion badge appears at Release; the comparison table explains why antibiotics do not treat viruses.
3. Antibiotic resistance tab: set dose and adherence, watch the resistant fraction curve and burden index update; read the stewardship note.
