# Stage 25 — Microbiology: Bacteria, Viruses, Fungi & the Microbiome (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 25 — Microbiology (Part B) |
| What changed | Added Fungi tab (seeded hyphae-network growth, leaf-litter decomposition to an empty/reset state, 5-stage mushroom life cycle, 3 sourced role cards) and Gut microbiome tab (fibre, antibiotics exposure and starting diversity sliders → bounded helpful-share/diversity toy with balanced/disturbed state and contextual notes). Extended zod validation in `microSchema` for fungus life-cycle order and wired it into `scripts/validate-content.ts`; added micro adaptive-density helper (`microLod`: potato 24 / low 48 / medium 80 / high+ 120 hyphae segments, role cards hidden on low tiers) with unit test; keyboard/SR mirrors via native sliders, text results, aria-live regions and labelled SVG; empty/loading/error/offline states verified (ErrorBoundary + Suspense skeleton + global offline banner + empty state). FA/EN copy complete. |
| Screenshots | `docs/screenshots/stage-25/bacteria-colony.png`, `virus-cycle.png`, `resistance-sim.png`, `microbiome-fa.png` |
| Tests | `npm run test`: 25 files, 138 passed, 0 failed, 0 skipped. Playwright micro suite: 4 passed (bacteria/virus, resistance, fa RTL, fungi/microbiome including empty state). Lint, format, typecheck, validate (693 i18n keys parity, 5 lifecycle steps), build, bundle (initial JS 89.9 KB gzip, micro chunk 8.2 KB gzip) pass. |
| Performance | SVG/DOM only. Hyphae segments capped by quality tier (24–120). No 5000-instance colony render (gap carried from Stage 24). |
| Science added | Fungal roles (decomposers, mycorrhizal partners, yeasts) `[Verified fact]` (OpenStax Biology 2e, OpenStax Microbiology); mushroom life cycle `[Simplification]`/`[Verified fact]`; gut microbiome balance labelled `[Simplification]` toy with `[Not medical advice]` notice. |
| Not tested | 4x CPU-throttled manual pass; real-device touch; screen-reader spoken pass. |
| Blockers | Science reviewer open. |

## QA notes

- Validators reject out-of-order fungus life cycle, duplicate shapes/ids and reversed doubling ranges (unit tests).
- Offline loading/error/empty coverage: lazy Suspense skeleton, ErrorBoundary around all Explore lab sections, global OfflineBanner, fossil/fungi empty states, and a clear reset action.
- All four FA/EN + light/dark surface combinations were not each screenshotted; EN light/dark + FA dark captured for this lab (honest gap).
