# Stage 66 — Bug Bash & Declutter

## Stage evidence

| Field | Content |
|---|---|
| Stage | 66 — Systematic bug bash, declutter of 3D controls, Persian numeral fix, polish audit |
| What changed | `Explore3D.tsx`: removed duplicate gesture-hint copy (kept one visible plain hint, removed SR-only duplicate); moved the 7-button body-system filter row into the existing "More" view-controls panel so the default floating panel is less crowded while parts chips remain immediately usable for keyboard/beginner. `BloodLab.tsx`: blood count ranges now pass through `formatNumber` so the Persian-numerals setting actually applies (bug fix). `tests/e2e/explore.spec.ts`: system-filter E2E opens More first. Stage 66 before/after declutter shots use stage-65 `body-high-en` / `mobile-body-fa` as before and new captures as after. |
| Screenshots | `docs/screenshots/stage-66/` — before-explore-desktop-en, before-explore-mobile-fa, after-explore-desktop-en, after-explore-mobile-fa, after-cell-en, after-dna-fa, home en/fa, body high/potato |
| Tests | Full unit suite 45 files / 233 passed; lint, typecheck, format, validate, build, check:bundle, check:perf pass; E2E in CI (all suites + visual-qa) |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.9 fps (57,572 tris / 104 draws), potato 8.5 fps (14,540 tris / 26 draws), DCL 149/192 ms. Entry 113.7 KB gzip, lazy 477.5 KB gzip |
| Science added | None |
| Not tested | Physical device matrix and human screen-reader pass (logged gaps); independent science review (open blocker) |
| Blockers | None new |

## Bug list (fixed / logged)

| # | Finding | Status |
|---|---|---|
| 1 | Duplicate gesture hint rendered twice (SR-only + visible) in 3D panel | Fixed |
| 2 | Default 3D floating panel crowded with 8 system-filter buttons + parts chips | Fixed — system filter moved into More (progressive disclosure) |
| 3 | Persian-numerals setting did not apply to blood cell count ranges (used raw `toLocaleString`) | Fixed via `formatNumber` |
| 4 | E2E system-filter test needed More panel after declutter | Fixed test |
| 5 | Real-device (phone/desktop GPU) FPS unmeasured; SwiftShader container lower bound only | Logged gap |
| 6 | Independent human biology review not performed | Logged open blocker |
| 7 | Desktop Tauri installers unbuilt/unsigned (no Rust/certs in container) | Logged blocker (Stages 38–39) |
| 8 | Human screen-reader pass (NVDA/VoiceOver) not performed | Logged gap |
| 9 | Visual QA is manifest-based human review, not pixel-threshold diff | Logged honest limit (Stage 63) |
| 10 | 3D zoom across scales is section transition, not continuous 3D morph | Logged honest limit (Stage 64) |

## Declutter & polish audit

- Spacing/alignment: floating controls and inspectors share token spacing; mobile
  sheets aligned full-width with rounded top.
- Typography/color: tokenized type scale, contrast ≥6.0 verified Stage 61; no raw
  hex in component CSS (designTokens test passes).
- Motion timing: shared `--motion-fast/normal/slow` + spring tokens; reduced
  motion stops all CSS keyframes and JS ambient clocks.
- Dead UI check: grep of shipped surfaces found no TODO/stub/placeholder copy
  (only `missions.todo` = "To do" and `search.placeholder`).
