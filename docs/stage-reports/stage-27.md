# Stage 27 — Plant Biology: Photosynthesis, Growth & Life Cycles (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 27 — Plant Biology (Part B) |
| What changed | Added Pollination tab (flower count, bee count capped by quality tier, cover toggle, animated transform-only bee, seed-set result, empty state when no seeds form, 4 flower anatomy cards, 4 seed-dispersal method cards with examples) and Seasons tab (day length/temperature sliders + season demo presets, SVG deciduous tree with leaf drop/flowers, growth index, flowering/leaf-drop outcomes). Extended `validatePlantData` coverage for flower parts and dispersal methods in CI; `plantLod` maps quality tiers to max bees, leaf count and label detail; loading/error/offline states inherited from lazy Explore shell + ErrorBoundary + global banner, plus pollination empty state; keyboard/SR access via native controls, buttons, aria-live results. FA/EN copy complete. |
| Screenshots | `docs/screenshots/stage-27/photosynthesis-lab.png`, `stomata.png`, `flower-pollination.png`, `seasons-fa.png` |
| Tests | `npm run test`: 26 files, 146 passed, 0 failed, 0 skipped. Playwright plants suite: 3 passed (limiting factor/darkness/growth/stomata, fa RTL, pollination bee/cover + seasons winter/leaf drop). Lint, format, typecheck, validate (771 i18n keys parity, 4 flower parts, 4 dispersal methods), build, bundle (initial JS 92.2 KB gzip; plants chunk 5.6 KB gzip) pass. |
| Performance | SVG/DOM only; bee motion is CSS transform transition. `plantLod`: potato 1 bee/3 leaves/no flower labels, low 3 bees/4 leaves, medium 5 bees/5 leaves + labels, high/ultra 8 bees/6 leaves + labels. No 4x-throttle measurement run. |
| Science added | Flower parts (petal, sepal, stamen, carpel), seed dispersal methods (wind, water, animal, explosive pods) and four-season deciduous behaviour `[Verified fact]`/`[Simplification]` (OpenStax Biology 2e — Plant Reproduction); pollination and season models labelled `[Simplification]` toys. |
| Not tested | 4x CPU-throttled manual walkthrough; screen-reader spoken pass; all four theme/language combinations. |
| Blockers | Science reviewer open. |

## Handoff

Plant lab now covers the full Part A + Part B scope. Next stage (28) starts the missions engine; plant/evolution/micro sections remain reachable inside Explore without adding home-screen choices.
