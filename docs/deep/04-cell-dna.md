# 04 — Cell & DNA

> A crowded, living cell and an honest helix: from membrane transport to base pairs.

Depends on: docs 01-03. Shares the DNA scene with doc 06 (genetics logic).

## Contents

1. [Purpose and scope](#purpose-and-scope)
2. [Hero cell model](#hero-cell-model)
3. [Membrane and transport](#membrane-and-transport)
4. [Organelles in detail](#organelles-in-detail)
5. [Nucleus, chromatin, chromosomes](#nucleus,-chromatin,-chromosomes)
6. [DNA double helix geometry](#dna-double-helix-geometry)
7. [Transcription and translation scenes](#transcription-and-translation-scenes)
8. [Scale honesty rules (cell/DNA)](#scale-honesty-rules-(celldna))
9. [Performance budgets (cell/DNA)](#performance-budgets-(celldna))
10. [Testing](#testing)
11. [Anti-patterns (review blockers)](#anti-patterns-(review-blockers))
12. [Acceptance checklist](#acceptance-checklist)

## Purpose and scope

This document specifies the cell and DNA scenes: the hero cell (hepatocyte first,
then neuron, muscle fibre, red blood cell, immune cell, plant cell as a labelled
comparison), organelles, membrane, cytoskeleton, nucleus, chromatin, and the DNA
double helix down to base pairs. It owns geometry/behaviour of the cell and
molecular bands; genetics logic is doc 06, reusing this scene. The cell must feel
alive — crowded, moving, purposeful — without lying about scale or mechanism.

## Hero cell model

```ts
export interface CellModel {
  id: EntityId;                    // { ns:'cell', local:'hepatocyte' }
  diameterM: number;               // typical, e.g. 20e-6; shown in UI
  membrane: MembraneSpec;
  organelles: OrganelleInstance[];
  cytoskeleton: CytoskeletonSpec;
  inclusions: InclusionSpec[];     // glycogen granules, lipid droplets, ...
  notes: Record<Locale, string>;   // what makes this cell type special
}
export interface OrganelleInstance {
  kind: 'mitochondrion'|'nucleus'|'golgi'|'er-rough'|'er-smooth'|'lysosome'
       |'ribosome-field'|'vesicle'|'centrosome'|'vacuole'|'chloroplast';
  id: EntityId;
  transform: [number, number, number, number]; // position (m) + scale
  rotation: [number, number, number];
  interior?: string;               // dive scene id, e.g. 'mitochondrion-interior'
  function: Record<Locale, string>;// one plain sentence, sourced
}
```

One hero cell is modelled deeply; other types reuse organelle archetypes with
different counts/shapes/specialisations (neuron axon, muscle sarcomeres, RBC
biconcave disc with no nucleus — itself a teaching moment).

## Membrane and transport

- Bilayer surface with instanced phospholipid heads at organelle/molecular zoom; at cell zoom a clean translucent surface with embedded protein archetypes (channels, pumps, receptors).
- Transport is mechanistic and labelled: diffusion (random walk, gradient), facilitated diffusion (channel required), active transport (pump + ATP cost), osmosis (water movement, swell/shrink within honest limits).
- Particle counts capped by tier; concentration shown by density + numeric readout, never pretending 200 particles are 200 molecules — the panel states the representation ratio.
- Membrane proteins selectable; sodium-potassium pump cycle in 4 labelled, scrub-able, pausable steps.

## Organelles in detail

| Organelle | Geometry | Dive interior | Teaching point |
| --- | --- | --- | --- |
| Nucleus | Sphere + instanced pore complexes, double envelope | Chromatin -> chromosome -> DNA | Information storage/control |
| Mitochondrion | Capsule + folded cristae mesh | Matrix, ATP synthase instances, circular DNA note | Energy conversion, own DNA |
| Rough ER | Folded sheets + surface ribosome instances | Translation scene (doc 06 link) | Protein synthesis entry |
| Golgi | Stacked curved discs, budding vesicles | Vesicle trafficking paths | Modify, sort, ship |
| Lysosome | Sphere + enzyme particle field | pH indicator, digestion sequence | Breakdown/recycling |
| Ribosome | Two-subunit archetype, instanced in thousands | mRNA threading + tRNA cycle | Reading the message |
| Cytoskeleton | Instanced filament segments (3 types) | Motor protein walking demo | Structure + transport highways |

Animation is purposeful: vesicles travel ER->Golgi->membrane on cytoskeleton
tracks; mitochondria drift slowly; ribosomes advance codon by codon during
translation. Brownian jitter is subtle and reducible in settings. All animation
pauses with one button and respects reduced-motion.

## Nucleus, chromatin, chromosomes

The nucleus solves Biovia's hardest honesty problem: ~2 m of DNA in a ~6 um
nucleus. Three explicitly labelled representation states:

1. **Overview (not to scale):** chromosome territories as soft blobs, 46 in a
   human somatic cell, selectable; banner states the compression plainly.
2. **Chromatin fibre:** one region unspools — nucleosomes (histone beads with DNA
   wrapped, instanced) along a fibre, zoomable to the helix.
3. **True-scale comparison:** one tap shows real proportions (scale bar plus a
   familiar analogy in fa and en), because the honest number is more amazing
   than the fake picture.

Karyotype view: 23 pairs arranged, sex chromosomes labelled factually, linked to
doc 06 inheritance. Banding patterns are schematic and labelled so.

## DNA double helix geometry

```ts
export interface DnaScene {
  sequence: string;              // A/C/G/T, displayed region only
  startIndex: number;            // bp index of sequence[0] in gene context
  geneContext?: EntityId;        // e.g. HBB; drives doc 06 overlays
  risePerBpM: 0.34e-9;          // B-DNA textbook constants, metres
  radiusM: 1.0e-9;
  bpPerTurn: 10.5;
  representation: 'ribbon'|'ball-and-stick'|'space-filling'|'schematic';
}
```

- Backbones are tubes along two helical splines; base pairs are instanced
  archetypes (A-T, T-A, G-C, C-G) with app-wide identity colours plus letter and
  shape — never colour alone.
- Hydrogen bonds: 2 (A-T) vs 3 (G-C) dotted connectors at molecular zoom.
- Representations switch without losing position/selection: ribbon for reading,
  ball-and-stick for structure, space-filling for surface, schematic ladder for
  genetics exercises.
- Sequence strip stays in sync both ways (hover base <-> letter); fa UI keeps the
  sequence LTR with bidi isolation.
- Visible window capped (<= 2,000 bp floor tier); longer regions stream along the
  helix axis under doc 02 rules.

## Transcription and translation scenes

- Transcription: RNA polymerase travels the template strand, unwinding locally, building mRNA base by base; pairing enforced by data, pausable per base, strands labelled.
- Translation: ribosome + mRNA + tRNA cycle, codon table one tap away, amino-acid chain grows and folds schematically (doc 06 owns folding honesty).
- Speed 0.25x-4x and step-by-base/codon buttons; 'what just happened' caption in plain fa/en each step.
- Doc 06 variants inject here to watch codon consequences, with proofreading/repair shown as a toggleable honest layer.

## Scale honesty rules (cell/DNA)

- Every band shows a scale bar with a familiar comparison (cell vs hair width; DNA width vs cell).
- Particle-field representation ratios stated numerically in the panel.
- Compressed states carry a visible 'not to scale' chip; removing the chip requires making it to scale.
- Sizes are typical values with ranges; 'how big really?' shows the range.

## Performance budgets (cell/DNA)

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
| This subsystem | Cell instances (floor) | Ribosomes <= 8k, particles <= 6k, bp <= 2k | Ribosomes <= 30k, particles <= 20k, bp <= 6k |

## Testing

### Unit tests
- Helix geometry constants; complement pairing for all bases.
- Diffusion reaches equilibrium distribution within tolerance (seeded).
- Representation switch preserves selection and camera focus.

### Integration tests
- Dive tissue->hepatocyte->nucleus->chromatin->DNA->base pair and back.
- Inject doc 06 variant; watch codon/amino-acid change in translation.
- Sequence strip <-> 3D hover sync both ways, fa RTL included.

### Visual / golden tests
- Hero cell views; membrane cutaway; karyotype; helix representations x4.
- Not-to-scale chip visible in nucleus overview goldens.

### Performance tests (CI, floor-machine profile)
- Cell scene at floor caps holds budget during vesicle/translation animation.
- 2,000 bp helix scroll streaming: no hitch > 50 ms.

### Test rules that apply everywhere
- Deterministic seeds for every randomised test; a flaky test is a bug, not noise.
- Golden images: perceptual diff + human-reviewed change log; blindly regenerating
  goldens in CI is forbidden.
- Performance tests fail on regression > 10% vs recorded baseline for the same
  scene, camera path, and quality tier.
- Every bug fix lands with a regression test that fails on the parent commit.
- Tests run headless (WebGPU via SwiftShader/Dawn, WebGL2 via ANGLE), no network,
  no real GPU required for logic tests.

## Anti-patterns (review blockers)

- Empty sterile cell, organelles floating in void — cytoplasm is crowded; show it within caps or explain the simplification.
- Decorative DNA spiral whose bases do not match the sequence strip.
- Colour-only base identification.
- Hiding scale compression; the chip is not optional.
- Animation that cannot be paused, scrubbed, or reduced.
- Blurring plant/animal differences; chloroplast/cell wall labelled plant-specific.

## Acceptance checklist

- [ ] Beginner dives liver -> named base pair and can explain A-T pairing.
- [ ] All organelles selectable, one-sentence function in fa and en.
- [ ] Transcription/translation steppable, captioned, pausable.
- [ ] Scale bars, representation ratios, not-to-scale chips present and correct.
- [ ] Floor-tier cell scene holds budget with animation running.

## Appendix: scene composition rules

- Cytoplasm crowding: protein/particle field density is a tier parameter with a stated representation ratio, not an artistic afterthought.
- Organelle counts per cell type are data (typical ranges), sampled deterministically by seed so every student sees the same cell.
- Vesicle routes are authored paths on cytoskeleton tracks with speed from a stated schematic value.
- Membrane protein density scales with zoom band; channels/pumps/receptors keep identity colours app-wide.
- DNA window scrolling reuses instance buffers as a ring; sequence strip virtualises letters beyond the visible window.
- Chromatin fibre generation: nucleosome spacing data-driven, linker DNA visible at organelle band.
- Cell-type variants share archetypes; a new cell type is data + counts + special structures, not a new renderer path.
- Plant-cell comparison is a separate labelled scene; animal/plant differences are a mission, not a footnote.

### Definition of done for this document's subsystem

- [ ] Verified in implementation and covered by a test or review record: Cytoplasm crowding.
- [ ] Verified in implementation and covered by a test or review record: Organelle counts per cell type are data (typical ranges), sampled deterministically by seed so every student sees the same cell.
- [ ] Verified in implementation and covered by a test or review record: Vesicle routes are authored paths on cytoskeleton tracks with speed from a stated schematic value.
- [ ] Verified in implementation and covered by a test or review record: Membrane protein density scales with zoom band; channels/pumps/receptors keep identity colours app-wide.
- [ ] Verified in implementation and covered by a test or review record: DNA window scrolling reuses instance buffers as a ring; sequence strip virtualises letters beyond the visible window.
- [ ] Verified in implementation and covered by a test or review record: Chromatin fibre generation.

## Detailed parameters and constants

Values below are normative defaults. Changing one requires updating its
test fixtures and, where a source is cited, the source record itself.

| Parameter | Value | Note |
| --- | --- | --- |
| Hepatocyte diameter | ~20 um typical, range shown | Data field, not a constant in code |
| Ribosome instances | <= 8k floor / 30k typical | Stable-hash thinning |
| Particle field | <= 6k floor / 20k typical | Representation ratio stated |
| DNA window | <= 2,000 bp floor / 6,000 typical | Ring-buffer streaming along helix |
| DNA rise | 0.34 nm/bp | B-DNA textbook value |
| DNA radius | 1.0 nm | Backbone tube placement |
| Helix turn | 10.5 bp/turn | Right-handed B-DNA |
| H-bonds | A-T 2, G-C 3 | Dotted connectors, molecular band |
| Nucleus overview | 46 territories, not-to-scale chip | Compression stated plainly |
| Animation speeds | 0.25x-4x + step | Pause always available |
| Membrane proteins | Channels/pumps/receptors instanced | Identity colours app-wide |
| Scale bar | Every band, familiar comparison | fa + en analogies |

## Edge cases that must be handled

- User edits a base (doc 06) while translation is playing: playback pauses at the
  affected codon and explains the change before resuming.
- Representation switch ribbon -> space-filling mid-selection: selection and camera
  focus preserved, label re-anchors.
- RBC scene has no nucleus: dive attempts explain why, and offer the bone-marrow
  precursor story instead of a fake nucleus.
- Plant cell opened from animal-cell mission: clear banner that chloroplast/cell wall
  are plant-specific.
- Osmosis demo extremes: swell/shrink clamped to honest, non-lysing range for the
  teaching model, with the clamp stated.
- Sequence strip scrolled far from camera focus: 'centre on selection' action resyncs;
  hover sync never fights the user.
- Reduced-motion on: Brownian jitter and drift stop; step controls remain fully
  functional.
- Floor tier in a crowded cell: particle density thins by stable hash and the
  representation-ratio note updates to match.

## Implementation milestones for this subsystem

- C1: Hero hepatocyte static + organelle selection/labels.
- C2: Membrane transport demos + pump cycle.
- C3: Nucleus three states + chromatin fibre + karyotype.
- C4: DNA helix representations + sequence strip sync.
- C5: Transcription/translation scenes + variant injection hook for doc 06.
- C6: Additional cell types as data variants (neuron, muscle, RBC, immune, plant).

## Worked example

Worked example — scale honesty at the nucleus: overview shows 46 chromosome
territories in a 6 um nucleus with a 'not to scale' chip. Tapping the chip opens
the comparison: stretched out, the DNA in one cell is about 2 m; the nucleus is
about 6 um across — a ratio near 300,000:1, presented with a football-field-style
analogy in both languages. The wonder is the real number; the model never
pretends the overview picture is proportionally true.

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

## Deep dive: cell-type variants and molecular scene composition

### Cell-type variant matrix

| Cell type | Signature structures | Signature lesson |
| --- | --- | --- |
| Hepatocyte (hero) | Abundant ER, glycogen, detox enzymes note | One cell, many jobs; glucose handling |
| Neuron | Axon, dendrites, synapse terminal, myelin segments | Signal direction and speed, schematic timing |
| Cardiac muscle cell | Sarcomeres, intercalated discs, many mitochondria | Contraction + why the heart never rests |
| Red blood cell | Biconcave disc, haemoglobin field, no nucleus | Shape for surface area; sickle link (doc 06) |
| Macrophage (immune) | Pseudopods, phagosome/lysosome focus | Engulf and digest; innate immunity intro |
| Intestinal epithelial | Microvilli brush border, tight junctions | Absorption surface area |
| Plant cell (comparison) | Cell wall, chloroplast, large vacuole | Photosynthesis intro; labelled non-human |

Each variant reuses archetypes; the signature structures are the only new
geometry. A variant without a signature lesson is not added — cell types are
curriculum, not a collection to complete.

### Molecular scene composition rules

- Water/ion background particles are optional ambience with a stated ratio; they never
  obscure the molecule being studied and turn off in 'focus mode'.
- Protein archetypes (polymerase, ribosome, pump, channel) keep consistent
  shapes/colours across every scene they appear in.
- ATP/ADP, glucose, and amino-acid tokens are consistent icons with letters; energy
  currency is recognisable everywhere.
- Crowding increases with zoom-out within the molecular band and thins as the user
  focuses, via the same stable-hash rule as tissue density.

### DNA scene state machine

```ts
export type DnaMode = 'explore'        // free zoom/orbit, sequence strip synced
  | 'transcribe'                       // polymerase playback, steppable
  | 'translate'                        // ribosome playback, codon stepping
  | 'edit-variant'                     // doc 06 base editing, consequence live
  | 'compare';                         // reference vs variant side by side
export interface DnaSceneState {
  mode: DnaMode;
  focusBp: number;                     // centre of view, sequence offset
  selectedBp: number | null;
  playing: boolean;
  speed: 0.25 | 0.5 | 1 | 2 | 4;
}
```

Mode switches preserve focusBp/selection. Compare mode renders two windows of
the same scene description with a shared camera — it is not a second renderer
path and must meet the same floor budget with half-length windows.

### Accessibility in the cell/DNA bands

- Every organelle and base pair is reachable by keyboard cycling in a documented order;
  screen-reader text describes position relative to the cell ('near the membrane',
  'inside the nucleus').
- Base identity is letter + shape + colour; colour-blind-safe palette is the default,
  not a setting.
- Animation speed and jitter controls are in the scene toolbar, not buried in settings.

## Cell/DNA release gate

Before a cell pack is marked release-ready, all of the following hold:

- [ ] Organelle counts/shapes match data ranges; deterministic seed reproduces the cell.
- [ ] Membrane transport demos labelled with mechanism and representation ratio.
- [ ] Nucleus three states present; not-to-scale chip and true-scale comparison correct.
- [ ] Helix geometry constants and base pairing asserted by unit tests.
- [ ] Sequence strip sync verified both directions, fa RTL included.
- [ ] Transcription/translation steppable, captioned fa/en, pausable, speed-controlled.
- [ ] Floor-tier instance caps hold frame budget with animation running.
- [ ] Plant/animal differences labelled; no organelle presented in the wrong kingdom.

The cell is where students first meet molecular scale, so scale honesty here
sets the standard for the whole app. Any simplification that a reviewer finds
must be fixed or written into the panel before release; the gate above is the
checklist that forces that conversation to happen on time.
