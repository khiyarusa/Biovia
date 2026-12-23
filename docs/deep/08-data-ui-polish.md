# 08 — Data Layer & UI Polish

> Deep specification for Biovia's data handling, charts, saved work, and the
> polish bar every screen must clear. Companions:
> `13-interaction-visual-language.md` (visual language),
> `10-i18n-accessibility-qa.md` (FA/EN + a11y), `09-performance-overhaul.md`.

## 1. Principles

1. **The user's work is sacred.** A run, a drawing, a half-built food web —
   nothing is lost to a refresh, a crash, or an update. Autosave first,
   features second.
2. **Numbers always carry units, ranges, and provenance.** A bare number on
   screen is a bug.
3. **Polish is correctness.** Misaligned labels, clipped Persian text, a
   chart axis that lies — these are defects with the same severity as a
   wrong formula, because they teach wrong things.
4. **Beginner surface, expert depth.** Default view ≤ 3 primary controls;
   everything else is one deliberate tap away, never deleted.

## 2. Data categories

| Category | Examples | Source of truth | Mutability |
|---|---|---|---|
| Reference data | Element… no: cell sizes, genome sizes, vitals | `12-reference-values.md` → versioned JSON | Read-only in app |
| Presets | Experiment starting parameters | Repo JSON, `presetVersion` | Read-only, forkable |
| User runs | Sim parameters + seed + series | Local DB (IndexedDB/SQLite) | User-owned |
| User creations | Food webs, phylogenies, cell builds | Local DB | User-owned |
| Progress | Missions done, quiz scores | Local DB | Append-mostly |
| Settings | Language, theme, quality, units | Local storage | User-owned |

Rules:

- Reference data and presets ship inside the app bundle; the app is fully
  usable offline. No account, no server dependency for core learning.
- Every reference record carries: value/range, unit, context (species, age,
  condition), source label, honesty tier, `lastReviewed` date.
- User data never leaves the device unless the user explicitly exports or
  shares. No analytics on run contents.

## 3. Reference-data schema

```ts
interface ReferenceValue {
  id: string;                 // e.g. "physio.resting_heart_rate.adult"
  labelEn: string; labelFa: string;
  value?: number; range?: [number, number];
  unit: string;               // UCUM-ish: "bpm", "µm", "bp", "mmHg"
  context: string;            // "healthy adult, at rest"
  source: string;             // "Guyton & Hall, 14th ed." / "BioNumbers"
  tier: 'A'|'B'|'C'|'D';
  rounding: number;           // significant figures to display
  reviewed: string;           // ISO date
}
```

- IDs are stable forever; renaming an ID requires a migration entry.
- A CI check fails if any UI string references a missing reference ID, or
  if a record lacks source/tier/context.
- Display rounding comes from `rounding`, never from raw float length:
  `72.3849201 bpm` on screen is a defect; `72 bpm` is correct.

## 4. Saved runs and creations

### 4.1 What is saved

- Parameters, seed, preset ID + version, app version, timestamps, title
  (auto-generated, editable), thumbnail (canvas snapshot, ≤ 60 KB).
- Time series are *recomputed* on load from params + seed when the model is
  deterministic; only stochastic agent scenes store sampled snapshots.
  This keeps saves small and guarantees replay honesty.

### 4.2 Autosave

- Debounced 800 ms after any parameter change; immediate save on
  visibility-hidden / beforeunload.
- "Saved ✓ 12:03" indicator, subtle, in the header — never a modal.
- Crash recovery: on launch, if the last session ended uncleanly, offer
  "Restore your last workspace?" with thumbnail; declining keeps the
  autosave in the library anyway.

### 4.3 Library screen

- Grid of cards: thumbnail, title, experiment/mode, date, honesty tier.
- Search by title; filter by mode; sort by recent/name.
- Duplicate, rename, delete (with undo toast, 8 s), export.
- Empty state teaches: illustration + "Run your first experiment" button
  deep-linking to EXP-001 — never a blank void.

### 4.4 Versioning and migration

- Save format has `schemaVersion`; migrations are pure functions with
  fixture tests for every historical version.
- An older app opening a newer save shows a clear message, not corruption.

## 5. Export and import

| Format | Contents | Notes |
|---|---|---|
| CSV | Time series + parameter header comments | `# honesty_tier`, `# seed`, units in column names |
| JSON | Full run (params, seed, versions) | Re-importable, round-trip tested |
| PNG | Chart/canvas at 2× | White/transparent background choice |
| PDF (later) | One-page lab report | Title, chart, params, conclusion box |

- CSV uses `.` decimal separator always (machine-readable), regardless of
  UI locale; the export dialog says so in one line.
- Import validates schema and clamps parameters to safe ranges, reporting
  every clamp instead of silently changing the user's data.
- File names: `biovia-<experiment-id>-<yyyymmdd-hhmm>.csv`, ASCII only.

## 6. Charts — the data-ink contract

Charts are where Biovia teaches or lies. Non-negotiables:

1. Axes labelled with quantity + unit, always. No unitless mystery axes.
2. Linear scales by default; log scale is a labelled toggle, and the axis
   says "log scale" in words.
3. Y-axis starts at 0 for counts/populations unless the user zooms;
   zoom state is visible and one tap resets.
4. Reference lines (K, baseline CO₂, normal range band) are dashed,
   labelled at the line, not only in a legend.
5. Normal-range bands for physiology use soft shading + "typical range"
   label; out-of-band points are marked, not just coloured (a11y §10 doc).
6. Hover/tap crosshair shows exact values with units and rounding rules.
7. Series colours come from the semantic palette (doc 13), colourblind-safe,
   and series are also distinguished by line style when > 2 overlap.
8. Animation of a drawing line can be paused, scrubbed, and disabled
   (reduced motion); the final state is identical either way.
9. Chart text ≥ 12 px equivalent, scales with UI text-size setting.
10. Every chart has a text summary for screen readers ("Prey peaked at
    412 in year 9, then fell to 96 by year 14") generated from the data.

Chart types allowed: line, area (stacked only for composition), bar,
histogram, scatter, phase-plane, pyramid (age/energy), box-strip for
replicates. Pie charts are banned except for ≤ 4-part composition with
labels on slices.

## 7. Tables

- Reference tables (organelles, elements of life, vitals) support sort,
  filter-as-you-type, and unit toggle where meaningful (µm ↔ nm).
- Numeric columns right-aligned, tabular figures; Persian UI uses Persian
  digits per doc 10, but scientific notation stays Latin digits.
- Row tap opens a detail card; tables never require horizontal scroll on a
  360 px-wide screen — columns collapse into the detail card instead.
- "Compare" mode: pin up to 3 rows, differences highlighted.

## 8. Search and discovery

- Global search over: experiments (128), reference values, glossary terms,
  species, organelles. FA and EN queries both match (transliteration
  aliases for key terms, e.g. "mitochondria" ↔ «میتوکندری»).
- Results grouped by type with icons; keyboard navigable; recent searches
  stored locally only.
- Zero-results state suggests closest matches and the glossary — never a
  dead end.

## 9. Forms and controls polish

- Sliders show value + unit in a bubble while dragging and in a paired
  numeric input for precision; both stay in sync.
- Log-scale sliders say so ("log scale") under the track.
- Invalid numeric input: shake-free, inline message in plain words,
  previous valid value restored on blur if still invalid.
- Every control has a label, a one-line "what this does", and (where a
  reference range exists) a tick mark showing the typical range on the
  slider track — the single most instructive pixel in the app.
- Destructive actions (reset, delete) confirm inline or offer undo;
  modals are reserved for genuinely irreversible choices.
- Buttons: one primary per screen; primary = filled accent, secondary =
  outline, tertiary = text. Disabled buttons explain why via tooltip/tap.

## 10. States every screen must design

| State | Requirement |
|---|---|
| Loading | Skeleton matching final layout; > 300 ms only |
| Empty | Illustration + one clear next action |
| Error | Plain-language cause + retry + "your work is saved" |
| Offline | Full function; only update-check notes offline |
| First-run | Guided highlight tour, skippable, resumable |
| Success | Quiet confirmation + next-step suggestion |

- No spinner without a label after 1 s ("Loading experiments…").
- Errors never show stack traces or codes to beginners; a "details"
  expander holds the technical text for bug reports.

## 11. Onboarding and guidance polish

- Home screen: maximum 3 primary choices (Experiments, Build & Explore,
  My Library) — the lesson from sister apps' clutter.
- First success in ≤ 5 minutes: EXP-001 (cell tour) or EXP-073 (logistic)
  reachable in ≤ 2 taps from first launch.
- Coach marks: one at a time, anchored, dismissible, never repeat after
  dismissal; stored per-user.
- Missions show progress as filled segments, not percentages of unknown
  totals.
- Hints escalate: nudge → concept → worked step. Giving the answer is the
  last resort and is labelled as such.

## 12. Microcopy rules

- Short sentences. One idea per sentence. Reading level: early secondary.
- FA and EN copy written natively, not machine-translated word-for-word;
  both reviewed (doc 10).
- Numbers in copy come from reference data via placeholders, never typed
  twice — change the data, the sentence updates.
- Encouragement is specific ("You found the carrying capacity!"), never
  generic confetti spam; celebration animation respects reduced motion.
- Error copy blames the app, not the user: "We couldn't load that run"
  not "Invalid input."

## 13. Visual polish checklist (per screen, before merge)

- [ ] Spacing from the 4-pt scale only; no one-off margins.
- [ ] Type scale tokens only; no ad-hoc font sizes.
- [ ] Alignment: labels, values, chart edges share grid lines.
- [ ] RTL mirror verified in Persian (icons that imply direction flip;
      charts and scientific diagrams do not).
- [ ] Dark and light themes both checked; no pure-black/white surfaces.
- [ ] Touch targets ≥ 44×44 px; slider thumbs ≥ 28 px.
- [ ] Focus ring visible on every interactive element (keyboard pass).
- [ ] Text truncation tested with longest FA and EN strings at 200% zoom.
- [ ] Thumbnail/screenshot of the screen added to the PR for review.

## 14. Performance of polish (cross-ref doc 09)

- Skeleton screens must not cause layout shift (CLS budget in doc 09).
- Thumbnails generated off the main thread or during idle time.
- Chart rendering uses canvas with devicePixelRatio cap; DOM charts only
  for small static tables.
- Search index built at build time, loaded lazily, ≤ 300 KB gzipped.

## 15. Telemetry-free quality signals

Biovia ships without tracking. Quality is measured by:

- Opt-in, local-only diagnostics screen (app version, save count, last
  error) the user can copy into a bug report.
- CI screenshot diffs for the 20 most-used screens, FA + EN, light + dark.
- Manual beginner testing each release (doc 10 QA matrix).

## 16. Design tokens (single source of truth)

All polish values live as tokens; hard-coded values in components fail lint.

| Token group | Examples | Rule |
|---|---|---|
| Spacing | `space.1`…`space.12` (4-pt) | No arbitrary px in layout |
| Radius | `radius.sm/md/lg/full` | Cards lg, chips full |
| Type | `text.caption/body/title/display` | Line-height paired per token |
| Colour | semantic only (doc 13) | No raw hex outside token file |
| Elevation | `elev.0/1/2` | Max 2 levels above canvas |
| Motion | `motion.fast/base/slow` | Disabled under reduced motion |
| Z-index | `z.canvas/panel/overlay/toast` | Named layers, no magic 9999 |

- Tokens exist for light and dark; a component never branches on theme
  itself, it only consumes semantic tokens.
- Persian typography tokens differ: line-height +0.15, no letter-spacing
  (it breaks joined script), numerals per doc 10.
- Token changes require screenshot-diff review of the 20 core screens.

## 17. Component inventory (build once, reuse everywhere)

| Component | Used for | Polish requirements |
|---|---|---|
| `ParamSlider` | Every sim parameter | Unit, range ticks, numeric pair, log badge |
| `HonestyBadge` | Tier A–D label | Tap explains tier in plain words |
| `ChartCard` | All charts | Title, unit axes, summary, export menu |
| `EventLog` | Sim events | Plain FA/EN, time-stamped, filterable |
| `SpeciesCard` / `OrganelleCard` | Reference entities | Image/icon, key facts, source line |
| `RunCard` | Library items | Thumbnail, tier, duplicate/delete/undo |
| `CoachMark` | Onboarding | One at a time, anchored, skippable |
| `EmptyState` | Zero-data screens | Illustration + single next action |
| `Toast` | Confirmations/undo | ≤ 1 visible, 8 s when it has an action |
| `DetailSheet` | Tap-through info | Draggable, focus-trapped, ESC closes |

- A new screen composed from existing components needs no new polish
  review beyond layout; a new component needs the full §13 checklist.
- Components ship with FA/EN, light/dark, and 200%-zoom storybook states.

## 18. Notifications, toasts, and interruptions

- Toasts confirm completed actions ("Run saved", "Exported CSV"); they
  never announce things the user can already see happen.
- Nothing interrupts a running simulation: update prompts, tips, and
  mission-complete banners queue until the user pauses or leaves.
- Sound is off by default; optional subtle UI sounds respect the system
  silent switch and are never the only feedback channel.
- Haptics (mobile) only on snap/complete/error, light, and disableable.

## 19. Settings that count as polish

- Language (FA/EN), theme (system/light/dark), text size (3 steps),
  quality (auto/high/balanced/battery), reduced motion (system/on/off),
  number format (Persian/Latin digits in FA UI), units where dual systems
  exist (µm/nm; °C only — no Fahrenheit in a science app, stated kindly).
- Every setting applies instantly, persists, and is reachable in ≤ 2 taps
  from any screen via the header.
- "Reset all settings" keeps user runs and library untouched, and says so.

## 20. Sharing and print

- Share sheet offers: image (chart/canvas), run file (JSON), copy summary
  text. Shared images carry a small "Biovia • EXP-073 • Simplified model"
  footer so honesty survives the screenshot leaving the app.
- Print stylesheet: charts and tables only, black on white, page numbers,
  no dark backgrounds eating ink.
- Deep links (`biovia://experiment/EXP-073`) open the exact experiment;
  unknown IDs land on search with the ID prefilled, not an error page.

## 21. Polish audit cadence

- Per release: screenshot diff (20 screens × FA/EN × light/dark),
  bare-number audit, truncation pass at 200% zoom, keyboard-only pass.
- Per quarter: reference-data review dates checked; anything unreviewed
  for > 24 months is flagged in the data file (not silently trusted).
- Polish bugs are filed with screenshot + screen ID + language/theme;
  "looks off" without a screenshot is returned for one, kindly.

## 22. Acceptance criteria

- [ ] Kill the app mid-run; relaunch restores workspace exactly.
- [ ] Export → delete → import round-trips a run bit-identically.
- [ ] Every chart passes §6 checklist in screenshot review.
- [ ] Library with 200 saves scrolls at 60 fps on the weak-device profile.
- [ ] No screen shows a bare number without unit/context (audit grep +
      manual pass).
- [ ] First-run to first completed experiment ≤ 5 minutes, ≤ 2 taps to
      start, verified with a zero-knowledge tester.
