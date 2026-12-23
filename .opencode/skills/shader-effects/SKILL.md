---
name: shader-effects
description: Custom GLSL/WGSL effects: tissue subsurface look, membrane fresnel, flow, pulse; tier-gated post-processing.
---

# shader-effects

Custom GLSL/WGSL effects: tissue subsurface look, membrane fresnel, flow, pulse; tier-gated post-processing.

## When to use

- Writing/modifying materials or post effects.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- Glossy but readable: effect serves identification, never obscures labels.
- Every effect declares min quality tier + cheap fallback.
- Uniforms updated per frame are few and documented; no per-frame compiles.
- Colorblind-safe: effect never the only encoding of meaning.

## Patterns

- Tissue: wrap lighting + fresnel rim + subtle noise, no true SSS cost.
- Membrane: fresnel + moving caustic-ish noise, alpha sorted carefully.
- Flow: scrolling dash/particle shader along vessel UVs, speed = sim value.
- Post: bloom threshold high, SMAA/FXAA by tier, vignette subtle; Potato: none.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Over-bloom washing labels/UI contrast.
- Shader compile jank on first use: warm up during loading.
- Precision issues on mobile GPUs: mediump where safe, test.

## Verification

- [ ] Tier fallbacks screenshot-compared
- [ ] No compile hitch after warmup
- [ ] Labels readable over effect
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- Book of Shaders
- three.js shader examples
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
