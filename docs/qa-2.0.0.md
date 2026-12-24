# Biovia 2.0.0 — Final QA matrix

Date: 2026-12-24 · Version: 2.0.0 · Evidence: unit `46 files / 235 passed`, Playwright
`85 tests in 24 files passed` (CI run 51545962040), `check:bundle` / `check:perf` /
`check:tauri` pass, release workflow run 51544489146 artifacts verified 9/9 checksums.

## Results

| Area | Checks | Evidence | Result |
|---|---|---|---|
| Beginner journey FA + EN | home → body → heart → cell → DNA timed, guided first journey | `tests/e2e/beginner.spec.ts` in CI e2e | PASS |
| Every scale / lab | body 3D, organ, tissue, cell, organelle, DNA/RNA/protein, genetics, physiology, ecology, evolution, micro, plants, Free Lab, Library, Quran-less no external AI | `tests/e2e/{explore,cell,dna,genetics,physiology,ecology,evolution,micro,plants,freelab,quiz,missions,search,help}.spec.ts` | PASS |
| Grades / themes | light + dark, high contrast, larger text, colorblind palette, Persian numerals | a11y + layout E2E, contrast tokens (Stage 61), screenshots FA/EN light/dark | PASS |
| Reduced motion | CSS animations/JS ambient clocks stop; information never motion-only | `tests/e2e/motion.spec.ts`, physiology reduced-motion E2E | PASS |
| Keyboard + screen-reader text | keyboard-only full journey, focus styles, SR labels, 3D text alternative | keyboard journey E2E, `tests/e2e/a11y*.spec.ts`, axe routes | PASS (human SR pass SKIP) |
| Offline | service worker shell, cache version, offline reload | `tests/e2e/offline.spec.ts`, bundle check offline shell | PASS |
| Weak profile | Chromium headless SwiftShader WebGL + 4x CPU throttle, 1280×900 | `docs/perf/stage-69.json`: high 0.8 fps (57,572 tris / 104 draws), potato 8.1 fps (14,540 tris / 26 draws), DCL 149 / 1595 ms | PASS (container lower bound; real GPU SKIP) |
| Bundle / perf gates | entry JS 113.7 KB gzip ≤ 145, lazy 477.9 KB, CSS 6.5 KB; perf gate on stage-62 numbers | `npm run check:bundle`, `npm run check:perf` in CI | PASS |
| Packaging | web zip + 5 unsigned desktop bundles (NSIS exe, MSI, DMG arm64, AppImage, deb) + `SHA256SUMS` | release workflow run 51544489146; checksums verified 9/9 via `sha256sum -c`; committed at `docs/release-checksums-2.0.0.txt` | PASS (unsigned; clean-VM install SKIP) |
| Release v2.0.0 | GitHub Release page + downloaded assets + checksums | https://github.com/khiyarusa/Biovia/releases/tag/v2.0.0 — 10 assets (web zip, 5 unsigned desktop bundles, 3 UNSIGNED notes, SHA256SUMS), downloaded and verified 9/9 with `sha256sum -c`; checksum copy at `docs/release-checksums-2.0.0.txt` | PASS |

## Counts

| Suite | Passed | Failed | Skipped |
|---|---|---|---|
| Unit (`npm run test`) | 235 (46 files) | 0 | 0 |
| Playwright E2E + visual (`npx playwright test`, CI run 51545962040) | 85 (24 files) | 0 | 0 |
| Perf gates (`check:bundle`, `check:perf`, `check:tauri`) | 3 | 0 | 0 |

## Skipped / not tested (honest gaps)

- Real-GPU / physical-device FPS (low-end phone/laptop): SKIP — software WebGL container is a lower bound.
- Human screen-reader pass (NVDA/VoiceOver): SKIP — automated keyboard/axe/labels pass only.
- Clean-VM install/upgrade on physical Windows/macOS/Linux desktops: SKIP — bundles built and checksum-verified, not installed here.
- Code signing: SKIP — no owner certificates; installers explicitly unsigned (`UNSIGNED-*.txt`, release notes).
- Independent human biology review: OPEN — sources/labels in data, human review awaits owner.

## Known limits / owner-only items

- Signing certificates for Windows/macOS desktop bundles (owner-supplied; never fake-signed).
- Real-device performance measurements on named weak hardware.
- Human biology review and human screen-reader pass.
- 3D visuals are procedural illustrative geometry (not licensed medical atlas); SVG/DOM labs are animated illustrations; zoom between scales is a cinematic section transition, not a continuous 3D morph.
