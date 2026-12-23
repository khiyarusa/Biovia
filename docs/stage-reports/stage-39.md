# Stage 39 — Release 1.0: Packaging, Installers, Docs & Launch QA (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 39 — Release 1.0 Packaging & Launch QA (Part B) |
| What changed | Final QA matrix recorded in `docs/qa-1.0.0.md` (web suite 75 Playwright tests / 34 unit files 187 tests, offline shell, migration upgrade fixtures, keyboard/axe, bundle budgets); built the 1.0.0 web bundle (`biovia-web-1.0.0.zip` + `SHA256SUMS` with SHA-256 in `docs/release-checksums-1.0.0.txt`) and published GitHub Release `v1.0.0` with release notes explicitly labelling desktop installers as not built/unsigned here (no Rust toolchain or certificates). Stage 39 screenshots captured. |
| Screenshots | `docs/screenshots/stage-39/first-run-fa.png`, `about-v1.png`, `release-notes.png`. `installer-windows.png` intentionally not faked (no installer built). |
| Tests | `npm run test`: 34 files, 187 passed, 0 failed, 0 skipped. Full Playwright suite: 75 tests in 21 files (CI e2e job on release commit). Lint, format, typecheck, validate (964 i18n keys parity), build, bundle (initial JS 111.3 KB gzip; Explore3D 136.5 KB gzip; CSS 3.1 KB gzip; offline shell `biovia-shell-v1`), check:tauri (1.0.0, 5 targets) pass. |
| Performance | Web release: entry JS 111.3 KB gzip, Explore3D 136.5 KB gzip, CSS 3.1 KB gzip; scene diagnostics verified under 200k triangles / 400 draws in Playwright; real low-end GPU FPS remains unmeasured (SwiftShader container only). |
| Science added | No new claims; release notes restate verified, simplified and limited items. |
| Not tested | Clean-VM installer matrix, desktop upgrade installs, signed binaries, real weak hardware FPS, human science review. |
| Blockers | Desktop installers not built/signed (no Rust/Cargo/signing certs in container); science reviewer and real low-end device remain open as listed in `docs/qa-1.0.0.md` and release notes. |

## Release evidence

- GitHub Release: `https://github.com/khiyarusa/Biovia/releases/tag/v1.0.0`
- Assets: `biovia-web-1.0.0.zip`, `SHA256SUMS`; checksum copied to `docs/release-checksums-1.0.0.txt`.
- Release notes: `docs/release-notes-1.0.0.md` (EN + FA summary, verified/simplified/known limits, unsigned desktop statement).
