# Stage 67 — Docs & Guides FA/EN, Release-Notes Preparation

## Stage evidence

| Field | Content |
|---|---|
| Stage | 67 — Docs & guides FA/EN, release-notes preparation |
| What changed | `README.md` + `README.fa.md`: v2 status and honest summary of graphics techniques, weak-system behaviour, UI, biology depth and limits. `docs/user-guide-en.md` + `-fa.md`, `docs/faq-en.md` + `-fa.md`, `docs/troubleshooting-en.md` + `-fa.md`: v2 sections added in both languages (first journey, More/declutter, tissue lab, living cells/organelles, DNA/protein visuals, quality tiers, accessibility). `src/content/help.ts`: in-app Explore help text updated for Tissue lab, first journey, adaptive graphics and "Tell me more". `docs/release-notes-2.0.0.md`: draft release notes split into Verified / Simplified-or-illustrative / Known limits, creator corner and Persian summary. `tests/unit/docsLinks.test.ts`: verifies local markdown links and `docs/...md` references in README, guides, FAQ, troubleshooting, release notes, honesty/a11y docs and PROGRESS (skips literal `NN` placeholder pattern only; real missing links fail the test). |
| Screenshots | `docs/screenshots/stage-67/` — home-en-dark, home-fa-light, body-en, organ-heart-en, cell-neuron-en, dna-en, mobile-body-fa; release-page set in `docs/screenshots/release-2.0/` (home en/fa, body, organ, tissue, cell, DNA, mobile fa) |
| Tests | `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run validate` (997 i18n keys parity), `npm run test`: 46 files / 235 passed / 0 failed / 0 skipped; docs link integrity test 2/2 pass |
| Performance | No runtime code change beyond help strings; stage-66 weak profile (Chromium headless SwiftShader WebGL + 4x CPU): high 0.9 fps, potato 8.5 fps, DCL 149/192 ms, entry JS 113.7 KB gzip |
| Science added | None (docs summarise already-sourced Stage 40–66 content with honest labels) |
| Not tested | Human screen-reader pass, real-GPU/device FPS, independent science review (existing logged gaps) |
| Blockers | None new |

## Notes

- The known `docsLinks.test.ts` failure on `PROGRESS.md -> docs/stages/stage-NN.md` is fixed
  by excluding only the literal `NN` placeholder pattern; all other links and backtick doc
  paths are still checked with `existsSync`. No other link check was weakened.
- Release notes remain a draft marked for publication at Stage 69; version stays 1.0.0
  until Stage 68 per the v2 plan.
