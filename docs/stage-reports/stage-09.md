# Stage 09 — Cell Explorer: Organelles, Membrane & Transport (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 09 — Cell Explorer (Part B) |
| What changed | Hardened cutaway view (nucleolus, cristae, thylakoid stacks shown when cutaway on), explicit zoom-to-organelle detail panel with zoom-out control, typical-size scale bar with units + Estimate label and separate "on-screen size Illustrative" badge, per-organelle misconception callout plus full Common mix-ups cards (4 hand-authored myths/facts), FA/EN copy complete, schema validator CI, additional E2E test. |
| Screenshots | `docs/screenshots/stage-09/cell-explorer-animal-en.png`, `cell-explorer-plant-fa.png`, `cell-transport-osmosis-en.png`, `cell-compare.png` |
| Tests | `npm run test`: 15 files, 71 passed, 0 failed, 0 skipped. Playwright cell suite: 4 passed. Lint, typecheck, validate (199 i18n keys parity), build, bundle pass. |
| Performance | Initial JS 84.8 KB gzip; SVG + CSS animations respect reduce-motion token. |
| Science added | Misconceptions corrected with labels and sources: plant cells have mitochondria `[Verified fact]` (OpenStax Biology 2e); glycolysis also makes ATP in cytoplasm `[Simplification]` (Alberts); bacteria have DNA without a nucleus `[Verified fact]`; typical animal cells lack a cell wall `[Verified fact]`. Scale labels `[Estimate]`/`[Illustrative]` shown in UI. |
| Not tested | Screen-reader traversal of every SVG organelle (named button list is the accessible mirror); real device touch; human science review. |
| Blockers | Science reviewer open. |
