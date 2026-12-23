# Stage 18 — Physiology III: Digestion, Breathing, Immune & Endocrine (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 18 — Physiology III (Part A) |
| What changed | Added `src/sim/bodySystems.ts` and Digestion/Breathing/Immune tab: enzyme activity toy curves for pepsin/amylase/lipase over pH and temperature with denaturation above ~48°C, villi surface-area → absorption saturation, minute ventilation from rate × tidal volume, CO2 feedback proxy, immune timeline (innate → adaptive → memory) with day slider, antibody/antigen shape matching mini-game, vaccine explainer card; FA/EN copy; unit + E2E tests. |
| Screenshots | `docs/screenshots/stage-18/digestion-lab-en.png`, `immune-lab-fa.png` |
| Tests | `npm run test`: 21 files, 110 passed, 0 failed, 0 skipped. Playwright physiology suite: 6 passed. Lint, typecheck, validate (465 i18n keys parity), build, bundle pass. |
| Performance | SVG/DOM only. |
| Science added | Enzyme optima and pH/temperature effects `[Simplification]` (OpenStax Anatomy & Physiology 2e); ventilation/CO2 feedback labelled toy model; immune timeline and antibody specificity `[Simplification]`; vaccine explanation general education only, no medical advice. |
| Not tested | Human biology review; clinical lung or immune interpretation (out of scope). |
| Blockers | Science reviewer open. |
