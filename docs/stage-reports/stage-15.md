# Stage 15 — Physiology I: Heart, Circulation & Blood (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 15 — Physiology I (Part B) |
| What changed | Blood explorer panel (approximate plasma/RBC/buffy-coat fractions visual with source note, RBC/WBC/platelet ranges with units + Estimate labels, RBC:WBC ratio intuition); blood pressure explainer with systolic/diastolic sliders, toy pulse pressure and mean arterial pressure, simplified inflating cuff/gauge SVG with phase messages (deflated/inflated/reading), explicit `[Not medical advice]` and education-only copy. FA/EN copy complete. |
| Screenshots | `docs/screenshots/stage-15/blood-explorer-en.png`, `blood-pressure-fa.png` |
| Tests | `npm run test`: 19 files, 100 passed, 0 failed, 0 skipped. Playwright physiology suite: 3 passed. Lint, typecheck, validate (366 i18n keys parity), build, bundle pass. |
| Performance | SVG/DOM; initial JS ~103 KB gzip. |
| Science added | Blood volume fractions and cell counts as approximate ranges `[Estimate]` (OpenStax Anatomy & Physiology 2e); BP definitions `[Simplification]`; all BP content `[Not medical advice]`, no diagnosis categories. |
| Not tested | Human review; real cuff auscultation timing. |
| Blockers | Science reviewer open. |
