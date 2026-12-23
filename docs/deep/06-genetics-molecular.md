# 06 — Genetics & Molecular Biology

> Computed, not canned: sequence to protein to pedigree, with firm ethics boundaries.

Depends on: doc 04 (DNA scene). Owns: genome data, variants, inheritance, molecular tools.

## Contents

1. [Purpose and scope](#purpose-and-scope)
2. [Genome data model](#genome-data-model)
3. [Central dogma engine](#central-dogma-engine)
4. [Variants and consequences](#variants-and-consequences)
5. [Inheritance and pedigrees](#inheritance-and-pedigrees)
6. [Molecular tools (concepts, simulated honestly)](#molecular-tools-(concepts,-simulated-honestly))
7. [Ethics, privacy, and safety boundaries](#ethics,-privacy,-and-safety-boundaries)
8. [Linking genetics to the rest of Biovia](#linking-genetics-to-the-rest-of-biovia)
9. [Performance budgets (genetics)](#performance-budgets-(genetics))
10. [Testing](#testing)
11. [Anti-patterns (review blockers)](#anti-patterns-(review-blockers))
12. [Acceptance checklist](#acceptance-checklist)

## Purpose and scope

Genetics is where Biovia's zoom pays off: the base pair the user is looking at in
doc 04 is the same object whose change explains a trait, a pedigree, or a
textbook condition. This document specifies the genome data model, variants,
inheritance, molecular tools (PCR, gel, sequencing, CRISPR as concepts), protein
consequences, and ethics/safety boundaries. It reuses doc 04's DNA scene; it owns
logic and data, not helix geometry.

## Genome data model

```ts
export interface Gene {
  id: EntityId;                  // { ns:'gene', local:'HBB' }
  symbol: string;                // 'HBB' — always LTR, bidi-isolated in fa UI
  chromosome: string;            // '11', 'X', 'MT', ...
  region: { startBp: number; sequence: string; strand: '+' | '-' };
  exons: { start: number; end: number }[];  // offsets into region.sequence
  product: string;               // 'beta-globin', ...
  names: Record<Locale, string>;
  summary: Record<Locale, string>;          // plain language, sourced
}
export interface Variant {
  id: string;                    // teaching id, e.g. 'HBB-sickle-teaching'
  gene: EntityId;
  position: number;              // offset into gene region
  ref: string; alt: string;      // e.g. 'A' -> 'T'
  consequence: 'synonymous'|'missense'|'nonsense'|'frameshift'|'splice'|'regulatory';
  /** computed by the engine, asserted in tests — never hand-typed */
  codonChange?: { refCodon: string; altCodon: string; refAa: string; altAa: string };
  teachingNote: Record<Locale, string>;
}
```

Curated teaching gene set (dozens; UI count computed from data): ABO, HBB, CFTR,
HTT (repeat-expansion concept), SRY/sex determination, a mitochondrial example,
lactose tolerance, bitter tasting (TAS2R38), and eye colour taught as honestly
polygenic. Sequences are real reference sequence for the displayed region or
labelled synthetic teaching sequence; the panel states which.

## Central dogma engine

- DNA -> RNA -> protein is computed, not hand-animated: transcription applies complement rules to the actual sequence; splicing removes introns per exon data; translation applies the standard codon table.
- Reading frame, start/stop, UTRs explicit in data and visualised in doc 04; a 1 bp indel visibly scrambles downstream amino acids, computed live.
- Codon table is data with fa/en amino-acid names; engine and UI table share one source.
- Reverse complement, GC content, melting-temperature estimate (simple formula, labelled estimate): tested utilities.

## Variants and consequences

- Variant explorer: pick a teaching variant or edit a base; consequence computed (codon, amino acid, effect class) and shown in helix, sequence strip, and protein chain simultaneously.
- Protein view: amino-acid chain with changed residue highlighted; folding schematic (helix/sheet ribbons) labelled 'schematic fold, not a predicted structure'. No fake structure-prediction claims.
- Sickle-cell (HBB) hero story end-to-end: single base -> glutamate-to-valine -> haemoglobin behaviour -> red-cell shape (doc 04) -> inheritance. One base, whole-body story: Biovia's thesis.
- Population frequency, where shown, is textbook-typical with source and ancestry-context caution; never used to rank or stereotype groups.

## Inheritance and pedigrees

```ts
export interface PedigreePerson {
  id: string;
  sex: 'female' | 'male' | 'unspecified';
  parents: [string, string] | null;
  genotype: Record<string, string>;   // gene local id -> 'AA'|'Aa'|'aa'|...
  affected: boolean | 'unknown';
}
export interface CrossSpec {
  gene: EntityId;
  parentA: string; parentB: string;   // genotypes
  mode: 'autosomal-dominant'|'autosomal-recessive'|'x-linked-recessive'
       |'x-linked-dominant'|'codominant'|'mitochondrial';
}
```

- Punnett squares computed from CrossSpec for all modes; probabilities as
  fractions, percentages, and 'out of 4 children on average', with the
  independence caveat ('each child is a new draw') always visible.
- Pedigree builder: add relatives, set affected status; engine checks consistency
  with a chosen mode and explains contradictions. All pedigrees are fictional
  teaching data, labelled so; the engine never infers a real family's genetics.
- ABO as codominance hero, linked to doc 05 circulation; transfusion chart is
  education, not clinical guidance.
- Polygenic traits (height, eye/skin colour): many genes + environment, bell-curve
  demo; single-gene 'eye colour chart' simplifications explicitly corrected.

## Molecular tools (concepts, simulated honestly)

| Tool | Simulation | Honesty rule |
| --- | --- | --- |
| PCR | Primer binding on displayed sequence, doubling graph | Specificity checked vs actual sequence; mismatches fail visibly |
| Gel electrophoresis | Fragment sizes -> band positions (log migration) | Positions computed from size; ladder standard included |
| Sanger sequencing | Chromatogram peaks from sequence, base calling | Stated noise model; ambiguous calls shown as ambiguous |
| Restriction digest | Enzyme sites found in sequence, fragment list | Pattern-matched, not pre-baked answers |
| CRISPR (concept) | Guide matching, cut site, repair outcomes | Concept only: no protocols/instructions; ethics included |
| Karyotyping | Doc 04 chromosome view | Schematic banding labelled; no diagnostic claims |

Concept simulations with doc 05's determinism/sourcing rules. Anything resembling
a wet-lab protocol or real-world procedure is out of scope by design.

## Ethics, privacy, and safety boundaries

- No real human genetic data: not bundled, uploaded, or analysed. No 'enter your DNA' feature, ever.
- No trait prediction about the user, no ancestry inference, no health-risk scores.
- Conditions factual and respectful; people are not their variants; carrier status is common and normal, stated plainly.
- CRISPR content includes ethics (somatic vs germline, consent, equity) in fa and en, reviewed for balance.
- Sex determination taught accurately (chromosomes, SRY, development) without reducing people to a karyotype.
- Fictional pedigrees/families labelled fictional with clearly invented names.

## Linking genetics to the rest of Biovia

- Gene -> protein -> cell -> tissue -> organ -> trait: every teaching gene has a 'zoom out story' path using doc 02 dives in reverse.
- Variant injection into doc 04/05 only where mechanism is honestly modelled (e.g. lactase persistence + digestion preset), each link individually reviewed.
- Missions: 'find the sickle mutation', 'predict the cross, then test with 100 simulated children', 'why is eye colour not a Punnett square?' — computed checks, not guessing.

## Performance budgets (genetics)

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
| This subsystem | Genetics compute | Sequence ops <= 50 kb regions, < 5 ms | < 2 ms |

## Testing

### Unit tests
- Codon table completeness (64), complement/reverse-complement, GC/Tm utilities.
- Consequence engine fixtures: synonymous/missense/nonsense/frameshift incl. HBB.
- Punnett computation for every mode vs hand-checked tables.

### Integration tests
- Edit base in helix -> codon -> amino acid -> protein highlight updates together.
- Pedigree checker accepts valid, explains invalid, per mode.
- PCR primer mismatch fails; gel bands match computed fragment sizes.

### Visual / golden tests
- Variant explorer, Punnett, pedigree, chromatogram views fa/en.
- Bidi: gene symbols/sequences correct inside Persian UI.

### Performance tests (CI, floor-machine profile)
- 100-child simulation + sequence ops within budget on floor profile.
- No network; user-entered sequences never persist beyond session.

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

- Hand-typed codon/amino-acid consequences instead of computed ones.
- Fake protein structures or folding predictions presented as real.
- Single-gene charts for polygenic traits without correction.
- Real genetic data, DNA upload, health-risk or ancestry features.
- Wet-lab protocols or CRISPR instructions beyond concepts.
- Probability shown without the independence caveat.

## Acceptance checklist

- [ ] Sickle-cell story works base->protein->cell->inheritance in one session.
- [ ] All consequences/Punnett/gel/PCR results computed from sequence, test-asserted.
- [ ] Polygenic honesty and ethics content present in fa and en.
- [ ] No real-data, diagnostic, or protocol content anywhere.
- [ ] Gene symbols/sequences bidi-correct in Persian UI.

## Appendix: teaching-data curation rules

- Each teaching gene: why chosen, sequence provenance (reference or synthetic), exon data source, reviewer sign-off.
- Variant set per gene is small and purposeful; every variant has a teaching note in fa/en and a computed consequence fixture.
- Trait examples reviewed for stereotype risk; ancestry-related frequency data requires explicit educational justification.
- Pedigree fixtures are fictional, named as such, and cover each inheritance mode plus one inconsistent example.
- Codon/amino-acid names fa/en reviewed by a Persian-speaking biology teacher; symbols stay Latin by convention, explained in UI.
- Sequence edits by the user are session-only, clearly marked as exploration, and resettable in one tap.
- CRISPR/ethics copy reviewed for balance and age-appropriateness before release, in both languages.
- Genetics changelog per pack version lists added genes/variants with sources, for teachers.

### Definition of done for this document's subsystem

- [ ] Verified in implementation and covered by a test or review record: Each teaching gene.
- [ ] Verified in implementation and covered by a test or review record: Variant set per gene is small and purposeful; every variant has a teaching note in fa/en and a computed consequence fixture.
- [ ] Verified in implementation and covered by a test or review record: Trait examples reviewed for stereotype risk; ancestry-related frequency data requires explicit educational justification.
- [ ] Verified in implementation and covered by a test or review record: Pedigree fixtures are fictional, named as such, and cover each inheritance mode plus one inconsistent example.
- [ ] Verified in implementation and covered by a test or review record: Codon/amino-acid names fa/en reviewed by a Persian-speaking biology teacher; symbols stay Latin by convention, explained in UI.
- [ ] Verified in implementation and covered by a test or review record: Sequence edits by the user are session-only, clearly marked as exploration, and resettable in one tap.

## Detailed parameters and constants

Values below are normative defaults. Changing one requires updating its
test fixtures and, where a source is cited, the source record itself.

| Parameter | Value | Note |
| --- | --- | --- |
| Teaching genes | Dozens, count computed from data | Curated, reviewed, sourced |
| Sequence region | <= 50 kb per gene display region | Ops < 5 ms floor |
| Codon table | 64 codons, one data source | fa/en amino-acid names |
| Inheritance modes | 6 (AD/AR/XLR/XLD/codominant/mito) | Punnett computed per mode |
| Simulated children | 100 default in missions | Independence caveat shown |
| PCR cycles | Graph to plateau, stated model | Primer mismatch fails visibly |
| Gel migration | Log-size band positions | Ladder standard included |
| Chromatogram | Stated noise model | Ambiguous calls shown |
| User sequence edits | Session-only, resettable | Never persisted or sent |
| Real genetic data | None, ever | No upload feature exists |
| Protein fold | Schematic ribbons, labelled | No prediction claims |
| Ethics content | fa + en, balance-reviewed | CRISPR, consent, equity |

## Edge cases that must be handled

- User creates a stop codon early in a gene: translation truncates, protein chain
  shortens, consequence explained without alarmist framing.
- Frameshift indel near the end vs start: downstream scramble length computed and
  visualised proportionally.
- Pedigree contradicts chosen inheritance mode: checker explains which relationship
  breaks the mode, suggests trying another mode.
- ABO cross with i alleles: codominance and recessive O both demonstrated; transfusion
  chart stays educational.
- Mitochondrial pedigree: transmission through mother only, computed; father-to-child
  path shown as not transmitting.
- Primer with one mismatch in PCR sim: binding fails or weakens per stated model, with
  the mismatched base highlighted.
- Eye-colour mission: Punnett attempt is gently corrected into the polygenic
  distribution demo.
- Gene symbol inside Persian sentence and sequence strip: bidi isolation verified in
  visual tests.

## Implementation milestones for this subsystem

- G1: Central-dogma engine + codon table + HBB hero story.
- G2: Variant explorer wired to doc 04 helix/translation.
- G3: Punnett + pedigree builder for all six modes.
- G4: Molecular tools: PCR, gel, sequencing, digest concepts.
- G5: Ethics/CRISPR content, polygenic demos, teacher review.

## Worked example

Worked example — sickle-cell chain, computed end to end: HBB coding sequence
position of the teaching variant holds A in the reference; editing to T changes
the codon GAG -> GTG; the engine looks up glutamate -> valine; the protein chain
highlights residue 6; the RBC scene shows sickling under low-oxygen schematic
conditions; the pedigree mode autosomal-recessive computes carrier parents'
children as 1/4 affected, 1/2 carrier, 1/4 unaffected — each step computed from
data, none hand-typed into UI strings.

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

## Deep dive: teaching gene set and assessment design

### Teaching gene set rationale

| Gene/example | Concept it carries | Linked bands |
| --- | --- | --- |
| HBB | Missense variant, recessive inheritance, protein->cell story | Molecular -> cell -> body |
| ABO | Codominance, multiple alleles | Molecular -> circulation (doc 05) |
| CFTR | Channel protein, recessive condition mechanism | Membrane transport (doc 04) |
| HTT | Repeat expansion concept, dominant inheritance | Chromosome -> pedigree |
| SRY / sex chromosomes | Sex determination accuracy | Karyotype (doc 04) |
| Mitochondrial example | Maternal inheritance, organelle DNA | Mitochondrion interior (doc 04) |
| LCT (lactose tolerance) | Regulatory variant, gene-environment story | Digestion preset (doc 05) |
| TAS2R38 (bitter tasting) | Common harmless variation, carrier normality | Trait demo, no health framing |
| Eye colour (polygenic) | Many genes + environment, anti-Punnett lesson | Distribution demo |

Genes are added only with a concept they uniquely carry and a reviewer sign-off;
the set is a curriculum, not a database dump.

### Assessment design

- Missions check computed outcomes (predict the cross, find the variant, design a primer
  that binds) rather than recall of definitions.
- Wrong answers get mechanistic feedback ('that primer mismatches at position 7')
  instead of a bare red cross.
- Probability missions run the simulation (100 children) so randomness itself is
  experienced, with the independence caveat attached to the result.
- No mission requires disclosing anything about the student's own body or family; all
  families are fictional and labelled.

### Sequence data provenance

- Displayed regions state reference vs synthetic, source, and any simplification (e.g.
  shortened introns) in the panel.
- Shortened introns are marked in the sequence strip with a visible break glyph;
  coordinates state the teaching-region offset honestly.
- Variant positions are teaching-region offsets; real-world coordinate claims are
  avoided unless sourced and reviewed.

### Language and terminology

- Gene symbols, base letters, and codon notation stay in Latin convention inside fa UI,
  with a one-time explanation of why.
- Persian genetics terminology (gene, chromosome, allele, carrier, dominant/recessive)
  is glossary-reviewed; colloquial equivalents are search synonyms, not display terms.
- Dominant/recessive copy explicitly states dominant does not mean stronger, better, or
  more common.

## Genetics release gate

Before a genetics pack is marked release-ready:

- [ ] Every gene: provenance (reference/synthetic), exon data, reviewer sign-off.
- [ ] Every variant consequence computed and fixture-tested, never hand-typed.
- [ ] Punnett/pedigree results asserted for all six inheritance modes.
- [ ] Molecular-tool simulations computed from sequence (PCR/gel/sequencing/digest).
- [ ] Polygenic traits taught as polygenic; no single-gene chart simplifications.
- [ ] Ethics copy (CRISPR, consent, equity, carrier normality) reviewed fa/en.
- [ ] No real genetic data, upload, prediction, ancestry, or protocol content.
- [ ] Bidi rendering of symbols/sequences verified inside Persian UI.
- [ ] Fictional pedigrees labelled; dominant/recessive misconceptions addressed.
- [ ] Floor-profile compute budgets hold for sequence operations and simulations.

Genetics is the most sensitive content in Biovia and the easiest to teach
badly. This gate exists so that accuracy, respect, and ethics are checked as
release criteria with names attached — not left as good intentions in a
design document.

Note: this gate applies per gene and per variant, so expanding the teaching
set re-runs provenance and consequence checks for the new entries only.
