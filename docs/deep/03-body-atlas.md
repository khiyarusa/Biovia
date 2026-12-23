# 03 — Body Atlas

> A clay-clean, database-honest anatomy: systems as layers, organs that open, labels that teach.

Depends on: docs 01-02. Hands over to: doc 04 at tissue anchors; doc 05 drives flows.

## Contents

1. [Purpose and scope](#purpose-and-scope)
2. [Anatomical hierarchy](#anatomical-hierarchy)
3. [Layers and ghosting](#layers-and-ghosting)
4. [Mesh authoring standards](#mesh-authoring-standards)
5. [Centreline data for vessels and nerves](#centreline-data-for-vessels-and-nerves)
6. [Clipping, cutaway, and explosion](#clipping,-cutaway,-and-explosion)
7. [Labels, search, and info panel](#labels,-search,-and-info-panel)
8. [Body variation and respect](#body-variation-and-respect)
9. [Organ-to-tissue handover anchors](#organ-to-tissue-handover-anchors)
10. [Performance budgets (atlas)](#performance-budgets-(atlas))
11. [Data validation](#data-validation)
12. [Testing](#testing)
13. [Anti-patterns (review blockers)](#anti-patterns-(review-blockers))
14. [Acceptance checklist](#acceptance-checklist)

## Purpose and scope

The body atlas is Biovia's anatomical foundation: the whole person, organ systems
as toggleable layers, organs with internal structure, and the tissue blocks that
bridge into the cell band (doc 04). It must feel like a beautiful clay model a
child can pull apart — and be structured like a database an expert can audit.
In scope: anatomy data model, layers, meshes, labels, clipping/cutaway, search,
and organ->tissue handover anchors. Out of scope: physiology (doc 05), rendering
internals (doc 01).

## Anatomical hierarchy

```ts
export interface AnatomyNode {
  id: EntityId;                    // { ns:'anatomy', local:'liver' }
  parent: EntityId | null;         // part-of hierarchy, single parent
  system: SystemId;
  ontologyId: string;              // published anatomy ontology identifier
  names: Record<Locale, string>;   // fa + en required
  latin?: string;
  sizeM: [number, number, number]; // typical adult, metres
  massKg?: number;                 // typical adult, labelled as typical
  meshRef?: string;                // null for purely grouping nodes
  lodMeshRefs?: string[];
  anchor?: [number, number, number]; // label/dive anchor, body-local metres
  childBandAnchor?: EntityId;      // tissue/cell entry when diving (doc 02)
  functions: Record<Locale, string[]>; // plain language, max 3 bullets in UI
  seeAlso: EntityId[];             // curated, not auto-generated
}
export type SystemId = 'skeletal'|'muscular'|'circulatory'|'nervous'|'respiratory'
  |'digestive'|'urinary'|'endocrine'|'lymphatic'|'reproductive'|'integumentary';
```

Hierarchy is part-of; `system` is a classification. A structure displays in its
system layer while its part-of parent may be a body region. Both are data;
neither is inferred from names.

## Layers and ghosting

| Layer | Default | Notes |
| --- | --- | --- |
| Skin / surface | On, fades on dive | Stylised, diverse skin-tone options, no photorealism |
| Muscular | Off (toggle) | Major muscle groups, named, grouped by region |
| Skeletal | On when skin off | Named bones + groups for small bones |
| Circulatory | On | Arteries/veins as instanced tube segments; flow from doc 05 |
| Nervous | Off (toggle) | Brain, cord, major peripheral nerves; signals from doc 05 |
| Respiratory/digestive/urinary/endocrine | On (organs) | Organs individually selectable in their systems |
| Lymphatic | Off (toggle) | Nodes + vessels; honest 'simplified' note in panel |

Layer toggles never remove the selected entity: hiding its layer leaves it as a
highlighted ghost with a note. Ghosting (15-30% opacity, desaturated) is the
standard context treatment — the user always knows where they are in the body.

## Mesh authoring standards

- Stylised-clean topology: smooth clay surfaces, readable silhouettes, no scanned-cadaver noise. Beauty serves identification.
- Budgets: hero organs (heart, brain, liver, lungs) <= 60k triangles top LOD; standard organs <= 25k; bones <= 8k each, merged by region for body band.
- Vertex colours carry baked AO and regional tint; textures only where they teach (lung lobes, brain gyri suggestion), <= 1024px KTX2.
- Every mesh: watertight where clipping cuts it, outward normals, pivot at anatomical anchor, units metres, Y-up, facing +Z.
- Hero-organ interiors: heart chambers/valves, lung bronchi tree, kidney nephron block, brain regions, liver lobule block — each a selectable child node, not decoration.
- Vessels/nerves are generated tubes from centreline data, instanced segments with per-segment tint for flow/oxygenation state from doc 05.

## Centreline data for vessels and nerves

```ts
export interface Centreline {
  id: EntityId;
  kind: 'artery' | 'vein' | 'nerve' | 'duct' | 'airway';
  points: { p: [number, number, number]; r: number }[]; // body metres + radius
  parent: EntityId | null;         // branching tree
  flowVariable?: string;           // doc 05 variable driving speed/colour
}
```

Centreline data is curated and reviewed against anatomical references, simplified
honestly: capillary beds are tissue fields (doc 04 handover), not millions of
fake capillaries with invented paths. Schematic paths are labelled 'schematic'.

## Clipping, cutaway, and explosion

- One clipping plane (axial/coronal/sagittal presets + free drag) with capped cut surfaces for hero organs; uncapped hollow-shell cuts are a quality bug.
- Cutaway presets per hero organ ('open the heart', 'slice the kidney') are data: plane + ghost set + camera suggestion, usable by missions.
- Exploded view per system: parts translate along authored explode vectors by a 0..1 slider; labels follow; selection survives.
- Clip + ghost + explode compose without z-fighting or lost selection; tested as a matrix on hero organs.

## Labels, search, and info panel

- Labels follow doc 01; atlas priority by structure size and curriculum importance, so body band shows ~20 labels, not 200.
- Search indexes fa names, en names, Latin, and synonyms ('windpipe' -> trachea; Persian colloquial equivalents likewise); Enter dives to the result.
- Info panel is fixed: name (fa/en), one-sentence what-it-is, up to 3 function bullets, typical size/mass, 'dive deeper' when a child band exists, see-also chips. No wall of text.
- Every factual string traces to sourced data fields; facts typed into UI code are banned.

## Body variation and respect

- Default body is a neutral stylised adult; sex-specific anatomy is a respectful toggle presenting both variants factually, non-graphic, classroom-suitable.
- Skin-tone options (at least 6) apply to the surface layer; internal anatomy identical — a teaching point, stated plainly.
- No body is 'the normal one' against others; variation notes (e.g. appendix position) appear where relevant.
- Age variation is out of scope for v1 and stated as such; values labelled 'typical adult'.

## Organ-to-tissue handover anchors

Each hero organ declares where diving lands: liver -> lobule/hepatocyte field,
lung -> alveolus cluster, kidney -> nephron, heart -> cardiac muscle fibres,
brain -> cortical neuron field, gut -> villus. The anchor includes tissue-block
placement inside the organ mesh so doc 02's cross-fade opens the organ at the
exact focus point. Organs without a tissue interior dive to an 'inside this
organ' summary instead of a fake interior — an honest dead end beats an invented
one, and the roadmap note says what is coming.

## Performance budgets (atlas)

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
| This subsystem | Atlas resident (body+system) | <= 140 MB GPU | <= 260 MB |

## Data validation

- CI validates: fa+en names, ontology id, parent exists, no cycles, sizeM plausible (0.001-2 m), mesh refs resolve, anchors inside parent bounds.
- Duplicate display names within a locale flagged for disambiguation (left/right qualifiers).
- UI counts (bones, organs, systems) computed from data; test asserts UI count == data count.
- Licence metadata per mesh/pack enforced at packaging (README).

## Testing

### Unit tests
- Hierarchy integrity, search synonym resolution fa/en, layer/selection rules.
- Centreline tube generation: radius interpolation, branch continuity, caps.

### Integration tests
- Dive liver->tissue->cell and back with selection/label continuity (docs 02/04).
- Clip+ghost+explode matrix on heart/kidney/brain keeps selection/labels correct.
- Search 'windpipe' and its Persian equivalent both dive to trachea.

### Visual / golden tests
- Body band views per layer combination; hero cutaways; skin-tone set.
- Label density at body band <= 24 visible, no overlaps in goldens.

### Performance tests (CI, floor-machine profile)
- Body band frame budget, all layers on, floor profile.
- Atlas pack download/decode/upload hitch within doc 02 limits.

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

- Invented structures, vessels, or counts to look complete.
- Photorealistic/gory presentation classrooms would avoid.
- Labels for everything at once; a hairball is not thoroughness.
- Facts hard-coded in UI strings instead of sourced data fields.
- Decorative organ interiors with no selectable structure.
- English-only names with Persian 'later'. Both ship together.

## Acceptance checklist

- [ ] Beginner finds and dives into heart, liver, lung, brain unaided.
- [ ] Every selectable structure: fa+en name, function, typical size, source.
- [ ] Layer toggles + ghosting never lose the user's place or selection.
- [ ] Hero cutaways capped, labelled, mission-usable.
- [ ] Atlas meets floor budgets with all layers enabled.

## Appendix: content authoring pipeline

- Authoring source of truth is data files + meshes in the content repo; the app never hand-edits anatomy in code.
- Mesh intake checklist: scale in metres, pivot at anchor, normals outward, watertight if clipped, LODs generated and eyeballed.
- Name intake: fa name, en name, Latin, synonyms, ontology id — all required fields, CI-enforced.
- Function bullets: max 3, plain language, each sourced; a clinician/teacher review pass is recorded per system.
- Review workflow: anatomy reviewer signs per system; sign-off recorded in pack manifest, not in chat history.
- Left/right structures are separate nodes with mirrored meshes generated, then hand-checked for asymmetries that matter (heart, liver, lungs).
- Deprecated nodes are tombstoned, never deleted, so saved selections and deep links degrade gracefully.
- Atlas changelog per pack version lists added/changed structures in fa/en for teachers.

### Definition of done for this document's subsystem

- [ ] Verified in implementation and covered by a test or review record: Authoring source of truth is data files + meshes in the content repo; the app never hand-edits anatomy in code.
- [ ] Verified in implementation and covered by a test or review record: Mesh intake checklist.
- [ ] Verified in implementation and covered by a test or review record: Name intake.
- [ ] Verified in implementation and covered by a test or review record: Function bullets.
- [ ] Verified in implementation and covered by a test or review record: Review workflow.
- [ ] Verified in implementation and covered by a test or review record: Left/right structures are separate nodes with mirrored meshes generated, then hand-checked for asymmetries that matter (heart, liver, lungs).

## Detailed parameters and constants

Values below are normative defaults. Changing one requires updating its
test fixtures and, where a source is cited, the source record itself.

| Parameter | Value | Note |
| --- | --- | --- |
| Hero organ triangles | <= 60k top LOD | Heart, brain, liver, lungs |
| Standard organ | <= 25k top LOD | Merged by region at body band |
| Bone mesh | <= 8k each | Small bones grouped |
| Texture cap | 1024px KTX2 | Only where it teaches |
| Body-band labels | ~20 visible, <= 24 hard cap | Priority by size/curriculum |
| Ghost opacity | 15-30%, desaturated | Context, never confusion |
| Skin tones | >= 6 options | Surface layer only |
| Explode slider | 0..1 authored vectors | Selection/labels follow |
| Clipping planes | Axial/coronal/sagittal + free | Capped cuts on hero organs |
| Search index | fa + en + Latin + synonyms | Enter dives to result |
| Info panel | 1 sentence + <= 3 bullets | Depth one tap away |
| Atlas GPU resident | <= 140 MB floor | Body+system bands |

## Edge cases that must be handled

- User hides the layer containing their selection: selection persists as highlighted
  ghost with a note and a 'show layer' action.
- Left/right pair selected via search 'kidney': disambiguation shows both with side
  labels, or selects the pair as a group node.
- Clipping plane through a labelled structure: label re-anchors to the visible remainder
  or fades per occlusion rules.
- Exploded view plus dive: explosion resets smoothly during handover; child band
  receives unexploded anchors.
- Synonym collision in fa search: results ranked by curriculum importance with system
  shown for disambiguation.
- Mesh missing for a grouping node: node is selectable in hierarchy/search, dive targets
  its first meshed child.
- Skin layer on + circulatory layer on: vessels ghost through skin at reduced opacity
  rather than z-fighting the surface.
- Very small structures (ossicles, glands) at body band: represented by marker + label
  priority boost when searched, honest size in panel.

## Implementation milestones for this subsystem

- A1: Skeleton + surface + major organs, labels, search.
- A2: Circulatory/nervous centrelines with flow-ready tints.
- A3: Hero-organ interiors + cutaway presets + clipping caps.
- A4: Tissue anchors for liver/lung/kidney/heart/brain/gut.
- A5: Variation (skin tones, sex-specific toggle) + teacher review sign-off per system.

## Worked example

Worked example — heart cutaway preset as data: { plane: coronal at anchor z,
ghost: [ribs, lungs, skin], camera: front-left at organ band, reveal: [right
atrium, right ventricle, left atrium, left ventricle, mitral valve, aortic
valve], caption key: 'cutaway.heart.intro' }. Missions reference the preset id;
the same preset powers free exploration, so mission and explore never diverge.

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

## Deep dive: systems content specification

### Per-system content depth

| System | Must include (v1) | Explicitly deferred |
| --- | --- | --- |
| Skeletal | Named major bones, skull, spine, ribcage, pelvis, joints intro | Every carpal/tarsal individually modelled |
| Muscular | Major groups by region, origin/insertion intro | All ~600 muscles individually |
| Circulatory | Heart chambers/valves, aorta, major arteries/veins, portal note | Full coronary microvasculature |
| Nervous | Brain regions, cord, cranial/spinal nerves intro, reflex arc | Complete peripheral nerve atlas |
| Respiratory | Airway tree to bronchioles, alveolus anchor, diaphragm | Full bronchial segment anatomy |
| Digestive | Mouth-to-anus path, liver/gallbladder/pancreas, villus anchor | Detailed enteric nervous system |
| Urinary | Kidneys, nephron anchor, ureters, bladder | Full tubular microanatomy beyond nephron demo |
| Endocrine | Pituitary, thyroid, adrenals, pancreas islets, gonads note | Rare endocrine glands |
| Lymphatic | Major nodes/chains, spleen, thymus, schematic vessels | Complete lymphatic vessel map |
| Reproductive | Both variants, factual, classroom presentation | — |
| Integumentary | Skin layers at tissue band, hair/nail intro | Dermatome mapping |

Deferred items are listed in the app's About/content roadmap in plain language.
A deferred structure that a mission needs is promoted by changing this table in
the same change that adds the content — scope is visible, never accidental.

### Anatomical position and terminology

- All orientation language uses anatomical position; left/right always means the
  subject's left/right, stated in Help and in labels where confusion is likely.
- Directional terms (superior/inferior, anterior/posterior, proximal/distal,
  medial/lateral) are taught in a 2-minute mission and then used consistently, with
  plain-language equivalents alongside in fa/en.
- Planes (sagittal/coronal/axial) match the clipping presets, so vocabulary and tool
  reinforce each other.
- Latin names are shown as a secondary line, never as a gate: no mission requires Latin
  to succeed.

### Atlas data example

```json
{
  "id": { "ns": "anatomy", "local": "liver" },
  "parent": { "ns": "anatomy", "local": "abdomen" },
  "system": "digestive",
  "ontologyId": "<published-ontology-id>",
  "names": { "en": "Liver", "fa": "<persian-name>" },
  "sizeM": [0.28, 0.18, 0.12],
  "massKg": 1.5,
  "meshRef": "atlas/organs/liver.lod0",
  "childBandAnchor": { "ns": "tissue", "local": "liver-lobule" },
  "functions": { "en": ["Processes nutrients from the gut",
                        "Makes bile for fat digestion",
                        "Detoxifies many substances"], "fa": ["..."] },
  "seeAlso": [{ "ns": "anatomy", "local": "gallbladder" }]
}
```

Persian strings are authored and teacher-reviewed in data; the placeholder above
is documentation shorthand, never shipped content.

### Quality review per system

- A named reviewer signs each system for structure, names (fa/en/Latin), functions, and
  simplifications before its pack is marked release-ready.
- Simplifications discovered in review are either fixed or written into the info panel;
  silent simplification is the only unacceptable outcome.
- Screenshot review at body/system/organ bands per system, both locales, is part of
  sign-off, not an afterthought.

## Atlas release gate

Before an atlas pack is marked release-ready, all of the following hold:

- [ ] Every node validates: names fa/en, ontology id, parent, size, mesh/anchor resolution.
- [ ] Layer matrix screenshots (skin/muscle/skeleton/systems) reviewed in both locales.
- [ ] Hero-organ cutaways capped and labelled; clip+ghost+explode matrix passes.
- [ ] Search synonyms fa/en resolve for the top 50 curriculum structures.
- [ ] Dive anchors land in the correct tissue scene for every hero organ.
- [ ] Floor-profile frame budget holds with all layers enabled.
- [ ] Reviewer sign-off per system recorded in the pack manifest.
- [ ] Deferred-content list in About matches the per-system table in this document.

A pack that fails any item ships as a clearly labelled preview or not at all;
it never ships silently incomplete. Teachers plan lessons around this content,
so a missing structure discovered mid-lesson is a product failure, not a
content footnote. The changelog for the pack states in fa and en what was
added, changed, or corrected, in language a teacher can act on.
