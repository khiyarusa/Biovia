# Stage 02 — Design System, App Shell, i18n FA/EN & Onboarding (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 02 — Design System, App Shell, i18n FA/EN & Onboarding (Part A) |
| What changed | Design tokens (`src/design/tokens.css`) for light/dark, comfortable/compact, reduced motion; component kit (Button, Card, Panel, Dialog, Toast, Slider, Toggle, Tabs, Tooltip, Progress) with `/__kit` dev gallery; app shell (TopBar, ModeRail, floating Inspector, StatusBar); three-choice home (Explore / Missions / Library); hash navigation; onboarding 3-step skippable/resumable; settings store with v0 migration, corrupt-storage recovery and persistence; settings panel (theme, density, language, reduce motion, Persian numerals, quality). |
| Screenshots | `docs/screenshots/stage-02/home-fa-light.png`, `home-en-dark.png`, `onboarding-step2-fa.png`, `settings-rtl.png`, `kit-gallery.png` |
| Tests | `npm run test`: 10 files, 43 passed, 0 failed, 0 skipped. Playwright: 8 passed (5 E2E incl. onboarding fa/en + settings persistence + axe critical 0; 2 visual; smoke). Lint, typecheck, validate (79 i18n keys parity), build, bundle 65.4 KB gzip. |
| Performance | Home shell JS 65.4 KB gzip. 4x CPU throttle local Chromium headless measured with `scripts/measure-perf.ts` (stage-00 shell 169 ms DOMContentLoaded; stage-02 shell re-measured in evidence log). |
| Science added | None in this stage. |
| Not tested | Font subset loading is scheduled for stage 03 (currently system font stack); real screen reader; 320px to 4K full sweep deferred to stage 03 hardening; prevented Zustand-style storage-full toast not yet surfaced. |
| Blockers | None for stage 02. Decision logged: stage text mentions Explore Body / Cell & DNA / Living World cards, while AGENTS.md requires at most three home choices Explore / Missions / Library; AGENTS wins — home cards are Explore / Missions / Library and settings live inside Library. |
