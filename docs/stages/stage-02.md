# Stage 02 — 3D Engine Core: Three.js, WebGPU Path & Adaptive Quality

> Biovia — a playful, deep, honest biology lab. Childishly simple to start,
> powerful enough to explore for hours. Persian (RTL) + English, local-first,
> glossy 3D that still runs on weak systems. This stage file is the contract:
> build exactly this, prove it with the evidence listed, then move on.

## 1. Goal

One reusable, glossy, fast 3D core for anatomy/cell/DNA/ecology: instancing, LOD, post-processing
budget, picking, camera rig, and adaptive quality that keeps weak systems smooth without looking
crude.

### Why this stage matters

- It is one link in a chain: later stages assume this stage's contracts,
  data shapes, and quality bars hold. Shortcuts here compound.
- A beginner must succeed without a manual. If a step needs explaining
  in chat, the UI — not the user — is wrong; fix the UI in this stage.
- Honesty rule: never inflate counts, never claim accuracy the model
  does not have. Label toy models, stylized scale, and simplifications
  in the UI copy itself (FA + EN), not only in code comments.
- Depth rule: hand-authored content beats generated filler. Fewer,
  correct, well-written records beat thousands of shallow ones.

## 2. Prerequisites & inputs

- Stages 00-01.
- Read before coding: `README.md`, master plan, previous stage file,
  `PROGRESS.md`, and every skill in `.opencode/skills/` relevant below.
- Check the actual repo/server state first. Never trust a previous
  agent's claim that something is done; verify commit + CI + files.
- Thinking: brief. Small steps. If stuck on one bug >20 minutes,
  note it in PROGRESS.md, move to the next task, return later.

### Relevant skills (read first)

- `.opencode/skills/threejs-webgl/SKILL.md`
- `.opencode/skills/webgpu/SKILL.md`
- `.opencode/skills/shader-effects/SKILL.md`
- `.opencode/skills/performance-budgets/SKILL.md`
- `.opencode/skills/visual-regression/SKILL.md`

## 3. Scope — in

- Renderer abstraction: WebGL2 default, WebGPU opt-in where available, graceful fallback
- Scene manager, camera rig (orbit/pan/zoom/focus), raycast picking, labels (HTML overlay + leader lines)
- InstancedMesh pools, merged geometry, LOD, frustum culling, texture atlas
- Materials: PBR-ish glossy, subsurface-look shader for tissue, fresnel rim
- Post: bloom/FXAA-or-SMAA/vignette, each toggleable by quality tier
- Adaptive quality: FPS governor tiers Ultra/High/Medium/Low/Potato, manual override
- Asset pipeline: glTF draco/meshopt, procedural fallback geometry, loading progress

## 4. Scope — out (do not build now)

- Final anatomy/cell models (stages 03-04 use this core)
- Physics engine — custom light sims only
- Drive-by refactors of unrelated stages. File an issue/note instead.
- New dependencies without an ADR note: why, size, license, alternative.

## 5. Tasks (in order, small commits)

1. Task 1: Renderer abstraction: WebGL2 default, WebGPU opt-in where available, graceful fallback
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
2. Task 2: Scene manager, camera rig (orbit/pan/zoom/focus), raycast picking, labels (HTML overlay + leader lines)
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
3. Task 3: InstancedMesh pools, merged geometry, LOD, frustum culling, texture atlas
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
4. Task 4: Materials: PBR-ish glossy, subsurface-look shader for tissue, fresnel rim
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
5. Task 5: Post: bloom/FXAA-or-SMAA/vignette, each toggleable by quality tier
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
6. Task 6: Adaptive quality: FPS governor tiers Ultra/High/Medium/Low/Potato, manual override
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
7. Task 7: Asset pipeline: glTF draco/meshopt, procedural fallback geometry, loading progress
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
8. Wire FA + EN copy for every new string; no hard-coded UI text.
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
9. Add/extend data validators so bad content fails CI, not runtime.
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
10. Implement loading, empty, error, and offline states for every new surface.
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
11. Keyboard + screen-reader mirror for every pointer/3D interaction.
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
12. Adaptive-quality behavior: define what each tier changes in this stage.
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.
13. Update PROGRESS.md with evidence links as tasks complete, not at the end.
   - Done when: implemented, typed, lint-clean, covered by a test
     below, and visible in a screenshot or E2E run from this stage.

### Implementation notes

- Pure logic (sims, genetics, scoring) lives outside React, in `src/sim/`
  or `src/lib/`, deterministic with seeded RNG, unit-tested without DOM.
- React components stay thin: state in stores/hooks, rendering declarative,
  no simulation math inside JSX, no `any`, no unchecked casts.
- Every GPU resource registers disposal. Every listener/timer cleans up.
  Route change must not leak memory across 20 navigations (test it).
- Copy tone: warm, plain, precise. Short sentences. Explain the *why*
  behind a fact; a curious 12-year-old and a biology teacher both nod.
- Numbers in UI come from data/sim, never typed into JSX by hand.

## 6. Files to create / modify

| Path | Purpose |
|---|---|
| `src/engine/renderer.ts` | createRenderer(), capability probe, context-loss recovery |
| `src/engine/scene.ts` | scene graph helpers, disposal registry (no GPU leaks) |
| `src/engine/camera.ts` | rig, focusOn(object), tween, limits, touch gestures |
| `src/engine/picking.ts` | raycast, hover highlight, click select, keyboard cycle |
| `src/engine/labels.ts` | project 3D->2D, occlusion fade, collision declutter |
| `src/engine/quality.ts` | tier definitions, governor, persisted override |
| `src/engine/materials/` | tissue,membrane,bone,glass,emissive shaders |
| `src/engine/assets.ts` | loader cache, abort, progress, fallback mesh |
| `src/features/engine-demo/` | dev-only demo: 10k instanced spheres + labeled organ proxy |
| `src/i18n/fa.json`, `src/i18n/en.json` | all new strings, key parity |
| `PROGRESS.md` | stage evidence, blockers, decisions |

Rules: no file >600 lines without splitting; colocate tests; export
public API via index only where it reduces coupling, not by ritual.

## 7. Data & content

- Quality tier table in code + docs; every effect declares min tier
- Capability report object logged + shown in Settings>Diagnostics
- Schema-validate at build/CI (`scripts/validate-content.ts`).
- IDs are stable forever; renaming an ID is a migration, not an edit.
- Cite sources in data comments for physiological/ecological ranges.
- FA copy is written, not machine-translated-and-shipped; EN reviewed too.

## 8. UI / UX specification

- Demo route shows FPS, draw calls, tris, tier, renderer backend
- Quality picker with plain-language descriptions FA/EN
- Labels readable, never overlap primary object center
- Canvas/content area is the hero (>=70% of viewport on desktop);
  panels float, collapse, and never trap the user.
- Home/primary screens: max 3 primary choices. Advanced controls
  hide behind a clearly labeled 'More / بیشتر' until needed.
- Every icon has a text label. Every color coding has a second cue
  (shape, letter, icon, or pattern) for colorblind users.
- Touch targets >=44px; text >=14px body; contrast AA minimum.
- Dark + light, comfortable + compact density, FA RTL + EN LTR:
  all four combinations screenshot-tested, not assumed.

## 9. Interactions

- Drag orbit, wheel zoom to cursor, pinch, two-finger pan; double-click focus
- Hover: outline+name tooltip; click: select+inspector; Esc: deselect
- Reduced-motion: no auto-rotate, instant camera cuts
- Undo/reset is always one obvious click away in sims and editors.
- Destructive actions confirm; non-destructive never nag.
- Hover states have focus equivalents; drag has keyboard alternative.

## 10. Algorithms & simulation rules

- FPS governor: EMA frame time, hysteresis, step down fast/up slow, never oscillate >1 change/5s
- Label declutter: greedy by priority, hide lowest on collision
- Fixed-timestep sims; render interpolation optional, sim never
  depends on frame rate. Clamp dt; tab-hidden pauses cleanly.
- Seeded RNG everywhere randomness appears; seed shown/resettable
  where reproducibility matters for learning (breeding, ecology).
- Bounds on every parameter; NaN/Infinity can never reach the UI:
  guard, clamp, and unit-test the guards.

## 11. Acceptance criteria (all must hold)

- [ ] Every scope item in §3 works end-to-end in FA and EN.
- [ ] A zero-knowledge beginner completes the stage's main flow unaided
  in a recorded/manual walkthrough note in PROGRESS.md.
- [ ] No placeholder, stub, TODO, or 'coming soon' in shipped surfaces.
- [ ] Lint, typecheck, unit, E2E, visual, content validation: all green in CI.
- [ ] Screenshots in §14 committed and visually inspected (not just generated).
- [ ] Performance budgets in §13 measured and recorded with device/profile.
- [ ] PROGRESS.md updated with commit hashes + CI run links as evidence.

A stage is done only with: pushed commit + green CI + screenshots +
PROGRESS evidence. The agent's own claim alone never counts.

## 12. Tests

- Unit: governor tier transitions on synthetic frame series
- Unit: disposal registry frees geometries/materials/textures
- E2E: demo loads, select object, label visible, tier switch applies
- Visual: demo at each tier (5 snapshots), diff threshold tuned
- Regression: full existing suite still green; no skipped tests added.
- Test names state behavior ('osmosis shrinks cell in hypertonic'),
  not implementation ('calls updateVolume').
- Flaky test = bug: fix or quarantine with issue link same day.

### Test data

- Fixtures are small, hand-checked, and commented with expected values
  derived independently (textbook/hand calculation), not snapshot-copied
  from the implementation's own output.

## 13. Performance budgets

- 10k instanced spheres 60fps High on Iris Xe-class; Potato >=30fps
- Draw calls demo <80; tris budget per tier documented
- No frame >50ms during orbit after warmup (p95)
- Measure on: mid laptop + weak profile (4x CPU throttle, integrated
  GPU tier). Record numbers in PROGRESS.md; 'feels fast' is not data.
- Bundle: route-level code splitting; 3D engine lazy-loaded; no
  dependency >100KB gzip without ADR justification.
- Memory: 20 route navigations, heap growth <20MB after GC.

## 14. Screenshots / visual QA

- `docs/screenshots/stage-02/engine-demo-high.png`
- `docs/screenshots/stage-02/engine-demo-potato.png`
- `docs/screenshots/stage-02/labels-declutter.png`
- `docs/screenshots/stage-02/diagnostics.png`
- Each shot: FA + EN where layout differs; light + dark for shell surfaces.
- Inspect visually: overlap, truncation, RTL mirroring, label collisions,
  contrast, alignment. A generated-but-unseen screenshot proves nothing.
- Visual-regression baselines updated only with reviewed diffs.

## 15. Edge cases

- WebGPU present but broken driver -> probe render 1 frame, fallback WebGL2, remember choice
- Context lost -> overlay with Restore, state preserved
- Tab hidden -> pause loop, resume without dt spike (clamp dt)
- Offline mid-flow: work continues, state persists locally, no data loss.
- Rapid clicking / slider spam: debounced, no race, no duplicate effects.
- Window resize / rotate / zoom 200%: layout adapts, canvas resizes,
  sim state preserved.
- Corrupt local storage: recover to defaults with a clear toast, keep
  a backup copy for export; never white-screen.

## 16. Risks & mitigations

- Shader compile jank -> precompile/warmup during loading screen
- Scope creep: out-of-scope list §4 is binding; new ideas go to
  `docs/ideas.md`, not into this stage.
- Content inaccuracy: source notes + review checklist; when unsure,
  simplify and label rather than state a wrong 'fact'.

## 17. Definition of done & handoff

1. All acceptance boxes checked with evidence links.
2. Commit(s) pushed; CI green on the final commit (link in PROGRESS.md).
3. Screenshots committed; budgets recorded; known issues listed honestly.
4. Next stage's prerequisites confirmed present (files/APIs/data).
5. Short handoff note: what was built, what surprised you, what to watch.

If blocked on secrets, accounts, signing, or a direction decision:
stop that thread, finish everything else, and report the blocker
plainly. Never fake evidence, never mark done on hope.

## 18. User stories for this stage

- As a curious beginner, I open this part of Biovia and understand within
  ten seconds what I can do here, in my own language, without a tutorial.
- As a student, I can connect what I see to my textbook: correct terms in
  FA and EN side by side, with plain-language explanations underneath.
- As a teacher/parent, I can trust the content: simplifications are labeled,
  sources are noted in the data, and nothing is exaggerated for effect.
- As a user on a weak laptop or old phone, it still runs smoothly; quality
  drops gracefully (fewer particles, simpler shading) before frame rate does.
- As a keyboard or screen-reader user, I can complete the main flow without
  a mouse and without sight of the canvas, via the mirrored list/text path.
- As a returning user, my progress, settings, and creations are still here,
  offline, exactly as I left them.

## 19. State, persistence & error handling

| State | Where it lives | Persisted? | On corruption |
|---|---|---|---|
| UI state (panels, selection) | component/store | session only | reset silently |
| User settings | settings store v-current | yes, local | defaults + toast |
| Progress / creations | progress store, versioned | yes, local | backup + restore prompt |
| Simulation state | sim module, seeded | on save only | reset to seed |
| Fetched/loaded assets | asset cache | cache storage | refetch / proxy fallback |

- Every async load has: skeleton -> content, or error with Retry, never an
  infinite spinner. Timeout after 15s with a plain-language message.
- Errors are logged with context (stage, action, locale, quality tier) but
  never contain personal data; there are no accounts and no tracking.
- Optimistic UI is forbidden for saves: show saved only after write succeeds.

## 20. Copy & localization checklist (3D Engine Core: Three.js, WebGPU Path & Adaptive Quality)

- [ ] Every string in fa.json + en.json; key parity test green.
- [ ] Scientific terms: FA term + (EN term) on first use per screen.
- [ ] No jargon without a one-line plain explanation next to it.
- [ ] Numbers formatted per locale; units always shown (µm, bpm, Ma, %).
- [ ] Toy-model / not-to-scale / simplified labels present where §3 requires.
- [ ] Buttons say what happens ('Breed 100 offspring'), never bare 'OK'.
- [ ] Error messages say what happened + what to do next, no error codes alone.
- [ ] RTL: arrows, sliders, progress, and charts mirror correctly; Latin
      terms and numbers are bidi-isolated and never scramble sentence order.

## 21. Manual QA script (run before marking done)

1. Fresh profile, FA, light theme: complete the main flow start to finish.
2. Same in EN, dark theme, compact density.
3. Keyboard only: Tab through the whole flow; visible focus at all times.
4. Screen reader spot-check: headings, labels, selection announcements.
5. Weak profile: 4x CPU throttle + Potato tier; main flow still usable.
6. Offline: reload mid-flow; state and content survive.
7. Resize 320px -> 1920px slowly; no overlap, no lost controls.
8. Spam inputs: rapid clicks, slider extremes, invalid pasted text.
9. Leave and return 5 times; memory stable, no duplicate listeners.
10. Read every visible string aloud; fix anything confusing or inflated.
11. Compare screenshots §14 against the live app; update if drifted.
12. Record results (pass/fail + notes) in PROGRESS.md with date + build.

## 22. Review checklist for the supervising agent

- Verify pushed commit + green CI yourself; do not accept claims.
- Open the screenshots; look for overlap, truncation, RTL errors.
- Spot-check three content records against a textbook/source.
- Confirm budgets were measured, with profile/device named.
- Confirm out-of-scope items were not quietly built.
- Confirm no new dependency snuck in without an ADR note.
