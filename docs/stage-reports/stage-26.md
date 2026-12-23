# Stage 26 — Plant Biology: Photosynthesis, Growth & Life Cycles (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 26 — Plant Biology (Part A) |
| What changed | New lazy-loaded Plant lab (`#/explore/plants`): photosynthesis lab with light/CO₂/water sliders, saturating-response toy model returning net oxygen, oxygen/glucose outputs, limiting-factor detection and factor bars plus response graph; darkness net-respiration message; plant growth stepper seed → sprout → flower → new seeds with SVG plant and transform-only tropism bend controls (light side/top, gravity toggle, reset); leaf/stomata zoom with guard-cell SVG, light/water/CO₂ sliders and transpiration index. Content in `src/content/plants.ts` + zod validator wired into `scripts/validate-content.ts`; pure sims in `src/sim/plants.ts`; FA/EN copy. |
| Screenshots | `docs/screenshots/stage-26/photosynthesis-lab.png`, `stomata.png` (`flower-pollination.png` and `seasons-fa.png` belong to Stage 27's pollination/seasons scope and are produced there). |
| Tests | `npm run test`: 26 files, 143 passed, 0 failed, 0 skipped. Playwright plants suite: 2 passed. Lint, format, typecheck, validate (736 i18n keys parity, 4 plant stages, 3 facts), build, bundle (initial JS 91.2 KB gzip; plants chunk 3.2 KB gzip) pass. |
| Performance | SVG/DOM only; growth bend uses CSS transform transition only. Leaf particles not used (SVG stage; gap vs leaf-particle budget). |
| Science added | Photosynthesis equation, stomata/guard cells and tropisms `[Verified fact]` (OpenStax Biology 2e — Plant Biology); limiting-factor and stomata models labelled `[Simplification]` toy models; plant drawing labelled `[Illustrative]`. |
| Not tested | 4x CPU throttle manual pass; screen-reader spoken pass; light/dark FA+EN all four combinations. |
| Blockers | Science reviewer open. |

## Walkthrough note

1. Explore → Plant lab. Move Light/CO₂/Water sliders; the limiting factor and response curve update. Set Light to 0 to read the darkness respiration message.
2. Growth & tropisms: press "Next growth stage" to reach Flowering plant and New seeds; switch light side or toggle gravity to see the shoot bend.
3. Leaf & stomata: raise light and water to open the stoma and raise the transpiration index; dry/dark closes it.
