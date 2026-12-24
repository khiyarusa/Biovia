# Stage 69 — Final QA & Release 2.0 — Publish, PROGRESS Evidence, Handoff

## Stage evidence

| Field | Content |
|---|---|
| Stage | 69 — Final QA matrix, publish GitHub Release v2.0.0, PROGRESS evidence and handoff |
| What changed | Added `docs/qa-2.0.0.md` (final QA matrix with pass/fail/skip counts and honest gaps). Pushed annotated tag `v2.0.0` on commit `0121bc3`; release workflow run 51547086566 built web + 5 unsigned desktop bundles + `SHA256SUMS` and published GitHub Release `v2.0.0` (publish job success). Downloaded all 10 release assets, verified `sha256sum -c SHA256SUMS` 9/9 OK, committed the published `SHA256SUMS` at `docs/release-checksums-2.0.0.txt`, updated release notes/README/README.fa/user-guides/PROGRESS to published status, and logged the Stage 68 preview-vs-tag checksum correction in `docs/stage-reports/stage-68.md`. |
| Screenshots | `docs/screenshots/stage-69/` — home-en-dark, home-fa-light, body-high-en, body-potato-fa, cell-en, dna-fa (FA + EN, weak + high tiers) |
| Tests | CI run 51545962040 (Stage 68 HEAD): quality/lint/format/typecheck/validate/test/build/bundle/perf/tauri + e2e 85 passed + visual-qa all success. Final HEAD CI green verified after evidence commit. Local unit suite 46 files / 235 passed / 0 failed / 0 skipped; Playwright list 85 tests in 24 files; release workflow 51547086566 all 6 jobs success. |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU (`docs/perf/stage-69.json`): high 0.8 fps (57,572 tris / 104 draws, 13.6 MB heap), potato 8.1 fps (14,540 tris / 26 draws, 10.7 MB heap), DCL 149 / 1595 ms; entry JS 113.7 KB gzip, lazy 477.9 KB, CSS 6.5 KB; `check:perf` and `check:bundle` pass. |
| Science added | None in this stage; release notes/QA restate already-labelled content. |
| Not tested | Real-GPU/physical-device FPS; human screen-reader pass (NVDA/VoiceOver); clean-VM install/upgrade on physical Windows/macOS/Linux desktops; code signing (no owner certificates); independent human biology review. All logged in `docs/qa-2.0.0.md`. |
| Blockers | Owner-only: Windows/macOS signing certificates; real weak-hardware performance measurements; human biology review. Everything else shipped honestly unsigned/labelled. |

## Release evidence

- Release URL: https://github.com/khiyarusa/Biovia/releases/tag/v2.0.0 (published, not draft, not prerelease).
- Tag: `v2.0.0` → commit `0121bc3`; publish workflow run 51547086566 (all jobs success).
- Assets (10): `biovia-web-2.0.0.zip` (737 KB), `Biovia_2.0.0_x64-setup.exe` (2.5 MB),
  `Biovia_2.0.0_x64_en-US.msi` (3.4 MB), `Biovia_2.0.0_aarch64.dmg` (3.2 MB),
  `Biovia_2.0.0_amd64.AppImage` (84 MB), `Biovia_2.0.0_amd64.deb` (3.6 MB),
  `UNSIGNED-linux.txt`, `UNSIGNED-macos.txt`, `UNSIGNED-windows.txt`, `SHA256SUMS`.
- Checksum verification: downloaded all assets with `gh release download v2.0.0`; `sha256sum -c SHA256SUMS`
  returned 9/9 OK; final checksums committed at `docs/release-checksums-2.0.0.txt`.
- QA counts: unit 235/235 passed (46 files), Playwright 85/85 passed (24 files, CI run 51545962040),
  perf/tauri/bundle gates 3/3 passed; skips listed honestly in `docs/qa-2.0.0.md`.

## Handoff summary

- v2 combined huge update (stages 40–69) is complete, published as v2.0.0; version is 2.0.0
  single-source across package.json/package-lock/Cargo.toml/tauri.conf.json; `check:tauri` enforces it.
- Release automation: `.github/workflows/release.yml` builds web + unsigned Tauri bundles on
  Ubuntu/Windows/macOS on `workflow_dispatch` or `v*` tag pushes and publishes the release on tags.
- Known limits and owner-only items are listed in `docs/qa-2.0.0.md`, `docs/release-notes-2.0.0.md` and PROGRESS.md.
