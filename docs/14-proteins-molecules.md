# 14 — Proteins & Molecules

Chemistry layer: atoms with valence, molecules with structure, proteins that fold (stylized) and act as enzymes/receptors/transporters. Concentrations drive rates; single-molecule view is a sample of the pool.

## 1. Purpose and scope

This document is the implementable specification for proteins & molecules. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| Atom | 0.1 nm | element, charge, bonds | 118 elements, biology subset highlighted |
| Small molecule | nm | formula, concentration, compartment | Glucose, ATP, O2, CO2, ions |
| Amino acid | nm | 20 standard, side-chain class | Codon table link to 13 |
| Protein | 2–20 nm | sequence, fold class, activity, count | Fold = predicted/stylized, labeled |
| Enzyme | protein | Km, Vmax, inhibitors, cofactors | See kinetics below |
| Receptor | membrane protein | Kd, occupancy, downstream signal | Saturation + desensitization |
| Lipid/membrane | bilayer | fluidity, permeability per solute | Cholesterol modulates |
| Nucleic acid | nm–µm | sequence, structure | DNA/RNA, see 13 |
| Pathway | network | flux per step, bottleneck | Glycolysis, TCA, ETC, photosynthesis |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Protein length | 50–30000 | aa | ~400 median | Titin huge, insulin 51 |
| Enzyme Km | 10^-6–10^-2 | M | per enzyme | Substrate affinity |
| kcat | 1–10^6 | /s | per enzyme | Diffusion limit ~10^8–10^9 /M/s |
| Binding Kd | 10^-12–10^-3 | M | per pair | Antibody/hormone ~nM, metabolite µM–mM |
| pH optimum | 1–11 | pH | enzyme preset | Pepsin ~2, trypsin ~8 |
| Temp optimum | 0–80 | °C | 37 human enzymes | Denaturation curve above |
| ATP hydrolysis ΔG | -30 to -60 | kJ/mol | ~-50 in cell | Standard -30.5, cellular more negative |
| Concentration range | pM–M | M | pool-dep. | Log scale UI |
| Membrane permeability | 10^-12–10^-2 | cm/s | per solute | O2 high, ions low without channels |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| Michaelis–Menten | `v=Vmax[S]/(Km+[S])` | Competitive inhibition: Km apparent↑ |
| Binding occupancy | `θ=[L]/(Kd+[L])` | Hill extension (hemoglobin n≈2.8) |
| O2–hemoglobin | `sigmoid, P50≈26 mmHg` | Bohr effect: CO2/H+ shift right |
| Arrhenius/Q10 | `rate ×2–3 per 10 °C` | Until denaturation dominates |
| Osmosis | `water toward higher solute` | van 't Hoff π=CRT |
| Pathway flux | `bottleneck step caps total` | Feedback inhibition at committed step |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| Enzyme | Substrate→product | Pathway flux, feedback inhibition | Glycolysis/TCA/ETC presets |
| Drug | Enzyme/receptor | Agonist/antagonist/inhibitor | Dose-response EC50 |
| Antibody | Antigen | Binding, neutralization, opsonization | See 15 |
| Protein misfold | Aggregation | Proteotoxic stress, disease presets | Prion preset labeled simplified |
| Cofactor | Enzyme | Vitamin/metal requirement | Deficiency presets |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| Organelle | Molecule pool | Zoom <100 nm | Counts from concentration×volume |
| Protein | Amino-acid chain | Unfold toggle | Sequence ↔ 3D highlight sync |
| Molecule | Atom/bond | Click atom | Valence/charge, no orbitals simulated |
| Pathway | Enzyme | Click step | Km/Vmax/inhibitors for that step |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Build molecule | Drag atoms, bonds auto-valence | Formula, mass, polarity estimate | Invalid valence blocked with reason |
| Mutate protein | Swap amino acid | Activity/stability change estimate | Active-site vs surface matters |
| Add inhibitor/drug | Dose slider | Pathway flux change | Competitive vs noncompetitive shown |
| Change pH/temp | Sliders | Activity curve, denaturation | Reversible vs irreversible zone |
| Block pathway step | Inhibitor preset | Upstream accumulation, downstream starvation | Bypass/rescue metabolite option |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- Protein folding is not simulated from physics; folds are templates/predictions, labeled.
- Bond energies and reaction ΔG are tabulated classes, not quantum calculation.
- Single-molecule animation is illustrative sampling; rates come from pool kinetics.
- Drug binding is class-level; no docking claims, no medical guidance.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| MOL-01 | Substrate sweep | MM curve, half-max at Km | ±2% |
| MOL-02 | Competitive inhibitor | Km apparent↑, Vmax unchanged | ±5% |
| MOL-03 | Hemoglobin O2 curve | P50 24–28 mmHg, sigmoid | in band |
| MOL-04 | Heat enzyme 60 °C | Activity collapses, cooling does not fully restore | hysteresis |
| MOL-05 | Noncompetitive inhibitor | Vmax↓, Km unchanged | ±5% |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- Valence violation impossible via builder; imported structures validated with error list.
- Concentration zero substrate: flux zero, no negative product.
- Denatured protein aggregates; refolding only where chaperone capacity allows.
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

### Atom

- Scale: 0.1 nm. State: element, charge, bonds.
- 118 elements, biology subset highlighted.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Small molecule

- Scale: nm. State: formula, concentration, compartment.
- Glucose, ATP, O2, CO2, ions.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Amino acid

- Scale: nm. State: 20 standard, side-chain class.
- Codon table link to 13.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Protein

- Scale: 2–20 nm. State: sequence, fold class, activity, count.
- Fold = predicted/stylized, labeled.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Enzyme

- Scale: protein. State: Km, Vmax, inhibitors, cofactors.
- See kinetics below.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Receptor

- Scale: membrane protein. State: Kd, occupancy, downstream signal.
- Saturation + desensitization.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Lipid/membrane

- Scale: bilayer. State: fluidity, permeability per solute.
- Cholesterol modulates.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Nucleic acid

- Scale: nm–µm. State: sequence, structure.
- DNA/RNA, see 13.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Pathway

- Scale: network. State: flux per step, bottleneck.
- Glycolysis, TCA, ETC, photosynthesis.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Protein length** (aa): range 50–30000, reference ~400 median. Titin huge, insulin 51. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Enzyme Km** (M): range 10^-6–10^-2, reference per enzyme. Substrate affinity. Out-of-range input clamps with explanation; alarms use hysteresis.
- **kcat** (/s): range 1–10^6, reference per enzyme. Diffusion limit ~10^8–10^9 /M/s. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Binding Kd** (M): range 10^-12–10^-3, reference per pair. Antibody/hormone ~nM, metabolite µM–mM. Out-of-range input clamps with explanation; alarms use hysteresis.
- **pH optimum** (pH): range 1–11, reference enzyme preset. Pepsin ~2, trypsin ~8. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Temp optimum** (°C): range 0–80, reference 37 human enzymes. Denaturation curve above. Out-of-range input clamps with explanation; alarms use hysteresis.
- **ATP hydrolysis ΔG** (kJ/mol): range -30 to -60, reference ~-50 in cell. Standard -30.5, cellular more negative. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Concentration range** (M): range pM–M, reference pool-dep.. Log scale UI. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Membrane permeability** (cm/s): range 10^-12–10^-2, reference per solute. O2 high, ions low without channels. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **Enzyme → Substrate→product**: via pathway flux, feedback inhibition; effect: glycolysis/tca/etc presets. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Drug → Enzyme/receptor**: via agonist/antagonist/inhibitor; effect: dose-response ec50. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Antibody → Antigen**: via binding, neutralization, opsonization; effect: see 15. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Protein misfold → Aggregation**: via proteotoxic stress, disease presets; effect: prion preset labeled simplified. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Cofactor → Enzyme**: via vitamin/metal requirement; effect: deficiency presets. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Build molecule

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Drag atoms, bonds auto-valence. Expected: Formula, mass, polarity estimate.
- Guard check: Invalid valence blocked with reason — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Mutate protein

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Swap amino acid. Expected: Activity/stability change estimate.
- Guard check: Active-site vs surface matters — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Add inhibitor/drug

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Dose slider. Expected: Pathway flux change.
- Guard check: Competitive vs noncompetitive shown — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Change pH/temp

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Sliders. Expected: Activity curve, denaturation.
- Guard check: Reversible vs irreversible zone — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Block pathway step

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Inhibitor preset. Expected: Upstream accumulation, downstream starvation.
- Guard check: Bypass/rescue metabolite option — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Protein length | §3 parameter / derived | per substep, display ≤10 Hz | Reference ~400 median aa; range 50–30000 shown as band |
| Enzyme Km | §3 parameter / derived | per substep, display ≤10 Hz | Reference per enzyme M; range 10^-6–10^-2 shown as band |
| kcat | §3 parameter / derived | per substep, display ≤10 Hz | Reference per enzyme /s; range 1–10^6 shown as band |
| Binding Kd | §3 parameter / derived | per substep, display ≤10 Hz | Reference per pair M; range 10^-12–10^-3 shown as band |
| pH optimum | §3 parameter / derived | per substep, display ≤10 Hz | Reference enzyme preset pH; range 1–11 shown as band |
| Temp optimum | §3 parameter / derived | per substep, display ≤10 Hz | Reference 37 human enzymes °C; range 0–80 shown as band |
| ATP hydrolysis ΔG | §3 parameter / derived | per substep, display ≤10 Hz | Reference ~-50 in cell kJ/mol; range -30 to -60 shown as band |
| Concentration range | §3 parameter / derived | per substep, display ≤10 Hz | Reference pool-dep. M; range pM–M shown as band |
| Membrane permeability | §3 parameter / derived | per substep, display ≤10 Hz | Reference per solute cm/s; range 10^-12–10^-2 shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **MOL-01**: arrange reference state, apply setup (Substrate sweep), assert MM curve, half-max at Km within ±2%. Run at two substep sizes; both must pass (09 SIM-03).
- **MOL-02**: arrange reference state, apply setup (Competitive inhibitor), assert Km apparent↑, Vmax unchanged within ±5%. Run at two substep sizes; both must pass (09 SIM-03).
- **MOL-03**: arrange reference state, apply setup (Hemoglobin O2 curve), assert P50 24–28 mmHg, sigmoid within in band. Run at two substep sizes; both must pass (09 SIM-03).
- **MOL-04**: arrange reference state, apply setup (Heat enzyme 60 °C), assert Activity collapses, cooling does not fully restore within hysteresis. Run at two substep sizes; both must pass (09 SIM-03).
- **MOL-05**: arrange reference state, apply setup (Noncompetitive inhibitor), assert Vmax↓, Km unchanged within ±5%. Run at two substep sizes; both must pass (09 SIM-03).
