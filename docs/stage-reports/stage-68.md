# Stage 68 — Release 2.0 Packaging — GitHub Actions Heavy Builds, Checksums

## Stage evidence

| Field | Content |
|---|---|
| Stage | 68 — Release 2.0 packaging: single-source version 2.0.0, GitHub Actions heavy builds, checksums |
| What changed | Version raised to 2.0.0 single-source across `package.json`, `package-lock.json`, `apps/desktop/src-tauri/Cargo.toml`, `apps/desktop/src-tauri/tauri.conf.json`; in-app Help release notes now show `RELEASE_NOTES_2_0` (2.0.0, FA/EN) and creator corner/top bar read 2.0.0. Added `.github/workflows/release.yml`: on `workflow_dispatch` or `v*` tags it builds the web bundle + unsigned Tauri desktop bundles on Ubuntu/Windows/macOS runners (`npx @tauri-apps/cli@^2 build` with per-OS bundle args), labels each desktop artifact `UNSIGNED-<platform>.txt`, flattens only installer files, generates a combined `SHA256SUMS`, uploads artifact `biovia-2.0.0-release`, and on tag pushes publishes the GitHub Release. Updated `CHANGELOG.md` and `docs/release-notes-2.0.0.md` with artifact names/checksums and honest unsigned + clean-VM gaps. First workflow draft uploaded unpacked AppDir contents via `bundle/**/*`; fixed to upload only `*.AppImage`, `*.deb`, `*.msi`, `*.exe`, `*.dmg` and `UNSIGNED-*.txt`, then re-ran cleanly. |
| Screenshots | `docs/screenshots/stage-68/` — home-en-dark, home-fa-light, body-high-en, body-potato-fa, cell-en, dna-fa (weak + high tier, FA + EN); packaging screenshots are not faked (no desktop GUI installed here) |
| Tests | Local: `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run validate` (997 keys parity), `npm run test` 46 files / 235 passed / 0 failed / 0 skipped, `npm run build`, `npm run check:bundle` (entry 113.7 KB gzip, lazy 477.9 KB), `npm run check:perf`, `npm run check:tauri` (version 2.0.0, 5 targets). CI on `e1bc7ed` run 51544489358: success. Release workflow run 51544489146: success (web + linux/windows/macos desktop + checksums). Downloaded `biovia-2.0.0-release` and verified `sha256sum -c SHA256SUMS`: 9/9 OK. |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU (`docs/perf/stage-68.json`): high 0.8 fps (57,572 tris / 104 draws), potato 7.0 fps (14,540 tris / 26 draws), DCL 153 / 1509 ms; entry JS 113.7 KB gzip, lazy 477.9 KB, CSS 6.5 KB. Runtime budgets unchanged and `check:perf` passed. Artifact sizes: web zip 737 KB, AppImage 84 MB, deb 3.6 MB, MSI 3.4 MB, NSIS exe 2.5 MB, DMG arm64 3.2 MB (download size growth allowed by plan). |
| Science added | None |
| Not tested | Clean-VM install/upgrade on physical Windows/macOS/Linux desktops; code signing (no certificates supplied — artifacts explicitly unsigned); real-GPU/device FPS; human screen-reader and science review (logged gaps) |
| Blockers | Signing certificates are owner-only; clean-VM install matrix needs real OS desktops — both logged honestly, no fake signing |

## Packaging evidence

- Release workflow run (main at `e1bc7ed`): https://github.com/khiyarusa/Biovia/actions/runs/51544489146 — success.
- Artifact `biovia-2.0.0-release` contents: `biovia-web-2.0.0.zip`, `Biovia_2.0.0_x64-setup.exe`,
  `Biovia_2.0.0_x64_en-US.msi`, `Biovia_2.0.0_aarch64.dmg`, `Biovia_2.0.0_amd64.AppImage`,
  `Biovia_2.0.0_amd64.deb`, `UNSIGNED-linux.txt`, `UNSIGNED-macos.txt`, `UNSIGNED-windows.txt`,
  `SHA256SUMS`.
- Checksums committed at `docs/release-checksums-2.0.0.txt`; verified locally against downloaded
  artifact files (9/9 OK). Web zip inspected: contains `index.html`, `assets/`, `fonts/`,
  `sw.js`-based build output and `RELEASE_NOTES.md`.
- Tag `v2.0.0` publication is deferred to Stage 69 as planned; pushing the tag triggers the
  publish job in the same workflow.

## Correction (Stage 69)

- Tag `v2.0.0` triggered a fresh release build (run 51547086566) whose installer bytes differ
  from the Stage 68 workflow_dispatch preview run 51544489146 due to build timestamps. The
  published release assets were verified 9/9 with `sha256sum -c`; `docs/release-checksums-2.0.0.txt`
  now holds the published-release `SHA256SUMS` (the preview checksums remain visible in run
  51544489146's artifact). Stage 68's original 9/9 verification of its own artifact was true and
  is not erased here.
