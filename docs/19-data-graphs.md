# 19 — Data, Graphs & Reports

## 1. Purpose

Biology becomes science when observations become data. This document
specifies how Biovia records simulation data, shows it as graphs a
beginner can read, supports honest comparison between experiments, and
exports results for schoolwork — without turning the app into a
spreadsheet or lying with charts.

Audiences, in order: the learner asking "what happened?", the teacher
asking "what did they learn?", the older student asking "can I analyse
this properly?" Every view must serve the first audience; deeper views
layer underneath.

## 2. Principles

1. **Graphs answer questions, not decorate.** Each chart is titled with
   its question: "How many rabbits over time?" not "Population".
2. **No chart lies.** Zero-based axes for counts by default, labelled
   units, no truncated bars, no dual axes in beginner views, smoothing
   always disclosed and toggleable.
3. **Data is reproducible.** Every dataset carries world seed, rules
   diff, app version, and event log, so a result can be replayed
   (doc 17 §15).
4. **Live but calm.** Charts update at most 2×/second, never jitter;
   pausing the world pauses the chart; scrubbing time moves a cursor
   on every chart together.
5. **Export is a right.** CSV and PNG/PDF export are free, offline,
   and complete — no watermark, no account.

## 3. What is recorded

The simulation emits a time series per world run. Sampling: once per
simulated hour for populations, once per day for slow variables, plus
an event log for discrete happenings. Storage is columnar in memory
and delta-compressed in the world file; a 30-day run stays under 1 MB.

### 3.1 Series catalogue

| Series | Unit | Notes |
|---|---|---|
| Population per species | count | Alive individuals |
| Births / deaths per species | count/day | Deaths split by cause |
| Biomass per trophic level | kg (sim) | Labelled as simulation units |
| Plant/algae cover | % of area | By habitat zone if zoned |
| Dissolved oxygen | mg/L (sim) | Pond/water worlds |
| Water / soil nutrients | index 0–100 | Explained as "richness" |
| Temperature / light / rainfall | °C / % / mm | Environment drivers |
| Mean trait per species | trait units | e.g. mean speed, size |
| Genetic diversity | allele count | Genetics worlds only |
| Health / hunger averages | % | Welfare overview |

### 3.2 Event log

Timestamped, human-readable, filterable: births (first of species
highlighted), deaths by cause (predation, starvation, age, disease,
disaster), user edits, rule changes, weather events, mission goal
transitions. Each event can jump the timeline to its moment
(doc 17 §10). The log is the data behind "Why did that happen?"

### 3.3 Provenance block

Every dataset and export embeds: world title, file hash, seed, rules
diff from natural, behaviour-block diff, app version, simulation
version, start/end simulated dates, and sampling intervals. If two
exports differ, the provenance block must explain why.

## 4. Chart types

Deliberately small set, each excellent:

| Chart | Question it answers | Beginner default |
|---|---|---|
| Line (multi-series) | How did populations change? | Yes |
| Stacked area | Who makes up the community now vs then? | Explorer+ |
| Bar (snapshot compare) | Before vs after? | Yes |
| Food-web diagram | Who eats whom, how strongly? | Yes (lens) |
| Trait histogram | How varied is this population? | Genetics |
| Scatter (x vs y) | Do these two things move together? | Researcher |
| Sankey-lite energy flow | Where does energy go/lose? | Explorer+ |

No pie charts for time data; pie/donut allowed only for a single
snapshot composition with ≤6 slices and direct labels. No 3D charts,
ever. Chart rendering is custom Canvas/SVG with a data-table twin for
accessibility (§9), not a heavy charting dependency, to protect
weak-system performance and bundle size.

## 5. The Data view layout

Opened from the world ("Data" button) or mission debrief:

```
┌────────────────────────────────────────────────────────────┐
│ Question picker: [Populations ▾] [Compare runs] [Export]   │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ Main chart (≥60% height) with event annotations      │   │
│ └──────────────────────────────────────────────────────┘   │
│ Species toggles (chips with colour + pattern + name)       │
│ Time range: [Day] [Week] [All]  cursor synced to timeline  │
│ Insight strip: 1–3 authored-rule observations (§6)         │
│ [See numbers] → data table   [What changed?] → events      │
└────────────────────────────────────────────────────────────┘
```

- Species chips toggle series; colours are colourblind-safe palette
  plus distinct dash/pattern per series (doc 21).
- Hover/tap/focus on a point reads out all visible values at that
  time in plain language: "Day 6, morning: 42 rabbits, 3 foxes."
- Annotations: user edits and rule changes appear as markers; tapping
  explains "You added 5 foxes here." Charts without annotations are
  considered a bug — cause must be visible next to effect.
- The bottom sparkline in the builder (doc 17 §4) is a miniature of
  the population chart and taps through to this view.

## 6. Insight strip (authored rules, no AI)

Deterministic, testable observation rules generate at most 3 plain
sentences, e.g.:

- "Rabbit numbers fell by more than half after day 8."
- "Algae rose while oxygen fell — these often move together."
- "Foxes appeared on day 3; rabbit births slowed after that."

Rules are templates with thresholds, unit-tested against fixture runs,
and phrased as observation, never proof of causation ("often move
together", "after", not "because") unless the simulation event log
directly supports the causal claim. Each insight has a "Show me" that
highlights the relevant chart region. Insights can be hidden; teachers
can disable them for assessment tasks.

## 7. Comparing experiments

The scientific core feature: **run comparison**.

- "Save this run" freezes dataset + provenance with a name
  ("With foxes", "Without foxes").
- Compare view overlays two (max three) runs: same chart, runs
  distinguished by line style, with a diff table (final populations,
  peak, extinction events, time to balance).
- A/B helper: "Change one thing and re-run" duplicates the world,
  prompts for the single change, keeps seed identical, and labels the
  pair as a controlled experiment. Changing a second thing warns —
  kindly — that the comparison is no longer controlled, and records
  the extra diff in provenance.
- Classroom use: teacher exports a starting world; students return
  run files; teacher overlays class results locally. No cloud needed.

## 8. Statistics (layered)

- **Sprout:** biggest/smallest, more/fewer, first/last. No averages.
- **Explorer:** mean, median (explained as "middle value"), range,
  percent change, with worked examples on the learner's own data.
- **Researcher:** standard deviation, correlation coefficient with a
  plain-language strength label and the causation warning, linear
  trend line with R² available in the table view.

Statistics are computed from the recorded series, shown with the
formula in words, and exported with the CSV. No statistic appears
without its sample size and time window.

## 9. Accessibility of data

Full spec in doc 21. Data-specific requirements:

- Every chart has a synchronized data table ("See numbers") with
  proper headers, reachable by keyboard, screen-reader navigable.
- Chart summary sentence auto-generated from templates for screen
  readers: trend, peak, final value per visible series.
- Sonification (optional, off by default): pitch maps to selected
  series value while scrubbing; volume-capped, with visual twin.
- Patterns + labels in addition to colour; minimum 4.5:1 text contrast;
  chart lines ≥2 px; focus indicator visible on data points.
- Numbers use locale formatting (fa: Persian digits optional setting,
  decimal separator respected) without changing exported CSV format.

## 10. Export formats

| Format | Contents | Use |
|---|---|---|
| CSV (UTF-8, BOM for Excel) | Tidy long table + provenance header comments | Analysis, school |
| CSV wide | One column per series | Spreadsheet charting |
| PNG | Chart image, 2× scale, title + provenance footer | Reports, slides |
| PDF report | 1–4 pages: question, chart(s), events, conclusion prompt, provenance | Homework, portfolio |
| `.biovia` run | World + dataset + journal | Replay, teacher review |
| JSON | Full dataset + schema version | Advanced students, tooling |

Export dialog shows exactly what will be included (author nickname,
notes, journal) with strip options, mirroring doc 17 §16. Filenames
default to `world-name_2026-12-23_populations.csv` style: sortable,
no spaces, no personal data beyond the world title the user chose.

CSV schema (long form):

```
day,hour,series,species,value,unit
3,6,population,rabbit,42,count
3,6,population,fox,3,count
```

Provenance rides as leading `#` comment lines in CSV and as a
`provenance` object in JSON. Parsers in tests must round-trip both.

## 11. Reports

The PDF report is a learning artefact, not a printout dump:

1. My question (learner-written, prompted)
2. My prediction
3. What I changed (from provenance diff, humanised)
4. Chart(s) with annotations
5. What happened (event highlights)
6. My explanation (learner-written, sentence starters offered)
7. What I would test next

Sentence starters in fa/en support writing without doing it for the
learner. Reports render locally; fonts embedded for Persian shaping.

## 12. Performance and storage

- Series stored as typed arrays; chart decimation (min/max bucket)
  keeps rendering O(pixels), not O(points), for 10k+ point series.
- Recording overhead budget: ≤5% of simulation tick time.
- Long runs: sampling interval adapts (hourly → daily) after 90
  simulated days, disclosed in provenance; event log keeps discrete
  events regardless.
- Deleting a run's data is one tap and actually deletes (doc 24).

## 13. Integrity and correctness

- Population series must reconcile with entity counts at sample times
  (invariant tests, doc 22).
- Births − deaths = Δpopulation per species per interval, or the
  dataset is flagged corrupt and the UI says so plainly.
- Replay from provenance reproduces series exactly (determinism test
  across OSes in CI, doc 23).
- Unit labels come from the simulation's unit registry; a series
  without a registered unit cannot be charted or exported.

## 14. Acceptance criteria

1. Beginner reads a population chart and answers "when were there
   most rabbits?" correctly in usability tests (≥80% first try).
2. Every chart annotation matches an event-log entry; no orphan markers.
3. A/B controlled experiment flow completable in ≤6 taps from a run.
4. CSV/PNG/PDF/JSON exports validate against schemas and round-trip.
5. Data table and chart values identical at every sampled point.
6. 30-day, 2,000-entity run: recording overhead ≤5%, file ≤1 MB data.

## 15. Open questions

- Live sensor-style "field data" import (real weather CSV) for
  Researcher band: attractive, needs import-safety review (doc 24).
- Shared class datasets via local network: deferred with all sync
  features until a privacy design exists.
