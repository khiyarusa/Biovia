# Stage 16 — Physiology II: Brain, Neurons, Senses & Reflexes (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 16 — Physiology II (Part A) |
| What changed | Neuron & brain tab: pure neuron/synapse toy (`src/sim/neuron.ts`) with excitatory/inhibitory balance, bounded pulse position, myelination speed factor, educational caffeine demo (reduces inhibitory brake, no dose guidance); animated neuron SVG with dendrites/soma/myelin/synapse, fire-signal button, vesicle release dots; brain atlas data (`src/content/brain.ts`) for frontal/parietal/temporal/occipital lobes, cerebellum, brainstem, hippocampus, amygdala with FA/EN names, plain functions, sources and `[Simplification]` labels; clickable SVG markers + named buttons + detail card. |
| Screenshots | `docs/screenshots/stage-16/neuron-synapse-en.png`, `brain-atlas-fa.png` |
| Tests | `npm run test`: 20 files, 103 passed, 0 failed, 0 skipped. Playwright physiology suite: 4 passed. Lint, typecheck, validate (385 i18n keys parity), build, bundle pass. |
| Performance | SVG/DOM; reduce-motion skips pulse animation. |
| Science added | Neuron/synapse excitatory-inhibitory summary and brain region functions `[Simplification]`/`[Verified fact]` (OpenStax Anatomy & Physiology 2e); caffeine explanation educational only, no dose or medical advice. |
| Not tested | Human neuroscience review; drug effects beyond caffeine. |
| Blockers | Science reviewer open. |
