---
name: webgpu
description: WebGPU opt-in path with safe fallback to WebGL2; capability probing and driver quirks.
---

# webgpu

WebGPU opt-in path with safe fallback to WebGL2; capability probing and driver quirks.

## When to use

- Touching renderer creation, compute particles, or backend selection.
- Read this skill before starting the relevant stage task; re-read after compaction.

## Principles

- WebGL2 is the reliable default; WebGPU is enhancement, never requirement.
- Probe: adapter + device + 1 test frame before committing; remember failures.
- Same scene code both backends; backend differences isolated in engine.
- Compute shaders only where fallback CPU/instanced path exists.

## Patterns

- navigator.gpu?.requestAdapter() with timeout; catch all, fall back silently + log.
- Feature-detect limits (maxBufferSize etc.), clamp particle counts.
- Diagnostics screen shows backend + reason for fallback.

## Biovia specifics

- Persian (RTL) + English always; beginner-first, max 3 primary choices on home screens.
- Honest labels: toy models, stylized scale, and simplifications stated in UI copy.
- Weak systems matter: define Potato-tier behavior for anything visual or simulated.
- Hand-authored content over generated filler; validators fail CI on bad data.

## Pitfalls

- Assuming WebGPU present = working (broken drivers, blocklists).
- WGSL/GLSL divergence in custom shaders: keep shader surface small.
- Blocking first paint on adapter request: timebox 1s.

## Verification

- [ ] Fallback tested by forcing failure
- [ ] Diagnostics accurate
- [ ] No visual regression vs WebGL2 snapshots
- [ ] Lint, typecheck, unit, E2E, visual suites green in CI (pushed commit link).
- [ ] Screenshots inspected visually, FA + EN where layout differs.

## References

- webgpufundamentals.org
- Three.js WebGPURenderer docs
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
