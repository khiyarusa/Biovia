# 13 — DNA & Genetics

Sequence you can edit, expression you can watch, phenotype that emerges through proteins — never a direct gene→trait shortcut. Mendelian inheritance at organism level, molecular mechanism at cell level, same underlying alleles.

## 1. Purpose and scope

This document is the implementable specification for dna & genetics. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| DNA double helix | 2 nm wide | sequence, methylation, accessibility | 3×10^9 bp human haploid, stored as reference+variants |
| Chromosome | µm | 23 pairs human, karyotype, breaks | Aneuploidy presets |
| Gene | kb | promoter, exons/introns, expression rate | ~20k protein-coding human |
| mRNA | nm | count, half-life, translation rate | Splicing isoforms |
| Allele | locus | variant, dominance, frequency | Population freq from 16 |
| Epigenetic mark | base/histone | methylation%, acetylation | Heritable through division, reversible |
| Plasmid (bacteria) | kb circle | genes, copy number, transfer rate | See 15 |
| CRISPR edit | guide+cut | efficiency, off-target rate | Sandbox tool, labeled |
| Telomere | kb ends | length, shortening/division | Senescence trigger |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Genome size | 10^6–10^11 | bp | species preset | Bacteria ~5×10^6, human 3×10^9 |
| Genes | 500–50000 | count | species preset | Human ~20000 protein-coding |
| Mutation rate | 10^-10–10^-6 | /bp/div | 10^-9 human germline | UV/chemical mutagens multiply |
| Transcription rate | 0–100 | mRNA/min/gene | burst model | Burst size/frequency parameters |
| mRNA half-life | minutes–hours | min | ~30 median | AU-rich elements shorten |
| Recombination | 0–50 | cM/Mb | ~1 | Hotspots simplified |
| Heritability (trait) | 0–1 | h² | trait preset | Population stat, not individual fate |
| Ploidy | 1n–8n | sets | 2n human soma | Plants often polyploid |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| Central dogma rates | `DNA→mRNA→protein, each synthesis−decay` | Steady state = synthesis/decay |
| Hardy–Weinberg | `p²+2pq+q²=1` | Baseline; selection/drift perturb, see 16 |
| Punnett | `genotype ratios from parental alleles` | Mono/dihybrid exact enumeration |
| Mutation load | `U = genome × rate` | Deleterious fraction parameter |
| Linkage | `recombination fraction θ` | θ=0.5 unlinked |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| Transcription factor | Promoter | Binding occupancy→rate | Combinatorial control |
| Methylation | Expression | Promoter methylation represses | Imprinting presets |
| miRNA | mRNA | Decay/translation block | Network, lumped |
| Environment | Epigenome | Diet/toxin/stress marks | Effect sizes small, labeled |
| Allele | Protein function | See 14: activity/stability change | Phenotype via pathway |
| DNA damage | Repair/checkpoint | NER/BER/HR/NHEJ simplified | Failure → mutation or arrest |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| Cell | Nucleus | Click nucleus | Chromatin territories stylized |
| Nucleus | Chromosome | Click chromosome | Karyotype ↔ sequence sync |
| Chromosome | Gene | Zoom/search gene | Exons/introns/promoter annotated |
| Gene | Base pair | Zoom to sequence | Edit single bases; codon table live |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Edit base / insert / delete | Sequence editor | Codon→amino acid→protein effect | Frameshift vs missense vs silent shown |
| Cross organisms | Breeding panel | Offspring genotype distribution | Litter size, sex linkage |
| Mutagen exposure | UV/chemical dose | Mutation spectrum↑ | Repair capacity matters |
| Toggle expression | Inducer/repressor | mRNA/protein time course | Delay + half-life visible |
| CRISPR edit | Guide picker | Cut+repair outcome distribution | Off-target risk shown, not hidden |
| Select offspring | Breeding selection | Allele freq shift over generations | See 16 artificial selection |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- Most traits are polygenic + environment; single-gene presets are the exception and labeled.
- Reference genome is a mosaic, not 'the' human; ancestry variation shown as allele frequencies.
- Epigenetic inheritance across generations in humans is limited/contested — flagged where shown.
- No germline-editing advice; CRISPR is a mechanism sandbox.
- Genetic disease presets are educational; no personal risk prediction.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| DNA-01 | Silent mutation | Protein identical, phenotype unchanged | exact |
| DNA-02 | Frameshift early in gene | Truncated protein, loss of function | exact |
| DNA-03 | Monohybrid cross Aa×Aa, n=10000 | 1:2:1 genotype | ±2% |
| DNA-04 | Promoter methylation 100% | Expression near zero despite intact coding seq | <5% baseline |
| DNA-05 | Sex-linked recessive cross | Carrier daughters, affected sons pattern | exact ratios |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- Essential gene knockout: cell/organism death path, not silent success.
- Mitochondrial DNA: maternal inheritance only, separate genome object.
- Aneuploidy (e.g. trisomy 21 preset) handled respectfully as dosage effect, not caricature.
- Extreme-but-valid parameters produce failure states, never crashes.
- NaN or negative-pool detection halts the subsystem, preserves last good snapshot, shows diagnostic.
- Performance degradation (agent/grid caps) is badged in UI with the fidelity change named.

## 11. Acceptance checklist

- [ ] All §2 state variables exist with documented units and defaults.
- [ ] All §3 ranges enforced in controls and inspector.
- [ ] All §4 equations implemented or explicitly deferred with a tracked issue.
- [ ] All §6 zoom transitions preserve state exactly (test BIO-05 pattern).
- [ ] All §7 actions logged, guarded, and undoable.
- [ ] §8 limits reflected in UI copy; no claim exceeds this document.
- [ ] All §9 tests pass within tolerance in CI.

## 12. Entity detail notes

### DNA double helix

- Scale: 2 nm wide. State: sequence, methylation, accessibility.
- 3×10^9 bp human haploid, stored as reference+variants.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Chromosome

- Scale: µm. State: 23 pairs human, karyotype, breaks.
- Aneuploidy presets.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Gene

- Scale: kb. State: promoter, exons/introns, expression rate.
- ~20k protein-coding human.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### mRNA

- Scale: nm. State: count, half-life, translation rate.
- Splicing isoforms.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Allele

- Scale: locus. State: variant, dominance, frequency.
- Population freq from 16.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Epigenetic mark

- Scale: base/histone. State: methylation%, acetylation.
- Heritable through division, reversible.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Plasmid (bacteria)

- Scale: kb circle. State: genes, copy number, transfer rate.
- See 15.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### CRISPR edit

- Scale: guide+cut. State: efficiency, off-target rate.
- Sandbox tool, labeled.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Telomere

- Scale: kb ends. State: length, shortening/division.
- Senescence trigger.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Genome size** (bp): range 10^6–10^11, reference species preset. Bacteria ~5×10^6, human 3×10^9. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Genes** (count): range 500–50000, reference species preset. Human ~20000 protein-coding. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Mutation rate** (/bp/div): range 10^-10–10^-6, reference 10^-9 human germline. UV/chemical mutagens multiply. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Transcription rate** (mRNA/min/gene): range 0–100, reference burst model. Burst size/frequency parameters. Out-of-range input clamps with explanation; alarms use hysteresis.
- **mRNA half-life** (min): range minutes–hours, reference ~30 median. AU-rich elements shorten. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Recombination** (cM/Mb): range 0–50, reference ~1. Hotspots simplified. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Heritability (trait)** (h²): range 0–1, reference trait preset. Population stat, not individual fate. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Ploidy** (sets): range 1n–8n, reference 2n human soma. Plants often polyploid. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **Transcription factor → Promoter**: via binding occupancy→rate; effect: combinatorial control. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Methylation → Expression**: via promoter methylation represses; effect: imprinting presets. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **miRNA → mRNA**: via decay/translation block; effect: network, lumped. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Environment → Epigenome**: via diet/toxin/stress marks; effect: effect sizes small, labeled. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Allele → Protein function**: via see 14: activity/stability change; effect: phenotype via pathway. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **DNA damage → Repair/checkpoint**: via ner/ber/hr/nhej simplified; effect: failure → mutation or arrest. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Edit base / insert / delete

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Sequence editor. Expected: Codon→amino acid→protein effect.
- Guard check: Frameshift vs missense vs silent shown — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Cross organisms

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Breeding panel. Expected: Offspring genotype distribution.
- Guard check: Litter size, sex linkage — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Mutagen exposure

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: UV/chemical dose. Expected: Mutation spectrum↑.
- Guard check: Repair capacity matters — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Toggle expression

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Inducer/repressor. Expected: mRNA/protein time course.
- Guard check: Delay + half-life visible — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: CRISPR edit

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Guide picker. Expected: Cut+repair outcome distribution.
- Guard check: Off-target risk shown, not hidden — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Select offspring

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Breeding selection. Expected: Allele freq shift over generations.
- Guard check: See 16 artificial selection — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Genome size | §3 parameter / derived | per substep, display ≤10 Hz | Reference species preset bp; range 10^6–10^11 shown as band |
| Genes | §3 parameter / derived | per substep, display ≤10 Hz | Reference species preset count; range 500–50000 shown as band |
| Mutation rate | §3 parameter / derived | per substep, display ≤10 Hz | Reference 10^-9 human germline /bp/div; range 10^-10–10^-6 shown as band |
| Transcription rate | §3 parameter / derived | per substep, display ≤10 Hz | Reference burst model mRNA/min/gene; range 0–100 shown as band |
| mRNA half-life | §3 parameter / derived | per substep, display ≤10 Hz | Reference ~30 median min; range minutes–hours shown as band |
| Recombination | §3 parameter / derived | per substep, display ≤10 Hz | Reference ~1 cM/Mb; range 0–50 shown as band |
| Heritability (trait) | §3 parameter / derived | per substep, display ≤10 Hz | Reference trait preset h²; range 0–1 shown as band |
| Ploidy | §3 parameter / derived | per substep, display ≤10 Hz | Reference 2n human soma sets; range 1n–8n shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **DNA-01**: arrange reference state, apply setup (Silent mutation), assert Protein identical, phenotype unchanged within exact. Run at two substep sizes; both must pass (09 SIM-03).
- **DNA-02**: arrange reference state, apply setup (Frameshift early in gene), assert Truncated protein, loss of function within exact. Run at two substep sizes; both must pass (09 SIM-03).
- **DNA-03**: arrange reference state, apply setup (Monohybrid cross Aa×Aa, n=10000), assert 1:2:1 genotype within ±2%. Run at two substep sizes; both must pass (09 SIM-03).
- **DNA-04**: arrange reference state, apply setup (Promoter methylation 100%), assert Expression near zero despite intact coding seq within <5% baseline. Run at two substep sizes; both must pass (09 SIM-03).
- **DNA-05**: arrange reference state, apply setup (Sex-linked recessive cross), assert Carrier daughters, affected sons pattern within exact ratios. Run at two substep sizes; both must pass (09 SIM-03).
