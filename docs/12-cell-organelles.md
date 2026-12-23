# 12 — Cell & Organelles

Focal-cell model: membrane, cytoplasm pools, organelles as capacity-bearing compartments. Counts are typical ranges for the chosen cell type; activity is what the simulation actually integrates.

## 1. Purpose and scope

This document is the implementable specification for cell & organelles. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| Plasma membrane | 7 nm | potential, permeability, receptors, pumps | Na/K ATPase: 3 Na out, 2 K in per ATP |
| Nucleus | 5–10 µm | DNA, transcription rate, nuclear pores | See 13 |
| Mitochondrion | 0.5–10 µm | count 100–2000, membrane potential, ATP rate | Own DNA, fission/fusion |
| Ribosome | 25 nm | count ~10^6, translation rate | Free vs ER-bound |
| ER (rough/smooth) | network | folding capacity, Ca store, lipid synthesis | UPR on overload |
| Golgi | stack | processing throughput, vesicles | Glycosylation, sorting |
| Lysosome | 0.5 µm | pH ~4.8, enzyme activity, autophagy rate | Digestion/recycling |
| Cytoskeleton | filaments | tension, transport tracks, division spindle | Actin/microtubule/intermediate |
| Vesicle | 50–200 nm | cargo, fusion rate | Exo/endocytosis |
| Chloroplast (plant) | 5 µm | photosynthesis rate, starch | Plant/algal cells only |
| Cell wall | 0.1–1 µm | turgor, rigidity | Plant/fungal/bacterial; absent in animal |
| Vacuole (plant) | large | turgor pressure, storage | Up to 90% cell volume |
| Peroxisome | 0.5 µm | oxidative detox rate | H2O2 handled by catalase |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Cell diameter | 5–100 | µm | 20 | Egg 100+, RBC 7, lymphocyte 7 |
| Cytosolic pH | 7.0–7.4 | pH | 7.2 | Lysosome 4.8, mitochondrial matrix ~8 |
| ATP turnover | 10^7–10^9 | molecules/s/cell | type-dep. | Pool turns over in ~1 min |
| Membrane potential | -90 to -40 | mV | -70 | Nernst per ion + pump/leak balance |
| Intracellular Ca²⁺ rest | 50–200 | nM | 100 | Signal spikes to µM |
| Protein count | 10^8–10^10 | molecules | ~10^9 | ~10^4 kinds expressed |
| Division time | 20 min–never | h | 24 (cultured) | Neuron/RBC: no division |
| O2 consumption | type-dep. | fmol/min | preset | Caps oxidative ATP |
| Mitochondria count | 0–2000 | count | 500 | RBC 0, muscle/heart high |
| Surface/volume | falls with size | 1/µm | computed | Diffusion limit on cell size |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| Nernst | `E = (RT/zF)·ln(Cout/Cin)` | K+ ≈ -90 mV, Na+ ≈ +60 mV |
| ATP balance | `dATP/dt = glycolysis + OxPhos − consumption` | Net ~30–32 ATP/glucose aerobic, 2 anaerobic |
| Growth | `dMass/dt = synthesis − degradation` | Division at size + checkpoint gates |
| Apoptosis trigger | `caspase activity > threshold` | Bcl-2 family balance, labeled simplified |
| Photosynthesis | `6CO2+6H2O+light → C6H12O6+6O2` | Rate limited by light/CO2/temp, see 16 |
| Osmotic volume | `water flux ∝ solute gradient` | Swell/shrink, wall resists in plants |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| Mitochondria | Nucleus | ATP + retrograde signals | Energy stress alters expression |
| ER | Golgi | Vesicular cargo flow | Bottleneck = secretion cap |
| Lysosome | Mitochondria | Mitophagy | Quality control loop |
| Membrane receptors | Nucleus | Signal cascades (MAPK etc.) | Amplification + feedback |
| Cytoskeleton | Vesicles | Motor transport (kinesin/dynein) | ATP cost per step |
| Chloroplast | Mitochondria | Sugar/O2 exchange | Day/night net flux flips |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| Tissue | Cell | Click cell; type from tissue | Inherits O2/pH/nutrients |
| Cell | Organelle | Click organelle | Activity/integrity from cell state |
| Organelle | Molecule | Zoom <100 nm | Pools→particles via volume×concentration |
| Cell | Neighbor cells | Pan / junction view | Gap junctions, paracrine fields |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Add nutrient/toxin | Concentration sliders | Uptake, metabolism, damage | Transporter saturation |
| Block pump/channel | Drug presets (ouabain, TTX) | Potential collapse / no action potential | Dose-response curve |
| Trigger division | Growth factor dose | Cycle G1/S/G2/M with checkpoints | DNA damage blocks at checkpoint |
| Induce apoptosis/necrosis | Signal vs insult | Clean dismantling vs rupture+inflammation | Distinct visuals + consequences |
| Starve cell | Glucose/O2 sliders to 0 | ATP fall, autophagy, death timer | Glycolysis-only survival if glucose present |
| Change tonicity | Hypo/hypertonic slider | Swell/shrink, lysis or plasmolysis | Wall prevents plant lysis |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- Organelle counts/positions are representative, not a tomogram of a real cell.
- Molecular crowding shown stylized; true cytosol is ~20–30% protein by volume.
- Signaling cascades are named pathways with lumped steps, not every phosphorylation.
- Cell-type presets cover ~30 types; rare types map to nearest preset, labeled.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| CELL-01 | Block Na/K pump | Potential depolarizes toward 0 over minutes | ±20% |
| CELL-02 | Glucose+O2 present | ATP stable; remove O2 → ATP falls, lactate↑ | direction |
| CELL-03 | DNA damage + division trigger | Checkpoint arrest, no division | exact |
| CELL-04 | Ca²⁺ spike | Downstream contraction/secretion per cell type | threshold |
| CELL-05 | Hypotonic, animal vs plant | Animal swells/lyses, plant turgor rises | direction |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- RBC preset: no nucleus/mitochondria — UI must not offer division/transcription.
- Plant cell in dark: chloroplast idle, respiration continues; net O2 negative.
- Cancer preset: checkpoint loss + growth autonomy, labeled mechanism model.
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

### Plasma membrane

- Scale: 7 nm. State: potential, permeability, receptors, pumps.
- Na/K ATPase: 3 Na out, 2 K in per ATP.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Nucleus

- Scale: 5–10 µm. State: DNA, transcription rate, nuclear pores.
- See 13.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Mitochondrion

- Scale: 0.5–10 µm. State: count 100–2000, membrane potential, ATP rate.
- Own DNA, fission/fusion.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Ribosome

- Scale: 25 nm. State: count ~10^6, translation rate.
- Free vs ER-bound.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### ER (rough/smooth)

- Scale: network. State: folding capacity, Ca store, lipid synthesis.
- UPR on overload.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Golgi

- Scale: stack. State: processing throughput, vesicles.
- Glycosylation, sorting.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Lysosome

- Scale: 0.5 µm. State: pH ~4.8, enzyme activity, autophagy rate.
- Digestion/recycling.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Cytoskeleton

- Scale: filaments. State: tension, transport tracks, division spindle.
- Actin/microtubule/intermediate.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Vesicle

- Scale: 50–200 nm. State: cargo, fusion rate.
- Exo/endocytosis.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Chloroplast (plant)

- Scale: 5 µm. State: photosynthesis rate, starch.
- Plant/algal cells only.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Cell wall

- Scale: 0.1–1 µm. State: turgor, rigidity.
- Plant/fungal/bacterial; absent in animal.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Vacuole (plant)

- Scale: large. State: turgor pressure, storage.
- Up to 90% cell volume.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Peroxisome

- Scale: 0.5 µm. State: oxidative detox rate.
- H2O2 handled by catalase.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Cell diameter** (µm): range 5–100, reference 20. Egg 100+, RBC 7, lymphocyte 7. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Cytosolic pH** (pH): range 7.0–7.4, reference 7.2. Lysosome 4.8, mitochondrial matrix ~8. Out-of-range input clamps with explanation; alarms use hysteresis.
- **ATP turnover** (molecules/s/cell): range 10^7–10^9, reference type-dep.. Pool turns over in ~1 min. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Membrane potential** (mV): range -90 to -40, reference -70. Nernst per ion + pump/leak balance. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Intracellular Ca²⁺ rest** (nM): range 50–200, reference 100. Signal spikes to µM. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Protein count** (molecules): range 10^8–10^10, reference ~10^9. ~10^4 kinds expressed. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Division time** (h): range 20 min–never, reference 24 (cultured). Neuron/RBC: no division. Out-of-range input clamps with explanation; alarms use hysteresis.
- **O2 consumption** (fmol/min): range type-dep., reference preset. Caps oxidative ATP. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Mitochondria count** (count): range 0–2000, reference 500. RBC 0, muscle/heart high. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Surface/volume** (1/µm): range falls with size, reference computed. Diffusion limit on cell size. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **Mitochondria → Nucleus**: via atp + retrograde signals; effect: energy stress alters expression. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **ER → Golgi**: via vesicular cargo flow; effect: bottleneck = secretion cap. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Lysosome → Mitochondria**: via mitophagy; effect: quality control loop. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Membrane receptors → Nucleus**: via signal cascades (mapk etc.); effect: amplification + feedback. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Cytoskeleton → Vesicles**: via motor transport (kinesin/dynein); effect: atp cost per step. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Chloroplast → Mitochondria**: via sugar/o2 exchange; effect: day/night net flux flips. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Add nutrient/toxin

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Concentration sliders. Expected: Uptake, metabolism, damage.
- Guard check: Transporter saturation — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Block pump/channel

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Drug presets (ouabain, TTX). Expected: Potential collapse / no action potential.
- Guard check: Dose-response curve — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Trigger division

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Growth factor dose. Expected: Cycle G1/S/G2/M with checkpoints.
- Guard check: DNA damage blocks at checkpoint — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Induce apoptosis/necrosis

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Signal vs insult. Expected: Clean dismantling vs rupture+inflammation.
- Guard check: Distinct visuals + consequences — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Starve cell

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Glucose/O2 sliders to 0. Expected: ATP fall, autophagy, death timer.
- Guard check: Glycolysis-only survival if glucose present — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Change tonicity

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Hypo/hypertonic slider. Expected: Swell/shrink, lysis or plasmolysis.
- Guard check: Wall prevents plant lysis — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Cell diameter | §3 parameter / derived | per substep, display ≤10 Hz | Reference 20 µm; range 5–100 shown as band |
| Cytosolic pH | §3 parameter / derived | per substep, display ≤10 Hz | Reference 7.2 pH; range 7.0–7.4 shown as band |
| ATP turnover | §3 parameter / derived | per substep, display ≤10 Hz | Reference type-dep. molecules/s/cell; range 10^7–10^9 shown as band |
| Membrane potential | §3 parameter / derived | per substep, display ≤10 Hz | Reference -70 mV; range -90 to -40 shown as band |
| Intracellular Ca²⁺ rest | §3 parameter / derived | per substep, display ≤10 Hz | Reference 100 nM; range 50–200 shown as band |
| Protein count | §3 parameter / derived | per substep, display ≤10 Hz | Reference ~10^9 molecules; range 10^8–10^10 shown as band |
| Division time | §3 parameter / derived | per substep, display ≤10 Hz | Reference 24 (cultured) h; range 20 min–never shown as band |
| O2 consumption | §3 parameter / derived | per substep, display ≤10 Hz | Reference preset fmol/min; range type-dep. shown as band |
| Mitochondria count | §3 parameter / derived | per substep, display ≤10 Hz | Reference 500 count; range 0–2000 shown as band |
| Surface/volume | §3 parameter / derived | per substep, display ≤10 Hz | Reference computed 1/µm; range falls with size shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **CELL-01**: arrange reference state, apply setup (Block Na/K pump), assert Potential depolarizes toward 0 over minutes within ±20%. Run at two substep sizes; both must pass (09 SIM-03).
- **CELL-02**: arrange reference state, apply setup (Glucose+O2 present), assert ATP stable; remove O2 → ATP falls, lactate↑ within direction. Run at two substep sizes; both must pass (09 SIM-03).
- **CELL-03**: arrange reference state, apply setup (DNA damage + division trigger), assert Checkpoint arrest, no division within exact. Run at two substep sizes; both must pass (09 SIM-03).
- **CELL-04**: arrange reference state, apply setup (Ca²⁺ spike), assert Downstream contraction/secretion per cell type within threshold. Run at two substep sizes; both must pass (09 SIM-03).
- **CELL-05**: arrange reference state, apply setup (Hypotonic, animal vs plant), assert Animal swells/lyses, plant turgor rises within direction. Run at two substep sizes; both must pass (09 SIM-03).
