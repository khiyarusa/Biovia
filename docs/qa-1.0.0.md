# Biovia 1.0.0 — Launch QA matrix

Date: 2026-12-23 · Build: release commit on `main` · Version: 1.0.0

| Check | Environment | Result | Evidence |
|---|---|---|---|
| Unit + content validation suite | Linux container, Node 22/24 | PASS — 34 files, 187 tests, 0 failed, 0 skipped | `npm run test`, `npm run validate` |
| Full Playwright E2E + visual suite | Chromium headless, preview build | PASS — 75 tests in 21 files (includes offline shell, search, quiz, freelab, a11y routes, perf diagnostics, visual baselines) | CI `e2e` job on release commit |
| Lint, format, typecheck, build, bundle budgets | CI quality job | PASS | CI `quality` job; entry JS 111.3 KB gzip ≤120; Explore3D 136.5 KB gzip ≤180; CSS 3.1 KB gzip ≤25 |
| Offline reload mid-flow | Chromium + service worker `biovia-shell-v1` | PASS | `tests/e2e/offline.spec.ts`; manual reload shows shell while offline |
| Data upgrade / migration | Synthetic v0 settings/missions/scenes fixtures + future/corrupt data | PASS | `tests/unit/migrations.test.ts`, store recovery tests |
| First run FA light + EN dark | Screenshots `docs/screenshots/stage-39/first-run-fa.png`, `about-v1.png`, `release-notes.png` | PASS (visual inspection pending by creator) | Stage 39 screenshots |
| Keyboard-only flow | Tab/Enter home → Library → Settings; axe critical 0 on 10 routes | PASS | `tests/e2e/a11y-routes.spec.ts` |
| Clean-VM Windows/macOS/Linux install matrix | Real VMs + Tauri installers | **NOT RUN** — no Rust/Cargo toolchain or signing certs in this container; installers not built | Recorded blocker in PROGRESS.md and release notes |
| Desktop upgrade test | Installed desktop build → new desktop build | **NOT RUN** — no desktop build available | Recorded blocker |
| Real weak iGPU FPS | Physical low-end device | **NOT RUN** — container uses SwiftShader software WebGL; scene diagnostics enforced instead | Stage 36/39 reports |
| Human science review | Biologist reviewer | **OPEN** — sources cited in data files; creator decision | PROGRESS blocker |

## Release assets
- `biovia-web-1.0.0.zip` (production `dist/` + `RELEASE_NOTES.md`), sha256 recorded in `docs/release-checksums-1.0.0.txt`.
- `SHA256SUMS` uploaded with the GitHub Release.
- Desktop installers are **not** in this release; if built later without certificates they must be labelled **unsigned**.
