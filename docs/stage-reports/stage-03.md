# Stage 03 — Design System, App Shell, i18n FA/EN & Onboarding (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 03 — Design System, App Shell, i18n FA/EN & Onboarding (Part B) |
| What changed | Self-hosted font subsets (Inter latin 48 KB + Vazirmatn arabic/latin 46+34 KB = 128 KB, OFL licences beside files); translated the component kit gallery; storage-full/blocked warning in settings; route live-region announcement and skip-to-content link; visual-diff tolerance 2% for cross-environment font antialiasing; added home/language unit tests and stronger hardening; regenerated reviewed screenshots. |
| Screenshots | `docs/screenshots/stage-03/home-fa-light.png`, `home-en-dark.png`, `onboarding-step2-fa.png`, `settings-rtl.png`, `kit-gallery.png` |
| Tests | `npm run test`: 11 files, 45 passed, 0 failed, 0 skipped. Playwright: 8 passed (onboarding fa/en, settings persistence, axe critical=0, three-choice home, visual desktop/mobile, smoke). Lint, typecheck, validate (104 i18n keys parity), build, bundle 66.1 KB gzip. |
| Performance | Font payload 128 KB (<180 KB budget); JS 66.1 KB gzip. Weak-profile emulation: 4x CPU throttle, headless Chromium 1260 Linux container — DOMContentLoaded 173 ms, wall 409 ms. |
| Science added | None in this stage. |
| Not tested | Real hardware GPU/mobile device; actual screen-reader software (axe + ARIA tests only); Tauri native build (config check only). |
| Blockers | None. Decision logged: self-hosted font subsets rather than runtime font CDN, preserving offline-first requirement. |
