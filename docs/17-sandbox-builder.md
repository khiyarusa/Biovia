# 17 — Sandbox Builder

## 1. Purpose

The Sandbox Builder is Biovia's free-creation heart: a place where a learner
builds a living world — a pond, a cell, a forest edge, a gut microbiome, a
greenhouse — presses Play, and watches honest biology rules play out.
It is not a level editor for professionals and not a game with win/lose
pressure. It is a toy laboratory: everything placed can be inspected,
changed, undone, saved, and shared as a file.

Design test for every feature in this document:

> Can a zero-knowledge beginner place three living things, press Play,
> understand one cause and one effect, and fix a mistake — all in five
> minutes, without reading a manual?

If a feature fails that test, it moves behind an "Advanced" disclosure or
is cut. Power is layered, never dumped on the home screen.

## 2. Design principles

1. **Direct manipulation first.** Drag, paint, tap. Menus explain; hands learn.
2. **One world, many lenses.** The same world can be viewed as organisms,
   energy flow, population graph, or microscopic zoom. No mode switch
   destroys state.
3. **Honest rules, labelled simplifications.** Predation, photosynthesis,
   reproduction, mutation, and decay follow documented rules (see the
   simulation docs). Where Biovia simplifies, the inspector says so in
   plain language: "Real ponds also have bacteria we don't draw."
4. **Reversible everything.** Undo, snapshots, and time scrubbing mean
   experimentation is never punished.
5. **Deterministic by default.** Same world + same seed + same actions =
   same outcome, so a teacher can reproduce a student's result exactly.
6. **Weak-system friendly.** Entity caps, adaptive quality, and spatial
   partitioning keep a 10-year-old laptop smooth (see §13).
7. **Offline and file-based.** Worlds are local `.biovia` files. No account,
   no server, no AI service is required to create or run a world.

## 3. Entry points

| Entry | What happens |
|---|---|
| Home → "Build a world" | Template picker with at most 6 large cards |
| Home → "Continue" | Reopens the last world at the last camera position |
| Open file (`.biovia`) | Validates, migrates if needed, then loads (§15) |
| Mission → "Open in Sandbox" | Copies the mission world; mission progress untouched |
| Gallery → "Remix" | Copies a bundled example; original stays read-only |

Template cards, in order: Empty Pond, Sunny Meadow, Rainforest Edge,
Inside a Cell, Gut Microbiome, My Blank World. Each card shows a live
thumbnail, one sentence ("Frogs, flies, and lily pads. Who eats whom?"),
and the entity count. No template opens with a dialog, tutorial wall, or
settings form. The world is already running at slow speed; the first
affordance a beginner sees is life moving.

## 4. Screen layout

```
┌──────────────────────────────────────────────────────────────┐
│ Top bar:  ← Home   World name ✎   ▶ ⏸  speed  seed  Save  ⋯ │
├──────────┬───────────────────────────────────────┬───────────┤
│ Palette  │                                       │ Inspector │
│ (left,   │           World canvas                │ (right,   │
│ collaps- │           ≥75% of screen width        │ floating, │
│ ible)    │                                       │ dismiss-  │
│          │                                       │ ible)     │
├──────────┴───────────────────────────────────────┴───────────┤
│ Bottom strip: timeline scrubber · population sparkline · undo│
└──────────────────────────────────────────────────────────────┘
```

Rules:

- The canvas owns at least 75% of the width on desktop and 100% on
  narrow windows; palette and inspector become floating sheets.
- Panels never push the canvas smaller while a drag is in progress.
- Every panel is closable and re-openable from one obvious button.
- Persian (RTL) mirrors the layout; the canvas itself does not mirror
  world coordinates, only chrome (see doc 21).
- No panel shows more than 7 primary controls at once. The rest live
  under a labelled "More" section, expanded in place, never a new page.

## 5. The palette

### 5.1 Categories

The palette is organised by ecological role, not taxonomy, because role
is what a beginner reasons with:

1. **Plants & algae** — producers (grass, lily pad, oak sapling, algae)
2. **Plant-eaters** — herbivores (rabbit, snail, caterpillar, zooplankton)
3. **Hunters** — predators (frog, fox, dragonfly, spider)
4. **Tiny life** — microbes and fungi (bacteria colony, yeast, mushroom)
5. **Cells & parts** — for cell worlds (mitochondrion, ribosome, nucleus…)
6. **Habitat** — water, rock, log, burrow, shade tree, pond edge
7. **Weather & forces** — rain cloud, sun patch, drought, nutrient drip
8. **Tools** — select, paint, erase, inspect, measure, camera

Each item shows: icon/illustration, plain name in the active language,
one-line role ("Eats flies. Eaten by snakes."), and a small cost badge
only when the world has a budget (missions may; sandbox does not).

### 5.2 Search and recents

- A single search box filters by name, role, and synonym in both
  Persian and English regardless of UI language ("قورباغه" finds Frog
  in English UI and vice versa).
- "Recently used" row (max 8) sits above categories after first use.
- Favourites: long-press / right-click pins an item; stored locally.
- Empty search result suggests the closest role, never a dead end:
  "No 'shark' here — this is a pond world. Try 'hunter' animals."

### 5.3 Placement modes

| Mode | Gesture | Use |
|---|---|---|
| Single | Click item, click world | One frog, one tree |
| Paint | Drag with brush radius | Grass, algae, bacteria |
| Scatter | Drag a rectangle | "10 rabbits, spread out" |
| Line / ring | Drag path | Pond edge, fence of rocks |
| Fill | Click a region | Fill pond with water plants |

Placement preview is always visible: ghost entities, green where legal,
amber where legal-but-crowded, red where illegal (a fish on dry land),
with a one-line reason on hover/tap. Illegal placement never silently
fails; it explains and suggests the nearest legal spot.

Quantity is chosen with a simple stepper (1, 5, 10, 25) — never a raw
number field as the primary control. The entity cap (§13) is shown as a
friendly meter ("World fullness 62%"), not an error after the fact.

## 6. Selecting and inspecting

- Click/tap an entity: selection ring, name chip, inspector opens.
- Drag a rectangle with the Select tool: multi-select; inspector shows
  counts by species and bulk actions (move, duplicate, remove, freeze).
- Double-click: camera gently zooms to the entity and follows it until
  the user pans away ("Follow" chip with a clear Stop button).
- `Esc` always clears selection and closes the topmost sheet. It never
  exits the world.

### 6.1 Inspector contents (in order)

1. **Name and picture** — editable nickname ("Froggy") plus species name.
2. **Right now** — state in one sentence: "Hungry. Looking for flies."
3. **Vitals** — health, energy, age, hunger as labelled bars with
   numbers available on hover/focus (never colour-only meaning).
4. **Traits** — speed, size, senses, offspring count; inherited traits
   marked with a small "from parents" note in genetics worlds.
5. **Relationships** — eats / eaten by / helps / harms, as tappable
   chips that highlight those entities in the world.
6. **Why did that happen?** — last 5 events for this entity, plain
   language, each with a "show me" that scrubs the timeline (§10).
7. **Actions** — Duplicate, Freeze, Remove, Add note. Destructive
   actions need no confirmation because undo exists; they show a toast
   with Undo for 8 seconds.

Advanced section (collapsed): raw simulation values, genome summary,
internal IDs, rule overrides for this entity. Overrides are visually
marked everywhere they apply ("You changed this frog's speed") so a
shared world never contains invisible magic.

## 7. Editing the environment

Environment is a first-class citizen, edited with brushes, not forms:

| Brush | Effect | Beginner label |
|---|---|---|
| Water depth | Raises/lowers pond level locally | "Make deeper / shallower" |
| Temperature | Warm/cool patches | "Warmer / cooler" |
| Light | Shade and sun patches | "More sun / more shade" |
| Nutrients | Soil/water richness | "Richer soil" |
| Oxygen | Dissolved oxygen in water | "More air in water" |
| Terrain | Raise land, dig pond bed | "Hill / hollow" |

Brush size and strength are sliders with live preview and numeric
readout. Painting environment while the simulation runs is allowed and
encouraged ("make it rain and watch"); the change is recorded as a
timeline event so replay stays deterministic.

Global controls (sun cycle, seasons, rainfall baseline) live in a
"World settings" sheet with presets first — Spring Day, Hot Summer,
Rainy Week, Cold Snap — and sliders second. Presets are the primary UI;
sliders are the advanced layer. Changing a preset never resets entities.

## 8. Rules the builder can change

Sandbox rules are toggles and steppers in plain language, grouped:

- **Life:** reproduction on/off, mutation chance (None/Low/Normal/High),
  lifespan scale, disease on/off.
- **Food web:** predation on/off, scavenging on/off, plant regrowth rate.
- **World:** day/night cycle, seasons, weather randomness, disasters
  (drought/flood) on/off.
- **Fairness for experiments:** freeze time, freeze a species, make a
  species immortal ("for watching, not cheating" copy), infinite food.

Every non-default rule adds a small badge to the top bar. Clicking the
badge lists exactly what differs from "natural rules" with one-tap
reset. This keeps shared worlds and classroom comparisons honest.

Rule changes apply from the current tick forward and are timeline
events; they never rewrite history. The data/graphs view (doc 19)
annotates rule changes on charts automatically.

## 9. Behaviour blocks (optional power layer)

For learners ready to go deeper, selected species can get simple
Scratch-like behaviour blocks: "When hungry → seek nearest plant",
"If predator near → flee to water", "At night → rest". Guardrails:

- Blocks are optional; every species ships with sane default behaviour.
- At most 12 block types in v1; each block is one plain sentence.
- Blocks snap, cannot form invalid stacks, and invalid combinations
  explain themselves ("A plant can't flee — it has no legs!").
- A live "what would it do now?" preview highlights the active block.
- Custom behaviour is stored in the world file and listed in the
  non-default badge. It runs in the simulation sandbox only — blocks
  cannot access files, network, or code (see doc 24).

This layer is deliberately smaller than a programming language. Its job
is cause-and-effect thinking, not syntax.

## 10. Time controls and timeline

- Play / Pause (`Space`), speeds 0.25×, 0.5×, 1×, 2×, 4×, and
  "Fast-forward to tomorrow" which simulates headlessly with a progress
  indicator and a cancel button.
- Step one tick while paused (`.` key) for close observation.
- Timeline scrubber shows the last N minutes of recorded snapshots
  (ring buffer, §13). Scrubbing back is view-only until the user taps
  "Branch from here", which forks the world state and keeps the
  original reachable via undo history. Branching is the single most
  powerful learning feature: "What if the fox never arrived?"
- Event markers on the timeline: births, deaths, first hunt, drought
  start, user edits, rule changes. Tapping a marker explains it.
- "Rewind to start" restores the initial snapshot without deleting
  notes or camera bookmarks.

## 11. Camera and views

- Pan (drag empty ground / arrow keys), zoom (wheel / pinch / `+` `-`),
  fit-world (`0`), follow entity, and named bookmarks ("Pond corner").
- Zoom levels are semantic: World → Habitat → Organism → Cell. Crossing
  into Cell zoom on a suitable entity opens the cell lens with a clear
  breadcrumb back ("Pond › Frog › Frog cell"). The simulation keeps
  running at all zooms; nothing pauses without the user asking.
- Lenses (view-only overlays, one tap each): Energy flow arrows,
  Who-eats-whom lines, Heat map, Oxygen map, Population density,
  Night vision. Lens state is per-user view state, never saved into
  the world file as if it were world truth.
- Minimap appears only when zoomed in beyond fit; it is a locator, not
  a second control surface.

## 12. Notes, labels, and storytelling

- Sticky notes pinned to a place or entity ("Tadpoles appeared here!").
- Drawing layer: freehand arrows/circles in 4 colours, erasable,
  stored separately from simulation state.
- Photo button: exports a PNG snapshot with optional caption; used in
  reports (doc 19). Photos never include UI chrome unless requested.
- World journal: automatic dated entries ("Day 3: first frog eggs")
  plus user entries. The journal exports with the world and is the
  backbone of classroom reflection.

## 13. Performance and entity caps

Budgets (weak laptop: 2 cores, integrated GPU, 4 GB RAM):

| Metric | Budget |
|---|---|
| Frame time at 1× speed | ≤ 16 ms median, ≤ 33 ms p95 |
| Entities, full simulation | 2,000 default cap, 5,000 hard cap |
| Entities, visual-only flocking extras | +3,000 (labelled "background life") |
| Snapshot ring buffer | 10 min at 1 snapshot / 2 s, compressed deltas |
| World file, typical | ≤ 2 MB; hard limit 25 MB on import |
| Cold open of a saved world | ≤ 2 s to interactive |

Techniques: spatial hash for neighbour queries, structure-of-arrays
entity storage, instanced rendering, simulation tick decoupled from
render frame, adaptive quality (particle counts, shadows, water
reflections degrade before frame rate does). When the cap approaches,
the UI says so early and offers "background life" conversion instead of
letting the world stutter mysteriously. Caps are documented to the user
as a feature of honest simulation, not hidden throttling.

## 14. Undo, autosave, and recovery

- Undo/redo (`Ctrl+Z` / `Ctrl+Shift+Z`) covers placement, removal,
  environment painting (per stroke), rule changes, and block edits.
  History depth: 200 actions or 50 MB, whichever comes first.
- Autosave every 30 s and on every pause, to a local recovery slot —
  never overwriting the user's named save without consent.
- Crash recovery: on next launch, "We found your pond from 14:32.
  Restore it?" with a thumbnail. Recovery data is local only.
- Named snapshots: "Before adding foxes" — full world copies inside
  the file, listed with date, entity count, and thumbnail.

## 15. World file format (`.biovia`)

A `.biovia` file is a ZIP container:

```
world.biovia
├── manifest.json      # format version, app version, title, author
│                      # nickname, created/modified, seed, locale
├── world.json         # entities, environment grids, rules, blocks
├── journal.json       # journal entries and notes
├── snapshots/         # optional named snapshots (same schema)
├── thumbnail.png      # 512×320 preview
└── checksums.json     # SHA-256 per entry
```

Rules:

- `formatVersion` is integer, monotonically increasing; loaders migrate
  older versions forward with pure functions and tests per step.
- Unknown fields are preserved on re-save (forward compatibility for
  minor additions) but unknown *entity types* load as harmless
  placeholders with an explanation, never a crash.
- Import validation: size limit, checksum verification, schema
  validation, entity cap enforcement, no executable content ever
  (doc 24). A corrupt file produces a friendly report, not a stack trace.
- Determinism: seed + initial state + recorded user events fully
  reproduce a run; replay is a supported, tested feature.

## 16. Sharing

- Share = send the file (any channel the user already uses). Biovia
  itself has no accounts, feeds, or upload in v1 (doc 24).
- Export options: `.biovia` (editable), PNG poster, PDF one-page
  report (doc 19), CSV of population data (doc 19).
- Before export, a privacy check lists what the file contains (author
  nickname, notes, journal) and offers one-tap stripping.

## 17. Keyboard and accessibility summary

Full spec in doc 21. Builder-specific requirements: every placement
action is keyboard-completable (palette focus → arrow-key cursor on
canvas → `Enter` to place); focus order follows visual order in both
LTR and RTL; canvas entities are reachable via a list view toggle for
screen-reader users; no action requires drag precision finer than
24 px targets. Colour is never the only signal (icons + labels + patterns).

## 18. Error and empty states

| State | Behaviour |
|---|---|
| Empty world | Gentle prompt cards: "Add water", "Add a plant", "Add an animal" |
| Everything died | Non-blaming summary + "What happened?" timeline + branch/restart |
| Overpopulation crash | Explains carrying capacity; suggests predators or space |
| File too new | Names required app version; offers read-only preview |
| Cap reached | Fullness meter explanation + background-life option |

No error state uses the words "invalid", "failed", or "error" in
primary copy. The technical detail is one tap away for teachers.

## 19. Acceptance criteria

1. A first-time user places a plant, a herbivore, and a predator and
   sees predation or grazing within 5 minutes, unaided, in usability
   testing with at least 5 beginners per language (fa/en).
2. Undo restores the exact prior state (hash-equal) for every edit type.
3. Same file + seed replays to identical population counts at day 10
   on Windows, macOS, and Linux CI runners.
4. 2,000-entity pond holds p95 frame ≤ 33 ms on the reference weak laptop.
5. A world saved by the previous minor version loads and re-saves
   without data loss (migration test suite).
6. Every builder action is completable keyboard-only (doc 22 checklist).

## 20. Open questions

- Cell-world palette sharing with organism worlds: one palette with
  context filtering (current choice) vs separate builder. Revisit after
  first classroom pilot.
- Multiplayer co-building: explicitly out of v1; file exchange only.
  Revisit only with a privacy design first (doc 24).
- 3D view: out of scope; 2.5D layered rendering is the visual ceiling
  for weak-system performance.
