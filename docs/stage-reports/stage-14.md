# Stage 14 — Physiology I: Heart, Circulation & Blood (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 14 — Physiology I (Part A) |
| What changed | New Physiology lab section in Explore (`#/explore/physiology`); pure heart toy model (`src/sim/heart.ts`): cardiac output = rate × stroke volume, exercise preset bounded, stenosis reduces flow and raises upstream/lowers downstream pressure, stylised ECG sampler; Heart & circulation UI with simplified heart chambers/valves, animated ECG trace, lub-dub beat pulse, circulation loop with red-blood-cell follow toggle, controls for heart rate/stroke volume/exercise/stenosis, live result badges, reset. |
| Screenshots | `docs/screenshots/stage-14/heart-lab-en.png`, `heart-lab-fa.png` |
| Tests | `npm run test`: 18 files, 96 passed, 0 failed, 0 skipped. Playwright physiology suite: 2 passed. Lint, typecheck, validate (343 i18n keys parity), build, bundle: initial 103.2 KB gzip. |
| Performance | SVG/DOM only; reduce-motion stops pulse animation; initial JS 103.2 KB gzip. |
| Science added | Cardiac output relation and exercise response `[Simplification]` (OpenStax Anatomy & Physiology 2e); stenosis toy effects labelled education toy model; ECG trace explicitly stylised `[Illustrative]`; no diagnosis/treatment. |
| Not tested | Human physiology review; clinical accuracy (explicitly toy/education only). |
| Blockers | Science reviewer open. |
