# Stage 05 — 3D Engine Core: Three.js, WebGPU Path & Adaptive Quality (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 05 — 3D Engine Core (Part B) |
| What changed | Added explicit post-effect tier mapping (`postFlagsFor`) wired into the composer; settings `webgpuOptIn` toggle (opt-in only, falls back to WebGL2 and CPU-safe path); manual quality override and auto governor wired through settings; keyboard-focusable canvas with named control list + live keyboard hint; hardened tests (post ladder, WebGPU setting default, keyboard explore E2E); fallback and loading/error states verified. |
| Screenshots | `docs/screenshots/stage-05/explore-body-desktop-en.png`, `explore-body-fa.png`, `fallback-2d.png`, `adaptive-quality-potato.png` |
| Tests | `npm run test`: 12 files, 55 passed, 0 failed, 0 skipped. Playwright: 12 passed (explore render/pick/inspector, manual quality, WebGL fallback, keyboard focus, onboarding fa/en, settings, axe critical=0, visual, smoke). Lint, typecheck, validate (119 i18n keys parity), build, bundle check pass. |
| Performance | Same container profile as stage 04 (4x CPU throttle + SwiftShader software WebGL): 1.4 fps Medium / 2.7 fps Potato, DCL 148 ms. Real weak-hardware GPU profile `[Planned]` unmeasured — honest gap. |
| Science added | No new science claims; organ summaries remain labelled in inspector. |
| Not tested | Real WebGPU adapter path (only graceful fallback); integrated-GPU performance; glTF draco/meshopt real model loading; screen-reader announcement of every label projection (named list is the mirror). |
| Blockers | Weak-profile hardware target still a creator decision. |
