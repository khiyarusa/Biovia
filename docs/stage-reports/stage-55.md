# Stage 55 — Microbes, Plants, Ecology, Evolution Graphics Refresh

## Stage evidence

| Field | Content |
|---|---|
| Stage | 55 — v2 scene graphics language across microbe, plant, ecology and evolution labs |
| What changed | New `src/design/AmbientLife.tsx` decorative tier-capped ambient particle layer (spores/plankton/pollen/luminous dust; 9 potato → 27 high glyphs, aria-hidden, pointer-events none) wired into MicroLab, PlantsLab, EcologyLab, EvolutionLab. `styles.css`: `.scene-v2` per-lab fog/glow radial backdrops, drift/idle keyframes, reduced-motion stop. `PhotosynthesisTab.tsx`: animated sunlight/rays + leaf light-play strip. `TreeTab.tsx`: luminous pulsing tree nodes. Unit test `tests/unit/ambient.test.ts`. |
| Screenshots | `docs/screenshots/stage-55/` — before copies from stage-40 (`before-micro/plants/ecology/evolution-en.png`) + after: home en/fa, body high en / potato fa, micro en, plants fa, ecology en, evolution en |
| Tests | Full unit suite 40 files / 220 passed (new ambient budget test); lint, typecheck, format, validate, build, check:bundle pass; E2E in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: body high 0.7 fps (57,572 tris / 104 draws), potato 4.9 fps (14,540 tris / 26 draws). DCL 153 ms high / 901 ms potato. Entry 111.9 KB gzip, lazy 470.8 KB gzip |
| Science added | None |
| Not tested | Real-GPU perf for micro/plants/ecology/evolution labs (they are SVG/DOM; body scene measured); no WebGL/PBR port of these labs in this stage |
| Blockers | None |

## Before/after audit (honest)

| Lab | Before (Stage 40) | After (Stage 55) | Limit |
|---|---|---|---|
| Micro | flat SVG diagrams | v2 fog backdrop + ambient spore/plankton layer, existing diagrams | still SVG/DOM, not 3D PBR |
| Plants | flat SVG/DOM | warm sunlight backdrop, animated sun/rays/leaf, ambient pollen, spacious v2 shell | still SVG/DOM |
| Ecology | plain SVG charts | depth/fog gradient, ambient plankton layer | still SVG/DOM |
| Evolution | plain SVG tree | luminous pulsing tree nodes, ambient violet dust, fog backdrop | still SVG/DOM |

## Honesty notes

- The labs remain SVG/DOM visualisations; "PBR/lighting" language is applied
  as art-directed gradients/glow and ambient particles, not 3D materials.
  No WebGL port was claimed.
- Ambient particles are decorative `[Illustrative]` density cues, audit-hidden
  from screen readers and stopped under reduced motion.
