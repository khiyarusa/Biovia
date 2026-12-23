# Biovia v2 — Combined Huge Update Plan (Stages 40–69)

> Owner order (Amin, 2026-12-24): ONE combined huge update, auto-started the
> moment stages 00–39 were verified complete (pushed + CI green + PROGRESS
> evidence; v1.0.0 released). This document is the contract. The building
> agent writes and builds everything; the supervisor only writes docs/stages/
> prompts and supervises. Heavy builds run on GitHub Actions.

## 0. What this update is — and is not

- It IS: a graphics-first mega-update aiming as close as realistically
  possible to GTA VI-level **graphics only**, interwoven with a spacious
  uncluttered UI redesign, a tidier/cleaner product, a lighter/faster
  runtime, stronger biology depth hidden until needed, lively animated UI
  everywhere, a beautiful professional design system, beginner clarity,
  full Persian/English (RTL/LTR), and accessibility.
- It is NOT: gameplay. Do not add game mechanics, enemies, combat, scoring
  loops, or game progression. Biovia stays a biology lab. Missions/quizzes
  that already exist may be polished, never turned into a game.
- Download/install size may grow — size is NOT a constraint. Visual quality
  and lightness at runtime are the constraints.
- No inflated numbers, no stubs, no placeholder scenes passed off as done.
  Every count in UI/docs must be backed by real hand-authored records.

## 1. Graphics ambition (every scene, every scale)

Scales: body → organ → tissue → cell → organelle → DNA/RNA/protein, plus
microbes, plants, ecology, evolution, physiology labs. At every scale:

- Photorealistic-leaning PBR materials (albedo/normal/roughness/metalness/
  AO maps, procedural detail where assets are unavailable — never flat
  untextured primitives presented as final).
- Volumetric lighting and fog, god-ray style light shafts where apt,
  soft shadows, HDR tone mapping, cinematic color grading per scale.
- Subsurface scattering (or a convincing approximation) for skin, tissue,
  organs, translucent membranes; refraction for fluids/vesicles/eyes;
  ray-traced-style reflections where feasible (SSR / env probes / planar
  reflections chosen per tier — label the technique honestly in reports).
- High-density instanced particles/cells/molecules (blood cells, cilia,
  ribosomes, pollen, plankton…) with GPU instancing, never per-instance
  draw calls.
- Detailed custom shaders: membrane shimmer, cytoplasm flow, DNA glow,
  neuron pulses, heartbeat deformation, breathing, peristalsis, flagella.
- Cinematic depth of field, motion smoothing, animated camera journeys
  between scales (continuous zoom feel), lush colorful living environments.
- Animated everything: idle life in every scene (drift, pulse, flow,
  shimmer), purposeful transitions, no dead static screens.
- Honesty: stylized scale/simplifications keep their labels in FA + EN UI
  copy. Beauty never licenses false science.

## 2. Optimization — extremely light, no pressure on the system

Everyone must be able to enjoy it, including weak systems:

- Adaptive quality tiers (potato/low/medium/high/ultra) auto-detected and
  user-overridable; runtime auto-degrade on sustained frame-time breach,
  auto-recover when headroom returns; never a slideshow, never a crash.
- LOD chains, instancing, frustum/occlusion culling, texture atlases and
  compression, geometry compression, shader variant discipline.
- Streaming/lazy loading per scale and per lab; nothing heavy loads before
  it is needed; code-split routes; asset prefetch only on idle + intent.
- Explicit budgets per tier: frame time, draw calls, triangles, texture
  memory, JS heap, startup time, CPU/GPU/battery guidance — recorded in
  stage reports and enforced by perf gates/tests in CI (stage 63).
- Weak-system mode is a first-class, beautiful mode (art-directed
  simplification), not a broken-looking fallback.
- Heavy builds/tests/screenshot matrices run on GitHub Actions, not on the
  build box. Pause rendering when tab hidden / scene off-screen; respect
  battery saver signals where the platform exposes them.

## 3. Spacious, tidy, animated UI + design system

- Spacious redesign: generous breathing room, main scene/canvas dominant
  (target ≥75% of viewport in explore views), floating/contextual panels
  only when needed, nothing crowded, no duplicate controls, no jargon.
- Professional design system 2.0: tokens (color, typography, spacing,
  radius, elevation, motion), components, dark/light themes, high-contrast
  and colorblind-safe variants carried forward from v1.
- Lively animated UI everywhere: every button, panel, transition,
  hover/press/focus state, loading and scene change has purposeful active
  graphic animation/micro-interaction (transform/opacity-first, 60fps,
  no layout thrash). Reduced-motion option fully respected: with it on,
  non-essential animation stops, information never depends on motion.
- Beginner clarity: home/first screen max 3 main choices; guided first
  success in minutes; plain language FA/EN; advanced depth hidden until
  needed (progressive disclosure) so power never overwhelms beginners.
- Full fa/en parity including RTL/LTR correctness in every new surface;
  i18n key parity test must stay green.
- Accessibility: full keyboard navigation, visible focus, screen-reader
  labels/live regions, contrast ratios, reduced motion, larger text,
  text alternative for every 3D-only fact.

## 4. Biology depth (stronger, hidden until needed)

- Deepen hand-authored content at body/organ/tissue/cell/organelle/DNA and
  in genetics, physiology, microbiology, ecology, evolution, plants.
- Honest labels (`[Verified fact]`, `[Simplification]`, `[Illustrative]`,
  `[Estimate]`, `[Not medical advice]`) stay in the data model and UI.
- Depth is layered: one plain sentence first, "tell me more" reveals the
  expert layer. Validators in CI reject unsourced/inflated content.

## 5. Stage map (40–69, small stages, in order)

| Stage | Title |
|---|---|
| 40 | Truth audit, visual/perf baseline, budgets & screenshot harness |
| 41 | Design system 2.0 — tokens, typography, color, elevation, themes |
| 42 | Spacious shell redesign — canvas-dominant, floating panels, ≤3 home choices |
| 43 | Animated UI system — micro-interactions, transitions, reduced motion |
| 44 | Graphics engine core — tiers, adaptive quality, LOD, instancing budgets |
| 45 | PBR materials & texture pipeline |
| 46 | Lighting — volumetric, fog, HDR tone mapping, soft shadows |
| 47 | Post-processing — DOF, bloom, AA, reflections/refraction |
| 48 | Particles & instanced life — cells, molecules, ambient motion |
| 49 | Body scale — skin SSS, anatomy detail, living idle |
| 50 | Organ scale — heart, brain, lungs, liver, kidney detail |
| 51 | Tissue scale — epithelium, muscle, nerve, blood, bone |
| 52 | Cell scale — membrane, cytoplasm, cytoskeleton |
| 53 | Organelle scale — mitochondria, nucleus, ER, Golgi, lysosome |
| 54 | DNA/RNA/protein — helix, transcription, translation visuals |
| 55 | Microbes, plants, ecology, evolution — scene graphics refresh |
| 56 | Physiology labs — circulation, neurons, digestion, immunity visuals |
| 57 | Biology depth I — body/organ/tissue hand-authored expansion |
| 58 | Biology depth II — cell/organelle/DNA hand-authored expansion |
| 59 | Biology depth III — genetics/physiology/micro/ecology + honesty audit |
| 60 | Beginner clarity — guided first success, progressive disclosure, plain language |
| 61 | i18n RTL/LTR full audit + accessibility hardening |
| 62 | Runtime lightness — startup, memory, CPU/GPU/battery, streaming |
| 63 | Perf gates + visual QA in CI — budgets enforced, screenshot regression |
| 64 | Animation everywhere — scene journeys, living idle, loading states |
| 65 | Responsive & input — touch/mouse/keyboard, weak-device matrix |
| 66 | Bug bash & declutter — remove clutter, duplicates, jargon; polish |
| 67 | Docs & guides FA/EN, release-notes preparation |
| 68 | Release 2.0 packaging — GitHub Actions heavy builds, checksums |
| 69 | Final QA & Release 2.0 — publish, PROGRESS evidence, handoff |

Each stage has its own contract file `docs/stages/stage-NN.md`. Do stages
strictly in order; do not leapfrog to prettier work.

Per-tier budgets (Stage 40): `docs/budgets-v2.md` and `src/features/quality/budgets.ts`.

## 6. Rules that never move

1. A stage is done ONLY with: pushed commit(s) on `main` + CI green on
   HEAD + PROGRESS.md evidence + a stage report
   (`docs/stage-reports/stage-NN.md`) with screenshots and perf numbers.
   The agent's own claim is never evidence.
2. If CI on HEAD is red: fix CI first, before any new stage work. Read the
   failed log, fix, push, verify green.
3. Anti-overthinking: short reasoning, small steps, act now. Stuck on one
   bug >20 minutes: note it in PROGRESS.md, take the listed fallback or
   next task, return later. Never circle silently.
4. Never wait for approval inside this plan. Stop only for: a needed
   secret/account only the owner can supply, an irreversible choice, or a
   direction change. Record blockers honestly; keep other work moving.
5. Every stage: fa/en parity, RTL/LTR check, keyboard/SR check,
   reduced-motion check, weak-tier check, loading/empty/error/offline
   states for new surfaces, screenshots in `docs/screenshots/stage-NN/`.
6. No gameplay additions. No inflated counts. No stubs marked done.
7. Commit messages name the stage: `Stage NN: <what + evidence>`.
8. Version becomes 2.0.0 only at stages 68–69; until then keep 1.0.0
   versioning honest (pre-release notes may say "2.0 in progress").
