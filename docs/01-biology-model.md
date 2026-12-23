# 01 — The Biology Model: Entities, Levels, Relationships

> The data model underneath the zoom: what kinds of things exist in Biovia, how they contain each other, and what every entity must declare about itself.

| Field | Value |
|---|---|
| Project | Biovia — interactive biology lab |
| Status | Planning specification — not yet built |
| Languages | Persian (RTL) and English (LTR), both first-class |
| Creator | Amin |
| Creator on Telegram | @mozrd |
| Creator on Rubika | @angosht0 |
| Core journey | Human body → organ → tissue → cell → organelle → DNA / protein |

## Purpose of this document

Rendering can be rebuilt; content structure is forever. This document defines the entity model that Explore, Missions, Library, quizzes, and review all share, so a fact is authored once, labelled once, and reused everywhere.

The model is deliberately small. Biovia is a teaching model of human biology `[Simplification]`, not a research ontology, and every simplification is recorded in the data rather than hidden in code.

## Honesty labels

Every scientific or technical claim in Biovia carries one of these labels. Removing a label to make copy sound stronger is not allowed.

| Label | Meaning | Example |
|---|---|---|
| `[Verified fact]` | Consistent with a reputable biology source | The heart has four chambers |
| `[Simplification]` | True in outline, detail deliberately omitted | Cell membrane shown as a double wall |
| `[Illustrative]` | Shape aids understanding, not to scale | Organelles enlarged so they can be tapped |
| `[Estimate]` | Approximate number with uncertainty | Approximate number of cells in the body |
| `[Not medical advice]` | General education, never diagnosis or treatment | How a kidney filters blood |
| `[Planned]` | Not yet built or not yet tested | A mission mode in a future release |

## 1. The six levels

Containment is the primary relationship in the whole system.

- **Body:** one human, organised into systems such as circulatory and nervous
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Organ:** heart, lungs, kidney, liver, brain, stomach, skin, bone, muscle groups
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Tissue:** epithelial, connective, muscle, and nervous tissue families `[Verified fact]`
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Cell:** specialised types such as cardiomyocyte, neuron, hepatocyte, red blood cell
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Organelle:** nucleus, mitochondria, ribosome, endoplasmic reticulum, Golgi, lysosome, membrane
  - Performance check: measure this on the weak-system profile before calling it done.
- **Molecule:** DNA, messenger RNA, transfer RNA, amino acids, folded proteins
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Entity record

Every tappable thing carries the same honest paperwork.

- **Identity:** stable id, level, parent id, system membership where relevant
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Names:** plain-language name and scientific name, in fa and en
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Function:** one plain sentence first, one deeper sentence behind 'show more'
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Scale:** typical size range with unit, labelled `[Estimate]` where approximate
  - Performance check: measure this on the weak-system profile before calling it done.
- **Honesty:** label per claim, not per entity, because one entity mixes fact and illustration
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Source:** reference for the content, stored with the record, shown on demand
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Relationships beyond containment

Containment explains structure; these explain behaviour.

- **Part-of:** chamber part of heart, alveolus part of lung — the zoom backbone
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Made-of:** tissue made of cell types, organ made of tissue types
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Works-with:** heart works with lungs in circulation, shown as gentle highlights
  - Performance check: measure this on the weak-system profile before calling it done.
- **Produces:** ribosome produces protein, mitochondrion produces ATP `[Simplification]`
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- **Carries:** red blood cell carries oxygen; messenger RNA carries the gene copy
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Relationships are authored data with labels, never inferred by rendering code
  - Check: a first-time user can find this without being told a technical term first.

## 4. Systems view

The body level groups organs without breaking the zoom path.

- **Systems are lenses, not separate worlds:** circulatory, respiratory, nervous, digestive, skeletal, muscular
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Selecting a system highlights its organs in place on the body
  - Performance check: measure this on the weak-system profile before calling it done.
- An organ belongs to one primary system for navigation, others listed as links
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- System content states the shared job in one plain sentence `[Simplification]`
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Zooming from a system still passes through organ, tissue, cell in order
  - Check: a first-time user can find this without being told a technical term first.
- No system gets its own home-screen entry; systems live inside Explore
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Scale and size honesty

Orders of magnitude are the lesson; faking them silently is the crime.

- Each level declares a typical real size range with units `[Estimate]`
  - Performance check: measure this on the weak-system profile before calling it done.
- On-screen sizes are distorted for visibility and labelled `[Illustrative]`
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- A scale bar and a familiar comparison anchor each level, such as a hair width
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Transitions state that zoom is illustrative, not a literal camera flight
  - Check: a first-time user can find this without being told a technical term first.
- Counts such as cells per body are ranges with uncertainty, never exact theatre
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Relative sizes inside one level stay roughly truthful where feasible
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Content scope for version 1

Deep on a few paths beats shallow on everything.

- Complete zoom paths for heart, lungs, kidney, and brain `[Planned]` scope
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Overview-only organs are labelled as overview, with no fake deep levels
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- One hero cell type per tissue family, fully modelled, others listed
  - Check: a first-time user can find this without being told a technical term first.
- Core organelles in every hero cell; specialised structures where relevant
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- One complete gene-to-protein story, told with a real example gene `[Planned]`
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Scope cuts remove whole paths cleanly instead of thinning every path
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Specialisation story

Cells differ because their jobs differ; the model must say how.

- Each cell type declares its job, its shape reason, and its organelle emphasis
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Muscle cells emphasise contractile fibres and mitochondria `[Verified fact]` in outline
  - Check: a first-time user can find this without being told a technical term first.
- Neurons emphasise long extensions and signalling structures
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Red blood cells lack a nucleus in mammals `[Verified fact]` — a teaching gift
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Comparisons between two cell types are a first-class Library activity
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Specialisation claims carry labels; textbook simplifications are marked as such
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. DNA and protein model

Instructions to workers, in five honest steps.

- **Gene:** a DNA section carrying instructions for one protein `[Simplification]`
  - Check: a first-time user can find this without being told a technical term first.
- **Copy:** messenger RNA carries a working copy out of the nucleus
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Read:** a ribosome reads the message in three-letter words
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Build:** amino acids join in order into a chain
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Fold:** the chain folds into a working protein shape `[Illustrative]` folding
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Regulation, mutation, and repair are 'show more' depth, not first-path content
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Data validation

The schema is a science editor that never sleeps.

- Schema tests reject entities missing names, labels, sources, or parents
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **Orphan detection:** every entity except body has exactly one containment parent
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Level discipline:** a cell cannot parent an organ; levels nest in order
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Translation completeness:** fa and en names and functions both required
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Unit checks:** sizes carry units and plausible ranges per level
  - Performance check: measure this on the weak-system profile before calling it done.
- Broken relationship targets fail CI before they reach a learner
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Extensibility without chaos

New content plugs into the model; it does not fork it.

- New organs reuse tissue and cell types instead of duplicating records
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- New missions reference entity ids, never copied fact strings
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Glossary entries are generated from entity records plus authored extras
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Review cards derive from visited entities, so content fixes propagate
  - Performance check: measure this on the weak-system profile before calling it done.
- Model changes require a migration note and a schema version bump
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Plant or microbe journeys would add roots, not rewrite human content `[Planned]`
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Entity record sketch

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | yes | Stable, never reused |
| `level` | enum | yes | body, organ, tissue, cell, organelle, molecule |
| `parentId` | string | yes except body | Containment backbone |
| `namePlain` | {fa, en} | yes | Beginner words first |
| `nameScientific` | {fa, en} | yes | Shown second, never alone |
| `functionPlain` | {fa, en} | yes | One sentence |
| `functionDeep` | {fa, en} | no | Behind 'show more' |
| `sizeRange` | {min, max, unit} | yes | Labelled `[Estimate]` in UI |
| `claims[]` | list | yes | Each with honesty label and source |
| `relations[]` | list | no | part-of, made-of, works-with, produces, carries |

## Example containment chain

Body → circulatory system → heart → cardiac muscle tissue →
cardiomyocyte → mitochondrion, and nucleus → DNA → gene →
messenger RNA → ribosome → protein. Every arrow is authored, labelled data.

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | The six levels | Body |
| 2 | Entity record | Identity |
| 3 | Relationships beyond containment | Part-of |
| 4 | Systems view | Systems are lenses, not separate worlds |
| 5 | Scale and size honesty | Each level declares a typical real size range with units `[Estimate]` |
| 6 | Content scope for version 1 | Complete zoom paths for heart, lungs, kidney, and brain `[Planned]` scope |
| 7 | Specialisation story | Each cell type declares its job, its shape reason, and its organelle emphasis |
| 8 | DNA and protein model | Gene |
| 9 | Data validation | Schema tests reject entities missing names, labels, sources, or parents |
| 10 | Extensibility without chaos | New organs reuse tissue and cell types instead of duplicating records |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] Body — The six levels
- [ ] Organ — The six levels
- [ ] Tissue — The six levels
- [ ] Identity — Entity record
- [ ] Names — Entity record
- [ ] Function — Entity record
- [ ] Part-of — Relationships beyond containment
- [ ] Made-of — Relationships beyond containment
- [ ] Works-with — Relationships beyond containment
- [ ] Systems are lenses, not separate worlds — Systems view
- [ ] Selecting a system highlights its organs in place on the body — Systems view
- [ ] An organ belongs to one primary system for navigation, others listed as links — Systems view
- [ ] Each level declares a typical real size range with units `[Estimate]` — Scale and size honesty
- [ ] On-screen sizes are distorted for visibility and labelled `[Illustrative]` — Scale and size honesty
- [ ] A scale bar and a familiar comparison anchor each level, such as a hair width — Scale and size honesty
- [ ] Complete zoom paths for heart, lungs, kidney, and brain `[Planned]` scope — Content scope for version 1
- [ ] Overview-only organs are labelled as overview, with no fake deep levels — Content scope for version 1
- [ ] One hero cell type per tissue family, fully modelled, others listed — Content scope for version 1
- [ ] Each cell type declares its job, its shape reason, and its organelle emphasis — Specialisation story
- [ ] Muscle cells emphasise contractile fibres and mitochondria `[Verified fact]` in outline — Specialisation story
- [ ] Neurons emphasise long extensions and signalling structures — Specialisation story
- [ ] Gene — DNA and protein model
- [ ] Copy — DNA and protein model
- [ ] Read — DNA and protein model
- [ ] Schema tests reject entities missing names, labels, sources, or parents — Data validation
- [ ] Orphan detection — Data validation
- [ ] Level discipline — Data validation
- [ ] New organs reuse tissue and cell types instead of duplicating records — Extensibility without chaos
- [ ] New missions reference entity ids, never copied fact strings — Extensibility without chaos
- [ ] Glossary entries are generated from entity records plus authored extras — Extensibility without chaos

## Risks and failure modes

| Risk | Warning sign | Response |
|---|---|---|
| Cluttered interface | A beginner hesitates or taps randomly | Remove choices; hide advanced tools until needed |
| Inaccurate science claim | A number or shape with no source | Add a label and source, or remove the claim |
| Slow on weak hardware | Frame rate drops during zoom | Lower adaptive quality and level of detail |
| Getting lost while zooming | User cannot say where they are | Breadcrumb trail and back button always visible |
| Incomplete translation | English text inside the Persian UI | Translation-key completeness test in CI |
| Oversized assets | Long first load | Compression, lazy loading, and a size budget |

## How to verify

1. Run the app on the weak-system profile, not only on the development machine.
2. Start from the home screen with at most three choices and reach a cell unaided.
3. Travel the full body-to-DNA path, checking breadcrumb and scale at every level.
4. Switch between Persian and English; no missing strings, no broken layout.
5. Spot-check three random science claims against their sources and labels.
6. Repeat the same journey by keyboard and with reduced motion enabled.
7. Record the result with screenshots and measured numbers in PROGRESS.md.

## Open questions

- Which organs are complete in version 1, and which are overview-only?
- Are 3D models sourced or procedural, and what is each model's licence?
- What exactly is the minimum target hardware, and on what device is it tested?
- Who is the reference science source per area, and how often is it reviewed?

---

Biovia is created by **Amin** — Telegram: [@mozrd](https://t.me/mozrd) · Rubika: @angosht0

This document is a planning specification `[Planned]`; wherever it describes a capability that is not built yet, do not treat it as existing fact.
