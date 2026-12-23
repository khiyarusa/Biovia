# Stage 07 — Anatomy Atlas: Skeleton, Muscles & Organs (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 07 — Anatomy Atlas (Part B) |
| What changed | View controls behind More: explode slider, X-ray wireframe, fade-others, isolate selected part, slice-plane clipping via renderer clipping plane; guided tours data (`src/content/tours.ts`, zod validated) for Heart Journey (4 steps), Breath Path (3), Digestion Trip (4); tour runner panel with step progress, honesty label, source expander, Back/Next/Finish/Exit, auto-focus of each step's atlas part; translated FA/EN UI; tests for tours schema + E2E for tour and advanced controls; screenshots. |
| Screenshots | `docs/screenshots/stage-07/explore-atlas-inspector-en.png`, `explore-atlas-skeleton-fa.png`, `system-filter-respiratory.png`, `tour-heart-en.png`, `explode-xray-en.png`, `tour-digestion-fa.png` |
| Tests | `npm run test`: 14 files, 61 passed, 0 failed, 0 skipped. Playwright explore suite: 7 passed; full Playwright suite expected 15; lint, typecheck, validate (18 atlas parts, 3 tours, 150 i18n keys parity), build, bundle: initial 75.3 KB gzip, lazy 3D 358.4 KB gzip. |
| Performance | Container SwiftShader + 4x CPU remains slow (~1.4–2.7 fps); E2E uses Potato tier for interaction-heavy tests to avoid software-render frame stalls. Real integrated GPU `[Planned]`. |
| Science added | Tour claims: heart four chambers and right/left circulation `[Verified fact]`, capillary/oxygen step simplified `[Simplification]`; ribs lift during inhalation `[Verified fact]`; alveoli gas exchange `[Simplification]`; abdominal muscles support organs `[Verified fact]`; stomach acid/enzyme mixing `[Verified fact]`; liver nutrient processing `[Simplification]`; small/large intestine absorption `[Verified fact]`. Sources: OpenStax Anatomy & Physiology 2e. No medical advice. |
| Not tested | Real mobile touch gestures; slice plane on WebGPU backend (WebGL path only); human science review. |
| Blockers | Science reviewer decision open. |
