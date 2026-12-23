# Stage 04 — 3D Engine Core: Three.js, WebGPU Path & Adaptive Quality (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 04 — 3D Engine Core (Part A) |
| What changed | Lazy-loaded Three.js renderer (`src/scene/Explore3D.tsx` + `SceneEngine.ts`) with WebGL2 default and WebGPU opt-in attempt (`biovia:prefer-webgpu=1`) falling back gracefully to WebGL2; procedural body scene with translucent tissue capsule, glossy organs, heart fresnel rim, LOD organs, instanced blood cells; camera rig (orbit/pan/zoom/focus, pointer + keyboard, clamped bounds); raycasting picking; projected HTML labels; procedural loading progress via asset pipeline; quality-tier post stack (bloom/FXAA/vignette), pixel-ratio cap, disposal on unmount; 2D fallback with selectable SVG parts and clear explanation when WebGL2 is unavailable. |
| Screenshots | `docs/screenshots/stage-04/explore-body-desktop-en.png`, `explore-body-fa.png`, `fallback-2d.png`, `adaptive-quality-potato.png` |
| Tests | `npm run test`: 12 files, 54 passed, 0 failed, 0 skipped. Playwright: 11 passed (3 new explore tests: 3D render+pick+inspector, manual potato tier, WebGL fallback; 5 onboarding/settings/axe; 2 visual; smoke). Lint, typecheck, validate (118 i18n keys parity), build, bundle check: initial 74.6 KB gzip, lazy 3D 351.8 KB gzip. |
| Performance | Weak emulation: 4x CPU throttle + SwiftShader software WebGL in Linux container (no hardware GPU): ~1.4 fps at Medium, 2.7 fps at Potato; DCL 148 ms for `/#/explore` shell. This is a software-rasterizer lower bound, NOT a claim about real integrated GPUs; the FPS budget on real weak hardware remains `[Planned]` measurement and is recorded honestly as not met in this container. |
| Science added | Organ functions are plain-language summaries matching the fixture schema; each carries `[Verified fact]` in inspector with general anatomy references (to be expanded with full sources in stage 06). Size chips are illustrative/estimate labels. |
| Not tested | Real WebGPU hardware (opt-in path compiles into its own lazy chunk; only graceful fallback exercised); actual integrated-GPU FPS; glTF draco/meshopt decoding (no external models used — procedural fallback selected); deep zoom scenes (later stages). |
| Blockers | Hardware/weak-profile device still a creator decision. Decision logged: procedural geometry preferred for now; no third-party model licences introduced. |
