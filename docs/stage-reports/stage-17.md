# Stage 17 — Physiology II: Brain, Neurons, Senses & Reflexes (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 17 — Physiology II (Part B) |
| What changed | Reflex & senses tab: reflex-arc timed path (tap → sensory neuron → spinal cord → motor neuron → muscle) with total 50 ms toy timing, tap/advance controls, current-step highlight and explanation that the spinal cord answers before the brain; eye focus/accommodation mini-lab with distance + lens sliders, auto-focus, focus-error state and SVG lens view; ear pitch mini-lab with frequency slider, basilar-membrane position marker and pitch band; taste-map myth-bust card. Unit tests and E2E added. |
| Screenshots | `docs/screenshots/stage-17/reflex-arc-en.png`, `senses-fa.png` |
| Tests | `npm run test`: 21 files, 106 passed, 0 failed, 0 skipped. Playwright physiology suite: 5 passed. Lint, typecheck, validate (424 i18n keys parity), build, bundle pass. |
| Performance | SVG/DOM only. |
| Science added | Reflex arc sequence and spinal shortcut `[Simplification]` (OpenStax Anatomy & Physiology 2e); accommodation and tonotopy (high pitch base, low pitch apex) `[Simplification]`; taste map myth corrected `[Verified fact]` with source; all education only. |
| Not tested | Human physiology review; clinical vision/hearing tests (deliberately absent). |
| Blockers | Science reviewer open. |
