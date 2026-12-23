# Stage 06 — Anatomy Atlas: Skeleton, Muscles & Organs (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 06 — Anatomy Atlas (Part A) |
| What changed | Data-driven atlas (`src/content/atlas.ts`): 18 hand-authored parts across skeleton (skull, spine, ribcage, pelvis, femur, humerus), muscles (pectorals, biceps, abdominals, quadriceps), organs (heart, lungs, liver, brain, kidneys, stomach, intestines) and skin; 7 body systems. Scene rebuilt from atlas data with pickable meshes, LOD organs, heart rim shell, skin silhouette. Systems filter (All + 7 systems) filters 3D meshes, labels and named part list. Part inspector shows plain name, scientific name, function, honesty label, fun fact, typical size range + label, difficulty tag, related parts (clickable), and collapsible source. Zod atlas schema + CI validation (required parts, duplicate IDs, dangling relations, size ranges, FA/EN completeness). New 3D part names use atlas FA/EN data. |
| Screenshots | `docs/screenshots/stage-06/explore-atlas-inspector-en.png`, `explore-atlas-skeleton-fa.png`, `system-filter-respiratory.png` |
| Tests | `npm run test`: 13 files, 58 passed, 0 failed, 0 skipped. Playwright: 12 passed (new atlas filter + inspector detail test; existing explore/onboarding/settings/a11y/visual/smoke). Lint, typecheck, validate (2 fixture entities, 18 atlas parts, 137 i18n keys parity), build, bundle: initial 75.0 KB gzip, lazy 3D 356.3 KB gzip. |
| Performance | Same container profile (4x CPU throttle + SwiftShader): measured at stage 04/05; atlas adds ~12 small procedural meshes. DCL 148 ms explore shell. Real iGPU `[Planned]`. |
| Science added | Plain-language organ/bone/muscle functions; sources recorded per item (OpenStax Anatomy & Physiology 2e, NIH MedlinePlus, Nemours KidsHealth). Labels: heart rate 60–100/min `[Verified fact]`; brain mass 1.3–1.5 kg `[Estimate]`; heart volume 600–1000 cm³ `[Estimate]`; kidney length 10–12 cm `[Estimate]`; skin area 1.5–2.0 m² `[Estimate]`; skeleton/muscle shapes are `[Illustrative]` not to scale. No diagnosis or treatment content. |
| Not tested | Medical accuracy review by a human biologist (source trail present, independent review open); real mobile performance; WebGPU atlas render. |
| Blockers | Science reviewer is still a creator decision. |
