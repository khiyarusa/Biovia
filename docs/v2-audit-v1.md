# Biovia v1 → v2 Truth Audit (Stage 40)

Date: 2026-12-24. Audited from the repository at commit `2b8bcb4` (v1.0.0).
This is an honest inventory of what exists in v1 before any v2 visual work.

## What is real in v1

- React 18 + Vite + TypeScript app, Tauri packaging config, offline service worker,
  persisted settings/missions/scenes, fa/en i18n with parity test.
- Three-choice home (Explore / Missions / Library) with onboarding and settings.
- Body/organ 3D scene: `src/scene/SceneEngine.ts`, `src/scene/bodyModel.ts`,
  `src/scene/Explore3D.tsx`. Procedural meshes for 18 atlas items, WebGL2 renderer
  with a WebGPU opt-in path, ACES tone mapping, bloom + FXAA + vignette post chain,
  LOD stub for organ spheres, instanced red blood cells, picking, labels, system
  filter, explode/x-ray/isolate/slice, guided tours, 2D fallback.
- Cell, DNA, genetics, physiology, ecology, evolution, microbiology, plants labs
  as lazy-loaded DOM/SVG modules with real content data and zod validators.
- Missions (30), quiz bank (315 questions), SRS flashcards, Free Lab, gallery,
  search/glossary, help, accessibility settings, weak-system quality tiers.

## Gaps found (shallow, stub-like or missing)

| Area | Gap | Files |
|---|---|---|
| Body graphics | Skin/limbs/organs are flat-colour primitives; no texture maps, no normal/roughness/AO maps, no SSS approximation beyond a single fresnel shell | `src/scene/bodyModel.ts`, `src/scene/materials.ts` |
| Lighting | Fixed hemi + 2 directionals; no shadows, no volumetric fog/light shafts, no per-scale grading | `src/scene/SceneEngine.ts` |
| Post | Bloom/FXAA/vignette only; DOF, grain, reflections/refraction, env probes absent | `src/scene/SceneEngine.ts` |
| Animation | Organs are static; only heart slight tilt + red-cell ring animation | `src/scene/bodyModel.ts` |
| Particles | One 260-instance red-cell ring; no ambient motes/cells/molecules | `src/scene/bodyModel.ts` |
| Organ detail | Atlas organs are one primitive each (sphere/box/capsule/cylinder) | `src/scene/bodyModel.ts` |
| Tissue / organelle scales | No dedicated tissue view; organelle detail is only inside the cell SVG panel | `src/features/cell/CellExplorer.tsx` |
| Labs visuals | All labs are flat DOM/SVG; no shared rich material/animation language, no WebGL in labs | `src/features/*` |
| UI space | Explore body controls panel is always open and can cover a large share of the canvas on mobile | `src/scene/Explore3D.tsx`, `src/styles.css` |
| Design tokens | Colors/spacing are partly inline in components; no typed token module, no elevation/typography scale | `src/design/tokens.css`, `src/styles.css` |
| Motion | Minimal hover/transition; no shared motion system or scene-transition system | `src/styles.css` |
| Runtime | Governor downgrades tier but does not rebuild body geometry/material resolution on tier change; no heap/texture-memory measurement | `src/scene/SceneEngine.ts` |
| Per-tier budgets | Only bundle/triangles/draw-calls coarse budgets; no per-tier frame/triangle/texture/heap/startup table | `src/features/quality/budgets.ts` |
| Content depth | Body/organ/tissue/cell/organelle records are sparse; depth mostly one-level plain text | `src/content/atlas.ts`, `src/content/cells.ts` |
| Evidence | Screenshot script is a long per-stage if-chain; no perf JSON artifact or CI upload | `scripts/screenshots.ts`, `.github/workflows/ci.yml` |

## Scientific honesty

- v1 content already carries honesty labels and sources; no science claims were
  added in this stage. No inflated counts or stub is marked done.
- Visual simplifications remain labelled `[Illustrative]` / `[Simplification]`
  in UI and reports.

## Baseline measurements

See `docs/perf/stage-40.json` for the real numbers produced by the new harness on
the container weak profile (Chromium SwiftShader software WebGL + 4x CPU throttle),
plus the committed baseline in `docs/stage-reports/stage-40.md`.
