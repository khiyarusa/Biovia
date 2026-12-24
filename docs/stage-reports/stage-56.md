# Stage 56 — Physiology Labs Visuals

## Stage evidence

| Field | Content |
|---|---|
| Stage | 56 — Circulation, neuron, digestion and immunity visuals rebuilt in the v2 language |
| What changed | `AmbientLife.tsx`: added physiology palette/scene. `PhysiologyLab.tsx`: v2 `scene-v2 scene-physiology` shell + ambient circulation particles. `HeartLab.tsx`: animated vessel shimmer and flowing particle trail along the vessels + glow on the followed red cell. `NeuronLab.tsx`: pulsing soma and glowing action-potential pulse. `SystemsLab.tsx`: animated digestion journey strip (moving bolus, enzyme sparks, peristalsis dashes) and immune-response mini-scene (B cell → signal → antibody/antigen pulse). `styles.css`: transform/opacity-only keyframes + reduced-motion stop. Added E2E reduced-motion ambient check in `tests/e2e/physiology.spec.ts`. |
| Screenshots | `docs/screenshots/stage-56/` — home en/fa, body high en / potato fa, physiology en, physiology fa |
| Tests | Full unit suite 40 files / 220 passed; lint, typecheck, format, validate, build, check:bundle pass; E2E in CI includes new physiology reduced-motion test + existing lab interaction tests |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: body high 0.7 fps (57,572 tris / 104 draws), potato 7 fps (14,540 tris / 26 draws). DCL 151 ms high / 600 ms potato. Entry 111.9 KB gzip, lazy 471.3 KB gzip |
| Science added | None; simulations remain the existing honest toy models with not-medical-advice labels |
| Not tested | Physiology labs are SVG/DOM; no WebGL PBR port; real-GPU lab perf not applicable |
| Blockers | None |

## Honesty notes

- Digestion/immune/circulation animations are `[Illustrative]` cues on top of
  the existing labelled toy simulations; no new physiological claim was added.
- Reduced motion verified by E2E (computed animation-name = none) and by JS
  guards already present in HeartLab/NeuronLab.
