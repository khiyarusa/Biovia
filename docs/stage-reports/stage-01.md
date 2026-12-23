# Stage 01 — Foundation, Repo & Quality Gates (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 01 — Foundation, Repo & Quality Gates (Part B) |
| What changed | Added pure zoom-state model (body→DNA ladder, breadcrumbs, zoom in/out, crumb jump, screen-reader announcement); five-tier adaptive quality presets + hysteresis governor; loading/empty/error/offline state components; strict zod entity schema + CI content validator with duplicate/parent/size checks and FA/EN key parity check; i18n parity tests; stage protocol/ADR/report folders. |
| Screenshots | `docs/screenshots/stage-01/home-placeholder-desktop.png`, `home-placeholder-mobile.png` (FA RTL), `error-boundary.png` |
| Tests | `npm run test`: 8 files, 32 passed, 0 failed, 0 skipped. `npm run lint`, `typecheck`, `validate` (2 entities, 78 i18n keys parity), `build`, `check:bundle`, `check:tauri`: pass. Playwright e2e+visual: 3 passed locally; CI scoped to e2e/visual specs. |
| Performance | Production JS 61.7 KB gzip; 4x CPU throttle local Chromium headless DOMContentLoaded 169 ms (stage-00 shell). `pickInitialTier` degrades weak devices to low/potato before first render. |
| Science added | Fixture entity heart — `[Verified fact]` (pumps blood through the circulatory system; OpenStax Anatomy & Physiology); heart volume range 600–1000 cm³ `[Estimate]` (typical adult reference range). |
| Not tested | Full native Tauri compile/bundle; real mobile hardware; screen-reader NVDA/VoiceOver pass (DOM/ARIA tests only at this stage); content validator against future datasets until content stages add them. |
| Blockers | Creator decisions in PROGRESS §8 remain open; none block stage 01. Decision logged: core shell stays dark/light-ready and the placeholder home is replaced in stage 02 with the three canonical choices Explore / Missions / Library. |
