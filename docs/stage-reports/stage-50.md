# Stage 50 — Organ Scale

## Stage evidence

| Field | Content |
|---|---|
| Stage | 50 — Organ detail, per-organ animation, blood/filtration/alveoli FX, expert layer |
| What changed | New `src/scene/organFx.ts`: single-draw-call GPU `Points` layer (tier-capped) with heart blood-flow swirl, lung alveoli/airflow hint, liver/kidney filtration drift and brain pulse sparkles, all shader-driven by `uTime`. `bodyModel.ts`: heartbeat scale deformation on heart + shell, breathing lung expansion (LOD synced), brain emissive pulse (off on weak tiers), liver/kidney emissive shimmer; `organFx` added to group and frozen under reduced motion. `atlas.ts` + schema: optional sourced `expert` layer for heart, brain, lungs, liver, kidneys. `Explore3D.tsx`: "Tell me more" `<details>` in the selected-part inspector with honesty label. FA/EN key `part.tellMore` added. |
| Screenshots | `docs/screenshots/stage-50/` — home en/fa, body high en, body potato fa, organ heart en, lungs fa, brain en, liver en, kidneys fa, heart potato en |
| Tests | Full unit suite 38 files / 215 passed (scene 23); lint, typecheck, format, validate, build, check:bundle pass; E2E in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.7 fps (57,572 tris / 104 draws), potato 7.7 fps (14,540 tris / 26 draws). DCL 145 ms high / 1,093 ms potato. Entry 111.6 KB gzip, lazy 463.2 KB gzip |
| Science added | See table below (5 expert records, both languages, labelled + sourced) |
| Not tested | Real-GPU animation smoothness; static screenshots cannot show motion, animation is proven by unit tests (heart/lung scale change, calm freeze) |
| Blockers | None |

## Science added

| Organ | Claim | Label | Source |
|---|---|---|---|
| Brain | Neurons communicate at synapses mainly with chemical signals; glial cells support/insulate neurons | `[Verified fact]` | OpenStax Anatomy & Physiology 2e |
| Heart | Four chambers; right side to lungs, left side to body; valves keep one-way flow | `[Verified fact]` | OpenStax Anatomy & Physiology 2e |
| Lungs | Hundreds of millions of alveoli give a large gas-exchange surface; exact count varies | `[Estimate]` | OpenStax Anatomy & Physiology 2e |
| Liver | Lobules receive nutrient-rich digestive blood and process it before general circulation; simplified picture | `[Simplification]` | OpenStax Anatomy & Physiology 2e |
| Kidneys | Each kidney has roughly a million nephrons; approximation | `[Estimate]` | OpenStax Anatomy & Physiology 2e |

## Honesty notes

- Organ FX particles are `[Illustrative]` stylised flow/alveoli/sparkle cues,
  not measured flow rates, counts or anatomy.
- Heart/lung/brain deformation is a simplified animation, not a simulation.
- The internal structure reveal is the labelled layer control plus the
  inspector's plain sentence then "Tell me more" expert paragraph.
