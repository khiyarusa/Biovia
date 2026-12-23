# Stage 38 — Release 1.0: Packaging, Installers, Docs & Launch QA (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 38 — Release 1.0 Packaging, Docs & Launch QA (Part A) |
| What changed | Version bumped to 1.0.0 single-source (package.json, package-lock, Cargo.toml, tauri.conf.json); Tauri bundle metadata + targets configured for NSIS/MSI (Windows), DMG (macOS), AppImage+deb (Linux) with generated PNG icons (32/128/256/512), ICO and ICNS, publisher/copyright/category/descriptions; `check-tauri` in CI now enforces version parity (package/Cargo/Tauri), all five bundle targets, icon existence and metadata fields. Added in-app Help view in Library with bilingual user guide, FAQ, troubleshooting and 1.0.0 release notes; added repo docs `docs/user-guide-en/fa.md`, `docs/faq-en/fa.md`, `docs/troubleshooting-en/fa.md`, `docs/release-notes-1.0.0.md`, `CHANGELOG.md`. |
| Screenshots | `docs/screenshots/stage-38/first-run-fa.png`, `about-v1.png`, `release-notes.png`. `installer-windows.png` is NOT produced because no Windows installer was built in this environment (no Rust/Cargo toolchain); recorded as blocker rather than faking a screenshot. |
| Tests | `npm run test`: 34 files, 187 passed, 0 failed, 0 skipped. Playwright help suite: 2 passed (help guide/FAQ/troubleshooting/release notes; creator corner 1.0.0 + Persian RTL help). Lint, format, typecheck, validate (964 i18n keys parity), build, bundle (initial JS 111.3 KB gzip; LibraryPage 24.8 KB gzip), check:tauri (1.0.0, 5 targets) pass. |
| Performance | Entry JS 111.3 KB gzip (≤120 budget); Explore3D 136.5 KB gzip; CSS 3.1 KB gzip. |
| Science added | No new claims; docs restate honesty labels and known limits. |
| Not tested | Building/running Tauri desktop installers on Windows/macOS/Linux (toolchain absent in container); signing certificates; clean-VM installs. |
| Blockers | **Desktop installers not built/signed here** — needs a machine with Rust/Tauri toolchain and signing certificates. Web build and all tests pass. |

## Notes

- Release notes explicitly label desktop installers as not built/unsigned in this environment.
- Next stage publishes the release with the web build artifact and checksums (no fake desktop installers).
