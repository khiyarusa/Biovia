# Stage 32 — Free Lab, Gallery & Creator Corner (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 32 — Free Lab, Gallery & Creator Corner (Part A) |
| What changed | Library now includes Free lab and Gallery views (lazy Library chunk, hidden from home so the three home choices stay untouched). Free Lab spawns 12 catalogue items (cells, organelles, organisms, body parts), selects items by SVG click or accessible item list, tweaks scale/position/colour with sliders/colour input, removes items, renames/reset scenes, saves locally, exports scene PNG + JSON, and generates a share card (scene card SVG → PNG download, EN/FA caption copy + caption download, no social integration). Gallery lists saved scenes from versioned local storage with backup recovery, rename, confirmed delete, PNG/JSON export and empty state. Zod scene validator enforces bounds/colour/max 40 items; pure scene helpers in `src/sim/freelab.ts`. FA/EN copy. |
| Screenshots | `docs/screenshots/stage-32/free-lab.png`, `gallery.png` (`creator-corner-fa.png` belongs to Stage 33's creator corner scope and is produced there). |
| Tests | `npm run test`: 30 files, 169 passed, 0 failed, 0 skipped. Playwright freelab suite: 3 passed (create/save/reload/export PNG+JSON, gallery rename/delete/share card caption+PNG, fa RTL). Lint, format, typecheck, validate (911 i18n keys parity), build, bundle (initial JS 108.6 KB gzip; LibraryPage 18.7 KB gzip), tauri check pass. |
| Performance | SVG/DOM only; PNG export uses an off-DOM 640×480 canvas; scene item cap 40. No 4x-throttle manual measurement. |
| Science added | Free Lab items reuse existing labelled organism/cell names; scene canvas labelled `[Illustrative]` toy, not to scale. |
| Not tested | 4x CPU-throttled manual walkthrough; clipboard permission path in headless browser (copy failure fallback string only); screen-reader spoken pass. |
| Blockers | Science reviewer open. |

## Handoff

- Saved scenes live in `biovia:scenes` with envelope `{version: 1, scenes: [...]}`; backup stored at `biovia:scenes:backup` on corrupt/future data.
- Stage 33 will add the Creator corner + curated presets gallery and hardening (tier LOD, states, a11y pass) on top of these views.
