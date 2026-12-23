# Biovia — Deep Documentation

> One continuous zoom from whole body to DNA. Honest biology, beginner-first, weak-PC-first.

Status: normative design specification. Implementation must match these documents;
where code and doc disagree, one of them is a bug — fix both in the same change.

## Contents

1. [What Biovia is](#what-biovia-is)
2. [The zoom continuum](#the-zoom-continuum)
3. [How to read these documents](#how-to-read-these-documents)
4. [Document map](#document-map)
5. [Global invariants](#global-invariants)
6. [System architecture at a glance](#system-architecture-at-a-glance)
7. [Core shared types](#core-shared-types)
8. [Global performance budgets](#global-performance-budgets)
9. [Content and data provenance](#content-and-data-provenance)
10. [Accessibility and language](#accessibility-and-language)
11. [What Biovia deliberately is not](#what-biovia-deliberately-is-not)
12. [Implementation order](#implementation-order)
13. [Testing strategy (global)](#testing-strategy-(global))
14. [Risks and open decisions](#risks-and-open-decisions)
15. [Glossary](#glossary)
16. [Acceptance checklist for the whole product](#acceptance-checklist-for-the-whole-product)

## What Biovia is

Biovia is a single, continuous, zoomable model of a living human body: start at the
whole person, dive through organ systems, organs, tissues, and cells, and end at DNA,
RNA, and proteins — without a loading screen, a scene cut, or a change of metaphor.
Every scale is the same world, the same camera, and the same selection model.

It is a learning and exploration tool, not a medical device. It must never present a
diagnosis, a patient-specific prediction, or a treatment recommendation. Physiology
values are textbook-typical ranges for a healthy adult, labelled as such in the UI.

The product promise, in one sentence: **a beginner can go from "where is the liver?"
to "how does a liver cell read a gene?" in under five minutes, unaided, on a weak PC,
and every step in between is scientifically honest.**

## The zoom continuum

The defining mechanic is a logarithmic zoom across roughly nine orders of magnitude.
Scales are named bands on one axis, not separate screens:

| Band | Approx. size | What the user sees | Primary doc |
| --- | --- | --- | --- |
| Body | 1.7 m | Whole person, posture, surface anatomy | 03-body-atlas |
| System | 10-80 cm | Skeleton, muscles, circulation, nerves as layers | 03-body-atlas |
| Organ | 1-30 cm | Heart, liver, lung, brain with internal structure | 03-body-atlas |
| Tissue | 0.1-10 mm | Epithelium, muscle fibres, alveoli, nephrons | 03 / 04 |
| Cell | 5-100 um | Membrane, organelles, cytoskeleton, nucleus | 04-cell-dna |
| Organelle | 0.1-10 um | Mitochondrion, ribosome, Golgi, chromatin fibre | 04-cell-dna |
| Molecular | 1-100 nm | DNA double helix, RNA, proteins, membranes | 04 / 06 |
| Atomic (schematic) | 0.1-1 nm | Bases, amino acids — schematic, never fake quantum | 06-genetics-molecular |

Bands overlap deliberately. At every boundary both representations exist for a while
and cross-fade, so the user never watches one model pop out and another pop in.
See `02-zoom-lod-system.md` for the exact handover mathematics.

## How to read these documents

Read in numeric order for a first pass; each document is also self-contained enough
to implement from alone. Conventions used in every file:

- **MUST / MUST NOT** are acceptance criteria, not suggestions.
- Numbers in budget tables are enforced by CI performance tests, not aspirations.
- TypeScript interfaces are the contract. Field names, units, and ownership rules in
  code blocks are normative; renaming a field means updating the doc in the same PR.
- Units are SI internally (metres, seconds, pascals, mol/L). Display units are a
  presentation-layer conversion and never leak into simulation state.
- "Weak PC" always means the floor machine defined in the performance section below.
- Persian (fa, RTL) and English (en, LTR) are both first-class. Any string, label,
  or layout that only works in English is unfinished work.

## Document map

| File | Owns | Does not own |
| --- | --- | --- |
| README.md (this file) | Vision, invariants, global budgets, glossary | Implementation detail |
| 01-graphics-renderer.md | WebGPU/WebGL2 renderer, instancing, shaders, picking, post | What is drawn at which zoom (doc 02) |
| 02-zoom-lod-system.md | Log camera, LOD bands, streaming, cross-fades, culling | Mesh authoring (03), cell content (04) |
| 03-body-atlas.md | Anatomy data model, layers, organs, labels, clipping | Physiology behaviour (05) |
| 04-cell-dna.md | Cell scene, organelles, nucleus, chromatin, DNA geometry | Inheritance/genetics logic (06) |
| 05-physiology-simulation.md | Systems simulation, ODEs, homeostasis, coupling | Rendering of flows (01-02) |
| 06-genetics-molecular.md | Genome model, variants, inheritance, molecular tools | DNA 3D geometry (04) |

## Global invariants

These hold across every subsystem. A change that breaks one is a design change and
needs an explicit decision record, not a quiet PR.

1. **One world, one camera.** No scene cuts between scales; zoom is continuous.
2. **Honest scale.** Relative sizes inside a band are true to the stated scale.
   Where compression is unavoidable (e.g. DNA inside a nucleus), the UI says so.
3. **Honest mechanism.** No invented biology. Simplified models state their
   simplification in plain language next to the control that enables them.
4. **Beginner first.** The first screen offers at most three obvious actions.
   Advanced panels exist but are hidden until the user asks for them.
5. **Weak PC first.** Every feature ships with its floor-machine cost measured.
6. **Offline capable.** After first download, core atlas/cell/genetics content
   works with no network. Optional packs stream but never block the core.
7. **No account, no tracking.** No analytics identifier, no telemetry by default.
8. **Deterministic simulation.** Same seed + same inputs = same result, so a
   teacher can reproduce exactly what a student saw.

## System architecture at a glance

```text
+---------------------------------------------------------------+
| UI shell (fa/en, RTL-aware)  panels, labels, missions, quiz   |
+-------------------+-------------------------------------------+
| Interaction       |  camera, picking, selection, annotations  |
+-------------------+-------------------------------------------+
| Zoom / LOD (02)   |  band manager, streaming, cross-fade      |
+---------+---------+----------+--------------+-----------------+
| Atlas   | Cell/DNA| Physio   | Genetics     | Content packs   |
| (03)    | (04)    | sim (05) | (06)         | (streamed data) |
+---------+---------+----------+--------------+-----------------+
| Renderer (01)  WebGPU primary / WebGL2 fallback, instancing   |
+---------------------------------------------------------------+
| Workers: decode, simulation step, genetics compute, search    |
+---------------------------------------------------------------+
```

Ownership: the renderer owns GPU resources and nothing else; content modules own
their data and emit renderable descriptions; the LOD system decides what is
resident; the UI never touches GPU objects. Cross-module communication goes
through the typed interfaces in each document, never shared mutable globals.

## Core shared types

```ts
export type BandId = 'body'|'system'|'organ'|'tissue'|'cell'|'organelle'|'molecular';
export type Locale = 'fa' | 'en';
export type QualityTier = 'floor' | 'balanced' | 'high';

export interface EntityId { readonly ns: string; readonly local: string; }
// e.g. { ns:'anatomy', local:'liver' }, { ns:'gene', local:'HBB' }

export interface ScaleFrame {
  band: BandId;
  /** log10 of metres per world unit at the focus point */
  logScale: number;
  /** focus point in the parent band's local coordinates, metres */
  focus: readonly [number, number, number];
}

export interface Selection {
  entity: EntityId;
  band: BandId;
  source: 'pick' | 'search' | 'mission' | 'deep-link';
}

export interface ContentPack {
  id: string;            // 'atlas-core', 'cell-hepatocyte', ...
  version: string;       // semver; cache key includes this
  bytes: number;         // compressed download size
  bands: BandId[];
  required: boolean;     // required packs block first paint, others never do
  sha256: string;        // verified before decode; mismatch = discard + refetch
}
```

`EntityId` is the universal join key: anatomy, physiology variables, genes, labels,
missions, and quiz questions all reference entities by `EntityId`, never by display
name. Display names are locale data and may change without breaking saved state.

## Global performance budgets

| Budget | Weak PC (floor) | Typical laptop | Hard rule |
| --- | --- | --- | --- |
| Reference machine | 2-core CPU, Intel UHD 620 / Vega 3, 8 GB RAM, cheap SSD | 4-core, Iris Xe / GTX 1650, 16 GB | Floor machine is the design target |
| Frame rate | 30 fps sustained, 33.3 ms frame | 60 fps, 16.7 ms frame | Never trade input latency for a prettier still |
| CPU main thread | <= 8 ms/frame | <= 5 ms/frame | Simulation/streaming off render critical path |
| GPU frame | <= 22 ms at 1280x720, DPR 1.0 | <= 12 ms at 1920x1080, DPR <= 1.5 | Adaptive resolution before frame-rate collapse |
| Draw calls | <= 180 / frame | <= 350 / frame | Instancing + merged static geometry mandatory |
| Triangles visible | <= 900k | <= 2.5M | LOD + frustum + occlusion culling enforce this |
| Instances visible | <= 60k | <= 200k | One instanced draw per archetype/material variant |
| Texture memory | <= 256 MB | <= 512 MB | KTX2/Basis, mipmaps always |
| Geometry memory | <= 180 MB | <= 400 MB | Meshopt/Draco decode in worker, budgeted upload |
| JS heap (app) | <= 350 MB | <= 700 MB | No per-frame allocation in hot loops |
| Streaming upload | <= 4 MB/frame, <= 25 MB/s sustained | <= 8 MB/frame | Queued uploads; a burst must never hitch |
| Cold start interactive | <= 4 s cached, floor machine | <= 2 s | First scene before optional packs finish |
| This subsystem | Whole app resident | <= 900 MB total process | <= 1.6 GB |

Quality tiers are chosen by a 2-second startup benchmark plus live frame-time
monitoring; the user can override. Dropping a tier reduces pixel ratio, instance
counts, and post effects — in that order — and never removes content the user is
currently looking at. See doc 01 for the adaptation ladder.

## Content and data provenance

- Anatomy follows a published anatomical ontology naming scheme; every structure carries its ontology identifier in data even when the UI shows a friendly name. No structure is invented to fill a gap — gaps are shown as gaps.
- Physiology constants cite a textbook-typical range in the data file itself (`source`, `range`, `unit`), so a reviewer can audit any number in seconds.
- Gene/variant example data is synthetic or textbook-classic (HBB, ABO, CFTR teaching examples). Real patient data is never bundled, requested, or accepted.
- Meshes, textures, and labels carry licence metadata in the pack manifest; a pack without licence metadata fails CI packaging.
- Counts shown in the UI (structures, genes, missions) are computed from data at runtime. Hard-coded marketing numbers in UI strings are a CI failure.

## Accessibility and language

- Full keyboard path: zoom (+/- and [ ]), orbit (arrows), select (Enter), back (Esc), search (/).
- Screen-reader announcements for band changes and selection changes, in the active locale.
- Colour is never the only encoding: systems also differ by pattern/label/icon.
- Reduced-motion setting disables camera inertia, pulsing highlights, auto-rotation.
- Text scales to 200% without clipping panels; 3D labels have a minimum screen size.
- fa UI is genuinely RTL (mirrored panels, correct bidi for gene symbols like HBB inside Persian sentences), not left-aligned Persian text.
- All interactive targets >= 40x40 px; usable with a cheap mouse and no hover.

## What Biovia deliberately is not

- Not a medical diagnostic or treatment tool; no symptom checker, ever.
- Not a photorealistic cadaver viewer; stylised, clean, clay-like clarity beats gore.
- Not a game with points for its own sake; missions teach, they do not grind.
- Not dependent on a connected AI service; everything works offline, deterministically.
- Not a video player; if it moves, the user can pause, scrub, and inspect it.
- Not a data-collection product; no account wall between a student and the content.

## Implementation order

1. Renderer skeleton + instancing + picking (doc 01) with a grey-box body.
2. Log camera + two bands + cross-fade (doc 02) proving the continuum on grey boxes.
3. Atlas core pack: skeleton, major organs, labels (doc 03).
4. One hero cell (hepatocyte) + nucleus + DNA helix (doc 04).
5. Physiology: circulation + respiration coupled, then homeostasis (doc 05).
6. Genetics: inheritance + variant viewer on the same DNA scene (doc 06).
7. Missions/quizzes only after the free-explore path passes beginner testing.

Each step ends with a beginner test: a person with no instructions completes the
step's core task unaided, observed, before the next step starts. Feature count is
never the gate; unaided first success is.

## Testing strategy (global)

### Unit tests
- Shared types: EntityId parse/format round-trip, ScaleFrame conversions, unit conversions.

### Integration tests
- Band handover: body->organ->cell->molecular scripted zoom keeps selection and focus.

### Visual / golden tests
- Screenshot set: 12 canonical views x 2 locales x 2 themes, perceptual diff in CI.

### Performance tests (CI, floor-machine profile)
- Scripted zoom tour on floor profile: frame-time p95, draw calls, memory ceiling.

### Test rules that apply everywhere
- Deterministic seeds for every randomised test; a flaky test is a bug, not noise.
- Golden images: perceptual diff + human-reviewed change log; blindly regenerating
  goldens in CI is forbidden.
- Performance tests fail on regression > 10% vs recorded baseline for the same
  scene, camera path, and quality tier.
- Every bug fix lands with a regression test that fails on the parent commit.
- Tests run headless (WebGPU via SwiftShader/Dawn, WebGL2 via ANGLE), no network,
  no real GPU required for logic tests.

## Risks and open decisions

| Risk / decision | Mitigation / current stance |
| --- | --- |
| WebGPU availability on school hardware | WebGL2 fallback is a full citizen, tested every CI run (doc 01) |
| Anatomy mesh licence and quality | Pack manifest licence gate; stylised in-house meshes preferred |
| Scope creep into clinical claims | Invariant 3 + UI copy review; physiology labelled textbook-typical |
| Content volume vs weak-PC storage | Core pack <= 120 MB; optional packs stream and evict LRU |
| Persian terminology quality | Glossary reviewed by a Persian-speaking biology teacher before release |
| DNA-in-nucleus scale honesty | Explicit 'not to scale' state + one-tap true-scale comparison (doc 04) |

## Glossary

| Term | Meaning in Biovia |
| --- | --- |
| Band | A named scale range on the zoom axis (body ... molecular) |
| Archetype | A reusable geometry+material pair drawn via instancing |
| Pack | A versioned, checksummed bundle of content for one or more bands |
| Focus | The point the camera orbits and zooms toward, in band-local metres |
| Handover | The overlap interval where two bands cross-fade |
| Floor machine | The weakest PC Biovia must run well on (see budgets) |
| Entity | Anything selectable: structure, cell part, gene, variable |
| Mission | A short guided task with a checkable completion condition |

## Acceptance checklist for the whole product

- [ ] Beginner reaches a DNA base pair from the home screen unaided in < 5 minutes.
- [ ] Scripted full zoom tour holds 30 fps p95 on the floor-machine profile.
- [ ] Every number in physiology/genetics UI traces to a sourced data field.
- [ ] fa and en both pass the full mission set with no untranslated strings.
- [ ] App works offline after first load; core pack <= 120 MB.
- [ ] No screen presents diagnosis, treatment, or patient-specific advice.
- [ ] All deep docs match the shipped interfaces (checked in release review).

## Appendix: cross-document contracts

- Selection events carry EntityId + BandId + source; subscribers must not mutate the payload.
- Deep links encode entity, band, and locale only — never camera float state that will rot.
- Saved state versioning: unknown future fields are preserved, unknown enum values degrade to body band.
- Settings (quality tier, motion, language, skin tone) persist locally; content progress persists locally; nothing leaves the device.
- Error surface: one plain-language toast system, fa/en, with a Diagnostics detail view for support.
- Release gate: beginner test script, floor-profile perf run, fa/en string audit, licence audit, doc/interface diff.
- Versioning: content packs version independently of app; app refuses packs newer than its schema with a calm update prompt.
- Support matrix published in About: OS/browser floor, GPU floor, storage needed for core pack.

### Definition of done for this document's subsystem

- [ ] Verified in implementation and covered by a test or review record: Selection events carry EntityId + BandId + source; subscribers must not mutate the payload.
- [ ] Verified in implementation and covered by a test or review record: Deep links encode entity, band, and locale only — never camera float state that will rot.
- [ ] Verified in implementation and covered by a test or review record: Saved state versioning.
- [ ] Verified in implementation and covered by a test or review record: Settings (quality tier, motion, language, skin tone) persist locally; content progress persists locally; nothing leaves the device.
- [ ] Verified in implementation and covered by a test or review record: Error surface.
- [ ] Verified in implementation and covered by a test or review record: Release gate.

## Detailed parameters and constants

Values below are normative defaults. Changing one requires updating its
test fixtures and, where a source is cited, the source record itself.

| Parameter | Value | Note |
| --- | --- | --- |
| Core pack size | <= 120 MB compressed | First download on slow school connections |
| Optional cache cap | 600 MB default, user-adjustable | LRU eviction, core pinned |
| First meaningful paint | <= 4 s floor / <= 2 s typical, cached | Grey-box body counts only if interactive |
| Beginner first success | DNA base pair < 5 min unaided | Observed test, not self-report |
| Locales at launch | fa (RTL) + en (LTR) | No locale ships partial |
| Themes | Light + dark, both legible in every band | Dark is not an inverted afterthought |
| Input floor | Mouse + keyboard; touch supported | No hover-only affordances |
| Storage floor | Core pack + cache within cap above | Warn before exceeding, never silently fill disk |
| Network | Optional after first load | Missions require core packs only |
| Accounts | None | Progress is local |
| Telemetry | None by default | Diagnostics are user-exported |
| Determinism | Seeded sim/genetics demos | Teacher reproducibility |

## Edge cases that must be handled

- User opens a deep link to a gene before its pack downloads: show the DNA band
  placeholder with the gene name and a download action, not a 404-style dead end.
- Saved selection refers to a tombstoned anatomy node: restore to its parent with a one-
  line explanation.
- Device has WebGL2 only and 4 GB RAM: floor tier, reduced instance caps, core content
  complete, optional packs on demand.
- fa locale with an English gene symbol in a sentence: bidi isolation keeps symbol and
  sequence order correct.
- User zooms during a mission tour: tour pauses, free exploration wins, resume is
  offered, progress is not lost.
- Storage quota denied by browser: run session-only, warn once in plain language, never
  crash.
- Reduced-motion + dark theme + 200% text together: layout and labels remain usable;
  this combination is in the visual test matrix.
- Teacher projects on a low-resolution classroom display: 1280x720 floor layout is the
  design case, not a shrink-to-fit accident.

## Implementation milestones for this subsystem

- M0 Grey-box continuum: renderer + log camera + two bands, beginner dive test.
- M1 Atlas core: skeleton, hero organs, labels, search fa/en.
- M2 Hero cell + DNA: hepatocyte, nucleus states, helix representations.
- M3 Physiology core: circulation + respiration + glucose loop, coupled exercise/meal
  presets.
- M4 Genetics core: teaching genes, variant explorer, Punnett/pedigree.
- M5 Missions + polish: guided dives, quizzes, accessibility audit, floor-profile perf
  sign-off.
- Each milestone ends with observed beginner testing and a doc/interface consistency
  review; features do not accumulate past a failed gate.

## Worked example

Worked example — the five-minute promise, timed: home screen (0:00) offers
Explore / Missions / Search. Explore shows the body with three obvious actions.
Tapping the liver (0:40) opens its panel; 'Dive deeper' (1:10) crosses organ ->
tissue -> hepatocyte with the liver kept as ghost context. Tapping the nucleus
(2:20), then a chromosome territory, then 'unspool' (3:10) reaches chromatin;
continued zoom (3:50) reaches the helix; tapping a base pair (4:20) shows A-T
pairing with letters and hydrogen bonds. Every step is reversible with Back,
and the breadcrumb reads Body > Digestive > Liver > Hepatocyte > Nucleus > DNA.

## Review questions for the implementing agent

- Which budget in this document does your change spend, and what is the measured floor-
  profile cost?
- What does a beginner see first, and what is hidden until they ask for it?
- Which numbers did you introduce, what are their sources and ranges, and which CI
  assertion guards them?
- Does the fa/RTL experience work as well as en/LTR, including bidi-sensitive symbols
  and sequences?
- What happens offline, on WebGL2-only hardware, and with reduced motion enabled?
- Which golden images change, and can you explain each change in one sentence a teacher
  would accept?
