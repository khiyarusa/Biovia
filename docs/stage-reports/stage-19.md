# Stage 19 — Physiology III: Digestion, Breathing, Immune & Endocrine (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 19 — Physiology III (Part B) |
| What changed | Endocrine & homeostasis tab: glucose–insulin negative feedback toy (`stepGlucose`) with meal-load slider, simulate-meal run updating glucose/insulin history and SVG graph; thyroid feedback slider with TSH → hormone output and negative-feedback note; homeostasis dashboard with temperature/glucose/water sliders mapped to plain-language body responses; explicit `[Simplification]`/`[Not medical advice]` labels; FA/EN copy; unit + E2E tests. |
| Screenshots | `docs/screenshots/stage-19/endocrine-loop-en.png`, `homeostasis-fa.png` |
| Tests | `npm run test`: 21 files, 112 passed, 0 failed, 0 skipped. Playwright physiology suite: 7 passed. Lint, typecheck, validate (498 i18n keys parity), build, bundle pass. |
| Performance | SVG/DOM only. |
| Science added | Glucose-insulin and thyroid negative feedback `[Simplification]`; homeostasis set-point responses `[Simplification]` and explicitly `[Not medical advice]`, not a personal health or diabetes tool (OpenStax Anatomy & Physiology 2e). |
| Not tested | Human endocrinology review; clinical accuracy (explicitly out of scope). |
| Blockers | Science reviewer open. |
