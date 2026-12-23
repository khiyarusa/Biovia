# 13 — Interaction & Visual Language

> How Biovia looks, moves, and responds — one language across cell, body,
> ecosystem, and evolution scenes. Companions: `08-data-ui-polish.md`
> (tokens/components), `09-performance-overhaul.md` (fidelity budgets),
> `10-i18n-accessibility-qa.md` (RTL/a11y rules).

## 1. Design character

- **Alive, not cartoonish.** Soft organic shapes, gentle motion, honest
  structure. A cell should feel like a place, not a diagram with clip-art.
- **Clay-like clarity** (family resemblance with sister apps): rounded
  forms, clear silhouettes, satisfying snap/selection feedback — but
  biology keeps its real proportions where proportions teach (doc 12).
- **Calm by default.** The canvas is quiet until the user acts; motion
  means something (flow, growth, selection), never decoration competing
  with data.
- **One metaphor per mode, kept consistently:** cell = explorable space,
  body = layered map, ecosystem = living field, evolution = population
  over time. Metaphors are named in onboarding so users build a model.

## 2. Colour semantics

Colour means the same thing everywhere; reusing a hue for a different
meaning in another mode is a design bug.

| Token | Meaning | Used for |
|---|---|---|
| `bio.green` | Producer / photosynthesis / growth | Plants, chloroplasts, growth series |
| `bio.teal` | Water / aquatic / calm state | Water cycle, aquatic species |
| `bio.amber` | Energy / ATP / sunlight | Energy flow, ATP particles |
| `bio.coral` | Predator / danger / heat | Predators, fever, warnings (soft) |
| `bio.violet` | Genetic / DNA / nucleus | DNA, alleles, nucleus |
| `bio.blue` | Oxygen / blood-oxygenated / info | O₂, arteries (with labels) |
| `bio.red` | Blood / deoxygenated pair partner | Blood, heart (never "error" alone) |
| `bio.neutral.*` | Surfaces, text, borders | UI chrome (doc 08 tokens) |
| `state.ok/warn/bad` | Feedback only | Quiz, ranges — always + icon/word |

Rules:

- Categorical palette is colourblind-safe (doc 10 §5.1) and series also
  differ by line style/marker when overlapping.
- Arteries/veins follow the textbook convention (red/blue) *and* are
  labelled "oxygen-rich/oxygen-poor" so the convention is taught, not
  mistaken for real blood colour — a named misconception.
- Dark theme: same hues, adjusted lightness; canvas scenes keep semantic
  identity across themes (a chloroplast is green at night too).
- No pure black/white; no neon; saturation budget: one saturated hero
  element per screen, the rest supportive.

## 3. Shape language

- **Cells/organelles:** rounded, membrane = double-line boundary with
  slight wobble animation (amplitude tiny, off in reduced motion);
  nucleus = violet sphere with visible pores at high zoom; mitochondria =
  capsule with folded inner membrane (the fold is the recognisable
  feature — never a plain bean); chloroplast = lens/disc with stacked
  grana lines.
- **Molecules:** ball-and-stick only where structure teaches (water, ATP,
  glucose); otherwise soft blobs with labels — no fake atomic precision.
- **Species/agents:** simple silhouette icons with consistent stroke
  weight; trophic role readable from icon + colour token together.
- **Graphs/diagrams:** doc 08 §6 contract; diagram arrows: solid =
  material flow, dashed = energy/information, wavy = heat/radiation.
  The legend is on-canvas, not buried in help.
- Corner radius, stroke weights, and shadow softness come from tokens
  (doc 08 §16); hand-tuned one-offs fail review.

## 4. Canvas interaction grammar

The same verbs everywhere; learning one scene teaches all scenes.

| Verb | Gesture (touch) | Mouse/keyboard | Feedback |
|---|---|---|---|
| Pan | One-finger drag on empty space | Drag / arrow keys | Canvas follows, subtle inertia |
| Zoom | Pinch | Wheel / + − keys | Smooth, anchored at pointer |
| Select | Tap entity | Click / Tab+Enter | Ring + name label + detail sheet |
| Inspect | Tap selected again / info button | Click / I key | Detail sheet (doc 08) |
| Drag entity | Long-press then drag (build modes) | Drag | Lift shadow, snap targets glow |
| Connect | Tap source, tap target | Click, click | Arrow draws, validity spoken |
| Scrub time | Drag timeline | Drag / ← → | Chart + scene stay in sync |
| Reset view | Double-tap empty space | R key / button | Animated return, ≤ 400 ms |

Rules:

- Every drag has a tap-tap alternative (doc 10 §5.2); every gesture has a
  visible button equivalent for discoverability.
- Hover (mouse) previews exactly what tap will select — no hover-only
  information.
- Zoom limits are generous but finite; hitting a limit shows a soft
  resistance, not a hard stop or a bounce that loses place.
- Multi-touch conflicts (pinch vs. drag entity) resolve to pinch; the
  entity returns to its start point rather than teleporting.

## 5. Panels, sheets, and layout

- Canvas-first: simulation/exploration surface ≥ 60% of screen in scene
  modes; controls live in floating panels over the canvas edge, collapsible
  to a slim rail — the lesson from sister apps' crowded screens.
- One panel open at a time on phones; two on tablets/desktop.
- Detail sheet: name (FA/EN + Latin where relevant), one-line role,
  key facts with units (doc 12), honesty tier, "try it" link to the
  related experiment.
- Parameter panel order: primary variable first, then secondary, then
  "advanced" collapsed group. Order never changes between visits.
- Header always shows: mode/experiment title, honesty badge, saved state,
  language/theme access (doc 08 §19).

## 6. Motion language

| Motion | Duration | Easing | Meaning |
|---|---|---|---|
| Select ring | 150 ms | ease-out | "This one" |
| Panel/sheet | 250 ms | ease-in-out | Spatial continuity |
| Snap/connect | 200 ms | spring, slight overshoot | Successful join |
| Flow particles | continuous | linear along path | Material/energy moving |
| Growth/division | 600–900 ms | ease-in-out | Biological process |
| Error shake | — | — | Banned; use inline message |
| Celebration | ≤ 1.2 s | — | Specific achievement only |

- Motion explains causality: when a slider changes, the affected element
  pulses once so eyes land in the right place.
- Simulation speed control (0.1×–100×, doc 07) is always visible in sim
  scenes; paused state is unmistakable (icon + label, not just stillness).
- Reduced motion (doc 10 §7): transitions become fades, wobble/flow
  decoration stops, sim content motion remains but camera moves vanish.
- Nothing flashes > 3×/s; no auto-playing decorative loops behind text.

## 7. Feedback and state communication

- Every action answers within 100 ms visually (press state), even if the
  result takes longer (skeleton/progress with label, doc 08 §10).
- Event log (doc 08 §17) narrates sim milestones in plain FA/EN; log
  entries are tappable to jump the timeline to that moment.
- Out-of-range physiology values: marker + words ("above typical range"),
  never colour alone (doc 10 §5.1).
- Extinction/fixation/completion events: calm banner + log entry +
  suggested next step; no alarm styling for natural processes.
- Undo toast for destructive edits (doc 08 §4.3); redo where cheap.

## 8. Typography in scenes

- Canvas labels: minimum 12 px equivalent, halo/plate behind text over
  busy scenes, leader lines when labels offset from entities.
- Label priority at low zoom: mode-critical entities first (doc 09 LOD);
  labels never overlap — declutter hides, hover/tap reveals.
- Scientific names italic; units upright; FA labels follow doc 10
  typography (no letter-spacing, correct ZWNJ).
- Numbers on canvas obey doc 12 rounding; a label showing
  `72.3849201` is a defect wherever it appears.

## 9. Iconography

- One icon family, consistent stroke (1.75 px at 24 px grid), rounded
  joins matching the clay-like character.
- Biology icons drawn for recognition at 20 px: leaf, cell, DNA helix,
  heart, lung, microscope, flask, tree, fish, bird, microbe.
- `mirrorInRtl` flag per icon (doc 10 §12); scientific icons don't mirror.
- Icons always paired with text labels in navigation; icon-only allowed
  only for universal actions (play/pause, close, search) with tooltips
  and accessible names.

## 10. Sound and haptics (optional layer)

- Off by default. Optional: soft snap, completion chime, ambient-free.
- Never the only channel for information (doc 10 §5.3); respects system
  silent mode; volume modest; no looping background music in sims.
- Haptics: light tick on snap/select, success pattern on mission
  complete; disableable; absent on desktop without complaint.

## 11. Tutorials and guidance visuals

- Coach marks (doc 08 §11): dim surroundings, ring the target, one short
  sentence, "Got it"/"Skip tour". Never more than one at a time.
- Ghost preview: build modes show a translucent preview of the result
  before placement (food-web arrow, organelle slot) — green tint =
  valid, grey + reason = invalid, explained in words on tap.
- Worked-example mode: the app performs the first steps slowly with
  narration text, then hands over control mid-task ("your turn").
- Hint visuals escalate with hint text (doc 08 §11): highlight region →
  highlight exact control → show ghost of the action.

## 12. Empty, error, and edge visuals

- Empty states: friendly illustration in the shape language + one action
  (doc 08 §10); illustrations reuse scene assets, no stock clip-art.
- Error states: calm icon, plain words, retry; canvas keeps last good
  frame behind the message where possible — never a white void.
- Offline: no visual alarm; a small note only where a feature truly
  needs network (updates), core scenes unaffected.

## 13. Do / Don't (review checklist)

Do:
- [ ] Semantic colour tokens only; meaning consistent across modes.
- [ ] Canvas ≥ 60% in scene modes; panels floating and collapsible.
- [ ] Every gesture has button + keyboard equivalents.
- [ ] Motion ≤ budgets in §6; reduced-motion variant checked.
- [ ] Labels legible at 200% zoom and on weak-device LOD.

Don't:
- [ ] No per-entity DOM, no blur over moving canvas (doc 09).
- [ ] No colour-only meaning; no red/green as the only distinction.
- [ ] No decorative animation behind text or during reading tasks.
- [ ] No fake precision in visuals (proportions labelled when schematic).
- [ ] No new interaction verb without updating §4 for all scenes.

## 14. Schematic vs. to-scale honesty

- Where sizes are not to scale (organelles enlarged, planet diagrams),
  the scene carries a small "not to scale" tag; EXP-016 (microscope
  scale explorer) is the place where true scale is the lesson.
- Zooming from tissue → cell → organelle → molecule shows a scale bar
  that updates with real units (mm → µm → nm), values from doc 12.

## 15. Per-mode visual notes

- **Cell mode:** interior space with depth cues (soft vignette, parallax
  layers at high quality); membrane always visible as boundary; zoom
  crosses scale bar mm→µm→nm (doc 13 §14).
- **DNA/genetics mode:** violet family; sequences in monospace with base
  colours A/T/C/G consistent everywhere and colourblind-checked pairs;
  pairing animation shows hydrogen bonds as dotted lines (2 for A–T,
  3 for C–G — a detail that teaches).
- **Physiology mode:** layered body map (skin→muscle→organ→system
  toggles); traces (ECG/breathing) in a consistent trace style with
  grid, sweep line, and numeric readout in doc 12 rounding.
- **Plant mode:** green family with light rays as amber; water path
  teal; growth animation time-lapsed with day counter.
- **Microbe/immunity mode:** agents as shaped icons (rod/sphere/spiral
  bacteria, spiky virus, Y-shaped antibodies); shapes carry meaning,
  colour supports it.
- **Ecology/evolution mode:** field/landscape canvas, species icons,
  population chart always paired; allele views use two-hue + pattern.

## 16. Cursor and pointer states (desktop)

| Context | Cursor | Extra feedback |
|---|---|---|
| Canvas empty space | grab / grabbing | — |
| Selectable entity | pointer | Hover ring preview |
| Draggable entity | grab | Lift shadow on drag start |
| Slider | ew-resize on thumb (mirrored FA) | Value bubble |
| Disabled control | not-allowed | Tooltip explains why |
| Text/sequence | text | Selection highlight token |

- Custom cursors are banned; platform cursors only, for familiarity and
  accessibility tooling compatibility.

## 17. Responsive behaviour

| Width | Layout |
|---|---|
| < 600 px (phone) | Canvas top ≥ 55%, bottom sheet controls, one panel |
| 600–1024 px (tablet) | Canvas + side panel, two panels max |
| > 1024 px (desktop) | Canvas centre, left rail nav, right inspector |

- Layout changes never reset sim state, selection, or scroll position of
  the event log; rotation is a resize, not a restart (doc 09 §14).
- Foldable/split-screen widths use the same breakpoints; no device-name
  special cases.

## 18. Illustration style

- Spot illustrations (empty states, mission covers) use the same shape
  and colour language as scenes; one illustrator style guide, no mixed
  stock styles.
- Human figures: diverse, simple, respectful; body diagrams medical-
  textbook neutral; no sexualised or frightening imagery for minors'
  likely audience.
- Species illustrations favour recognisable silhouette + one diagnostic
  feature over photographic detail (performance and clarity agree).

## 20. Visual QA hooks

- Screenshot set (doc 10 §8) includes one scene per mode at each quality
  tier, so LOD changes are reviewed visually, not just by FPS numbers.
- Colour-token changes trigger colourblind-simulation re-check of all
  chart types before merge.
- New icon = grid/stroke check + `mirrorInRtl` decision recorded in the
  icon set, reviewed with the FA screenshot set.
- Animation additions declare duration/easing from §6 table; new motion
  patterns need a reduced-motion variant in the same PR.

## 21. Consistency audit cadence

- Per release: colour-semantics audit (§2), gesture-grammar check (§4)
  across all modes, label-legibility pass at weak-device LOD.
- Per new mode: metaphor named (§1), per-mode notes added (§15), icon
  set extended with `mirrorInRtl` decisions, screenshot set extended.
- Design debt (one-off colours, spacing, motion) is logged like code
  debt and paid down one item per release minimum.

## 21. Acceptance criteria

- [ ] A new user can pan/zoom/select/inspect in a second mode without
      relearning (tested in beginner pass, doc 10 §15).
- [ ] Colour-semantics audit: no hue reused with conflicting meaning.
- [ ] All scenes pass §13 checklist in FA/EN, light/dark, reduced motion.
- [ ] Canvas-first layout holds on 360 px phone and desktop alike.
- [ ] "Not to scale" tags present wherever proportions are schematic.
