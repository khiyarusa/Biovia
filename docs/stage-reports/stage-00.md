# Stage 00 — Foundation, Repo & Quality Gates (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 00 — Foundation, Repo & Quality Gates (Part A) |
| What changed | Vite + React + strict TypeScript shell; Tauri 2 scaffold in `apps/desktop`; ESLint/Prettier/tsconfig path alias; zod env schema; safe local storage; seeded RNG; structured logger; error boundary; Vitest + Playwright + visual harness; content fixture validator; CI workflow with docs, quality, E2E, cross-platform build, and Tauri config check. |
| Screenshots | `docs/screenshots/stage-00/home-placeholder-desktop.png`, `home-placeholder-mobile.png` (FA), `error-boundary.png` |
| Tests | `npm run test`: 3 files, 9 passed, 0 failed, 0 skipped. `npx playwright test`: 3 passed (1 E2E, 2 visual). `npm run lint`, `typecheck`, `validate`, `check:tauri`: pass. |
| Performance | Production JS: 61.0 KB gzip (budget <250 KB). Weak-profile emulation: 4x CPU throttle via CDP, headless Chromium 1260 on Linux container; DOMContentLoaded 169 ms, wall 295 ms on the static shell. |
| Science added | None (fixture only: heart is an organ — `[Verified fact]`, general anatomy reference). |
| Not tested | Native Tauri bundle compilation (scaffold/config checked only; Rust toolchain absent in this environment); real Windows/macOS desktop runtime; keyboard/screen-reader pass deferred to stage 01/16. |
| Blockers | Creator decisions still open from PROGRESS §8: 3D asset strategy, minimum hardware target, science reviewer, licence, distribution channel. No stage-00 work blocked. |
