---
name: threejs-webgl
description: Three.js/WebGL2 scene engineering for Biovia: instancing, LOD, picking, labels, disposal, adaptive quality tiers.
---

# threejs-webgl

Three.js/WebGL2 scene engineering for Biovia: instancing, LOD, picking, labels, disposal, adaptive quality tiers.

## When to use

- Building or debugging any 3D scene (anatomy, cell, DNA, ecology, lab).
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- One engine core (src/engine); features never create raw renderers.
- InstancedMesh for anything repeated >20x: ribosomes, particles, organisms.
- Every geometry/material/texture registers disposal; route change frees GPU.
- Quality tiers Ultra/High/Medium/Low/Potato govern pixelRatio, particles, post, shadows.
- Labels are HTML overlay projected from 3D, decluttered by priority.

## Patterns

- Renderer: antialias on High+, pixelRatio=min(dpr, tier cap), powerPreference high-performance.
- Camera rig: orbit limits, zoom-to-cursor, focusOn with eased tween, touch pinch/pan.
- Picking: raycast against invisible proxy meshes for small parts; hover outline via emissive swap.
- Loading: draco/meshopt glTF, progress bar, procedural proxy fallback on failure.
- Context loss: listen webglcontextlost, overlay Restore, preserve app state.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Creating materials per frame / per particle (GC + shader recompile jank).
- Forgetting dispose -> GPU memory grows across navigations.
- Transparent sorting artifacts: set depthWrite false + renderOrder deliberately.
- Shadows everywhere: one shadow light max, tier-gated, tight frustum.

## Verification

- [ ] Draw calls + tris recorded per scene/tier
- [ ] 60fps High / >=30 Potato verified
- [ ] No leaks over 20 navigations
- [ ] Picking + keyboard mirror works
- [ ] Labels declutter, RTL text ok
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- threejs.org manual: instancing, LOD, disposal
- src/engine/quality.ts tier table
- Relevant stage file in `docs/stages/` (its §13 budgets and §14 screenshots bind).

## Workflow

1. Read the stage file section that invokes this skill; note its budgets.
2. Check existing code/data first — extend patterns, do not duplicate them.
3. Implement the smallest complete slice; test it before expanding.
4. Run unit + relevant E2E/visual tests locally; fix, do not skip.
5. Capture/inspect screenshots (FA + EN, light + dark where relevant).
6. Record evidence in PROGRESS.md: commit, CI link, measured numbers.
7. If blocked >20 minutes on one bug, note it and move to the next task.
8. Never claim done on your own word: pushed commit + green CI + evidence.
