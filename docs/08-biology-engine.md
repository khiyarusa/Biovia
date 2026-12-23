# 08 — Biology Engine

The biology engine is the shared rule layer for every living thing in Biovia: human, cell, microbe, plant, and ecosystem agents all read/write the same typed state. Rendering never owns biology; it subscribes to snapshots. If a visual effect has no state variable behind it, it does not ship.

## 1. Purpose and scope

This document is the implementable specification for biology engine. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| Organism | 10^-2–2 m | speciesId, age, mass, energy, health, alive | Top-level agent; owns systems, never individual molecules |
| BodySystem | organ scale | throughput, capacity, stress, efficiency | Cardiovascular, respiratory, nervous, etc.; see 11 |
| Organ | 1–30 cm | volume, perfusion, O2, damage, function% | Function is computed, never set directly by UI |
| Tissue | 0.1–10 mm | cellDensity, extracellularMatrix, hydration | Aggregates cells; no per-cell cost at body zoom |
| Cell | 5–100 µm | type, cyclePhase, ATP, membranePotential, alive | Full model only inside cell zoom; sampled elsewhere |
| Organelle | 0.1–10 µm | count, activity, integrity | See 12; counts are distributions, not exact census |
| MoleculePool | nm | concentration per species, compartment | Well-mixed compartment assumption; see 14 |
| Gene | nm–µm | sequence, expression, methylation | See 13; expression is a rate, not on/off only |
| Microbe | 0.2–10 µm | strain, growthRate, resistance, virulence | See 15; population model above 10^4 individuals |
| Population | habitat | N, ageStructure, alleleFreq, biomass | See 16; individual model only for focal species |
| Environment | habitat | T, pH, light, water, nutrients, toxins | Boundary conditions for all lower scales |
| Signal | any | kind, source, target, strength, halfLife | Hormone/neurotransmitter/cytokine unified type |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Simulation tick (body) | 0.01–1 | s sim-time | 0.1 | Adaptive: 0.01 during events, 1 at rest |
| Simulation tick (cell) | 0.001–0.1 | s sim-time | 0.01 | Diffusion stability bound, see 09 |
| Time scale | 0.001–10000 | × real | 1 | Log slider; equations use sim-time only |
| Body temperature | 35–42 | °C | 37.0 | Damage accelerates >39.5, see 10 |
| Blood pH | 6.8–7.8 | pH | 7.40 | Viable band 7.35–7.45; alarms outside 7.2–7.6 |
| ATP (cell) | 1–10 | mM | 3 | Typical cytosolic range; pool, not molecule count |
| Membrane potential | -90 to -40 | mV | -70 | Neuron rest ≈-70, muscle ≈-90 |
| O2 saturation SpO2 | 50–100 | % | 98 | <90 hypoxemia warning, <80 critical |
| Glucose (blood) | 2–30 | mmol/L | 5.0 | Fasting 3.9–5.5; hypoglycemia <3.9 |
| Energy reserve | 0–200000 | kcal | ~100000 | Fat+glycogen; starvation model in 10 |
| Damage | 0–1 | fraction | 0 | Per organ; 1 = nonfunctional, not deleted |
| Health index | 0–100 | score | computed | Weighted function, never a stored truth |
| Mutation rate | 10^-10–10^-6 | /base/division | 10^-9 | Somatic vs germline distinguished |
| Diffusion coeff (small mol.) | 10^-10–10^-9 | m²/s | 5×10^-10 | In cytosol; water ≈10^-9 |
| Enzyme kcat | 1–10^6 | /s | per enzyme | Carbonic anhydrase ~10^6, most 10–10^3 |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| Mass balance | `dM/dt = intake − excretion − oxidation` | Every pool; solver must conserve within tolerance |
| Energy balance | `dE/dt = intake − BMR − activity − thermoregulation` | kcal/day at body scale, ATP/s at cell scale |
| Michaelis–Menten | `v = Vmax·[S]/(Km+[S])` | Default enzyme kinetics unless cooperativity flagged |
| Hill function | `f = x^n/(K^n+x^n)` | Switch-like regulation, n=1–4 typical |
| Fick diffusion | `J = −D·∇C` | Compartment flux form: J = P·A·(C1−C2) |
| Exponential growth | `dN/dt = rN(1−N/K)` | Logistic cap K from environment, see 15/16 |
| Damage/repair | `dD/dt = insult − repair·(1−D)·perfusion` | Repair requires O2+ATP; zero perfusion ⇒ no repair |
| Signal decay | `S(t)=S0·2^(−t/t½)` | Half-lives: neurotransmitter ms–s, hormone min–h |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| Environment | Organism | T/pH/light/toxin boundary | Drives thermoregulation, stress, growth |
| Organism | BodySystem | Neural + hormonal signals | Heart rate, ventilation, secretion set-points |
| BodySystem | Organ | Perfusion pressure & flow | O2/nutrient delivery caps organ function |
| Organ | Tissue | Local O2, pH, metabolites | Ischemia → damage accumulation |
| Tissue | Cell | Paracrine signals, matrix stiffness | Division, differentiation, apoptosis cues |
| Cell | Organelle | ATP demand, Ca²⁺ signals | Mitochondrial output, ER stress response |
| Gene | Protein pool | Transcription→translation rate | Enzyme capacity Vmax changes over hours |
| Microbe | Immune system | Antigen load | Inflammation, fever, antibody production |
| Population | Environment | Consumption, waste, predation | Carrying capacity feedback, see 16 |
| Signal | Target receptor | Occupancy = S/(Kd+S) | Saturation prevents unbounded response |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| Ecosystem | Organism | Click organism / zoom threshold | Species, age, health; population stats frozen as context |
| Organism | Body system | Click system layer | Vitals continue; other systems summarized |
| System | Organ | Click organ | Perfusion/O2/damage carry over exactly |
| Organ | Tissue | Zoom past 10 mm field | Cell density sampled from tissue state |
| Tissue | Cell | Click cell | Cell inherits tissue O2/pH/ATP context |
| Cell | Organelle | Click organelle | Counts/activity from cell state, see 12 |
| Organelle | Molecule | Zoom past 100 nm field | Concentrations become particle counts via volume |
| Molecule | Atom | Click atom/bond | Element identity only; no quantum model |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Change time scale | Log slider 0.001×–10000× | All rates scale in sim-time | Events still resolve; substep cap enforced |
| Feed / starve organism | Meal presets or kcal slider | Glucose, glycogen, fat pools | Cannot exceed gut absorption rate |
| Injure organ | Damage brush / insult preset | Damage↑, inflammation, pain signal | Damage capped 0–1; repair begins immediately |
| Add drug/toxin | Dose mg/kg, route IV/oral | Plasma concentration curve | LD50 warning; reversible until damage threshold |
| Change environment | T, O2%, pH, light sliders | Boundary conditions | Acclimation over sim-hours, not instant |
| Mutate gene | Edit base / preset variant | Protein function/expression | Phenotype emerges via pathway, not scripted |
| Infect host | Strain + inoculum size | Microbe population + immune response | Dose below ID50 may clear spontaneously |
| Kill / revive (sandbox) | Explicit toggle | alive flag, all rates → decay only | Revive only in sandbox, labeled non-physical |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- No quantum chemistry: bonds are valence/energy rules, electrons are not simulated (see 14).
- Consciousness, pain qualia, and subjective experience are not modeled; pain is a signal variable.
- Exact cell census of a human (~3.7×10^13) is never simulated; aggregates + sampled focal cells only.
- Gene→trait mapping is pathway-mediated and probabilistic; no single 'gene for' claims in UI copy.
- Drug effects are class-level pharmacokinetics, not patient-specific prediction; no medical advice.
- Evolution is population genetics over generations, not directed progress; no ladder-of-life framing.
- Timescales are compressed by time-scale control and labeled; a 'day' at 1000× is not real time.
- Unknown parameters show ranges in inspector, not false-precision single values.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| BIO-01 | Closed system, no intake, 24 sim-h | Total mass change = excretion+oxidation only | ±0.1% |
| BIO-02 | Glucose bolus 75 g oral | Blood glucose peaks 30–60 min, returns <7.8 mmol/L by 2 h | ±15% peak |
| BIO-03 | Set ambient 40 °C, rest | Core T rises, sweating/vasodilation activate before 38.5 °C | ±0.3 °C |
| BIO-04 | Zero perfusion to organ | Function→0, damage rate maximal, no repair | monotonic |
| BIO-05 | Zoom body→cell→body | Organ O2/damage identical before/after | exact |
| BIO-06 | 10000× time scale, 1 sim-year | No NaN, no negative pools, event log complete | 0 violations |
| BIO-07 | Enzyme substrate sweep | Rate follows Michaelis–Menten, saturates at Vmax | ±2% |
| BIO-08 | Signal injection | Decay half-life matches parameter | ±5% |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- Negative concentrations are clamped at solver level and logged as bugs, never silently displayed.
- NaN in any state variable halts that subsystem, shows diagnostic, preserves last good snapshot.
- Extinct population (N=0) cannot spontaneously reappear without explicit reintroduction action.
- Dead organism: metabolism stops, decomposition (microbes) takes over; UI must not show vitals.
- Parameter extremes (pH 6.8, T 42 °C) produce damage/death, not crashes or superpowers.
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

### Organism

- Scale: 10^-2–2 m. State: speciesId, age, mass, energy, health, alive.
- Top-level agent; owns systems, never individual molecules.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### BodySystem

- Scale: organ scale. State: throughput, capacity, stress, efficiency.
- Cardiovascular, respiratory, nervous, etc.; see 11.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Organ

- Scale: 1–30 cm. State: volume, perfusion, O2, damage, function%.
- Function is computed, never set directly by UI.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Tissue

- Scale: 0.1–10 mm. State: cellDensity, extracellularMatrix, hydration.
- Aggregates cells; no per-cell cost at body zoom.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Cell

- Scale: 5–100 µm. State: type, cyclePhase, ATP, membranePotential, alive.
- Full model only inside cell zoom; sampled elsewhere.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Organelle

- Scale: 0.1–10 µm. State: count, activity, integrity.
- See 12; counts are distributions, not exact census.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### MoleculePool

- Scale: nm. State: concentration per species, compartment.
- Well-mixed compartment assumption; see 14.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Gene

- Scale: nm–µm. State: sequence, expression, methylation.
- See 13; expression is a rate, not on/off only.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Microbe

- Scale: 0.2–10 µm. State: strain, growthRate, resistance, virulence.
- See 15; population model above 10^4 individuals.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Population

- Scale: habitat. State: N, ageStructure, alleleFreq, biomass.
- See 16; individual model only for focal species.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Environment

- Scale: habitat. State: T, pH, light, water, nutrients, toxins.
- Boundary conditions for all lower scales.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Signal

- Scale: any. State: kind, source, target, strength, halfLife.
- Hormone/neurotransmitter/cytokine unified type.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Simulation tick (body)** (s sim-time): range 0.01–1, reference 0.1. Adaptive: 0.01 during events, 1 at rest. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Simulation tick (cell)** (s sim-time): range 0.001–0.1, reference 0.01. Diffusion stability bound, see 09. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Time scale** (× real): range 0.001–10000, reference 1. Log slider; equations use sim-time only. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Body temperature** (°C): range 35–42, reference 37.0. Damage accelerates >39.5, see 10. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Blood pH** (pH): range 6.8–7.8, reference 7.40. Viable band 7.35–7.45; alarms outside 7.2–7.6. Out-of-range input clamps with explanation; alarms use hysteresis.
- **ATP (cell)** (mM): range 1–10, reference 3. Typical cytosolic range; pool, not molecule count. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Membrane potential** (mV): range -90 to -40, reference -70. Neuron rest ≈-70, muscle ≈-90. Out-of-range input clamps with explanation; alarms use hysteresis.
- **O2 saturation SpO2** (%): range 50–100, reference 98. <90 hypoxemia warning, <80 critical. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Glucose (blood)** (mmol/L): range 2–30, reference 5.0. Fasting 3.9–5.5; hypoglycemia <3.9. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Energy reserve** (kcal): range 0–200000, reference ~100000. Fat+glycogen; starvation model in 10. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Damage** (fraction): range 0–1, reference 0. Per organ; 1 = nonfunctional, not deleted. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Health index** (score): range 0–100, reference computed. Weighted function, never a stored truth. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Mutation rate** (/base/division): range 10^-10–10^-6, reference 10^-9. Somatic vs germline distinguished. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Diffusion coeff (small mol.)** (m²/s): range 10^-10–10^-9, reference 5×10^-10. In cytosol; water ≈10^-9. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Enzyme kcat** (/s): range 1–10^6, reference per enzyme. Carbonic anhydrase ~10^6, most 10–10^3. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **Environment → Organism**: via t/ph/light/toxin boundary; effect: drives thermoregulation, stress, growth. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Organism → BodySystem**: via neural + hormonal signals; effect: heart rate, ventilation, secretion set-points. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **BodySystem → Organ**: via perfusion pressure & flow; effect: o2/nutrient delivery caps organ function. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Organ → Tissue**: via local o2, ph, metabolites; effect: ischemia → damage accumulation. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Tissue → Cell**: via paracrine signals, matrix stiffness; effect: division, differentiation, apoptosis cues. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Cell → Organelle**: via atp demand, ca²⁺ signals; effect: mitochondrial output, er stress response. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Gene → Protein pool**: via transcription→translation rate; effect: enzyme capacity vmax changes over hours. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Microbe → Immune system**: via antigen load; effect: inflammation, fever, antibody production. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Population → Environment**: via consumption, waste, predation; effect: carrying capacity feedback, see 16. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Signal → Target receptor**: via occupancy = s/(kd+s); effect: saturation prevents unbounded response. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Change time scale

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Log slider 0.001×–10000×. Expected: All rates scale in sim-time.
- Guard check: Events still resolve; substep cap enforced — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Feed / starve organism

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Meal presets or kcal slider. Expected: Glucose, glycogen, fat pools.
- Guard check: Cannot exceed gut absorption rate — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Injure organ

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Damage brush / insult preset. Expected: Damage↑, inflammation, pain signal.
- Guard check: Damage capped 0–1; repair begins immediately — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Add drug/toxin

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Dose mg/kg, route IV/oral. Expected: Plasma concentration curve.
- Guard check: LD50 warning; reversible until damage threshold — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Change environment

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: T, O2%, pH, light sliders. Expected: Boundary conditions.
- Guard check: Acclimation over sim-hours, not instant — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Mutate gene

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Edit base / preset variant. Expected: Protein function/expression.
- Guard check: Phenotype emerges via pathway, not scripted — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Infect host

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Strain + inoculum size. Expected: Microbe population + immune response.
- Guard check: Dose below ID50 may clear spontaneously — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Kill / revive (sandbox)

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Explicit toggle. Expected: alive flag, all rates → decay only.
- Guard check: Revive only in sandbox, labeled non-physical — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Simulation tick (body) | §3 parameter / derived | per substep, display ≤10 Hz | Reference 0.1 s sim-time; range 0.01–1 shown as band |
| Simulation tick (cell) | §3 parameter / derived | per substep, display ≤10 Hz | Reference 0.01 s sim-time; range 0.001–0.1 shown as band |
| Time scale | §3 parameter / derived | per substep, display ≤10 Hz | Reference 1 × real; range 0.001–10000 shown as band |
| Body temperature | §3 parameter / derived | per substep, display ≤10 Hz | Reference 37.0 °C; range 35–42 shown as band |
| Blood pH | §3 parameter / derived | per substep, display ≤10 Hz | Reference 7.40 pH; range 6.8–7.8 shown as band |
| ATP (cell) | §3 parameter / derived | per substep, display ≤10 Hz | Reference 3 mM; range 1–10 shown as band |
| Membrane potential | §3 parameter / derived | per substep, display ≤10 Hz | Reference -70 mV; range -90 to -40 shown as band |
| O2 saturation SpO2 | §3 parameter / derived | per substep, display ≤10 Hz | Reference 98 %; range 50–100 shown as band |
| Glucose (blood) | §3 parameter / derived | per substep, display ≤10 Hz | Reference 5.0 mmol/L; range 2–30 shown as band |
| Energy reserve | §3 parameter / derived | per substep, display ≤10 Hz | Reference ~100000 kcal; range 0–200000 shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **BIO-01**: arrange reference state, apply setup (Closed system, no intake, 24 sim-h), assert Total mass change = excretion+oxidation only within ±0.1%. Run at two substep sizes; both must pass (09 SIM-03).
- **BIO-02**: arrange reference state, apply setup (Glucose bolus 75 g oral), assert Blood glucose peaks 30–60 min, returns <7.8 mmol/L by 2 h within ±15% peak. Run at two substep sizes; both must pass (09 SIM-03).
- **BIO-03**: arrange reference state, apply setup (Set ambient 40 °C, rest), assert Core T rises, sweating/vasodilation activate before 38.5 °C within ±0.3 °C. Run at two substep sizes; both must pass (09 SIM-03).
- **BIO-04**: arrange reference state, apply setup (Zero perfusion to organ), assert Function→0, damage rate maximal, no repair within monotonic. Run at two substep sizes; both must pass (09 SIM-03).
- **BIO-05**: arrange reference state, apply setup (Zoom body→cell→body), assert Organ O2/damage identical before/after within exact. Run at two substep sizes; both must pass (09 SIM-03).
- **BIO-06**: arrange reference state, apply setup (10000× time scale, 1 sim-year), assert No NaN, no negative pools, event log complete within 0 violations. Run at two substep sizes; both must pass (09 SIM-03).
- **BIO-07**: arrange reference state, apply setup (Enzyme substrate sweep), assert Rate follows Michaelis–Menten, saturates at Vmax within ±2%. Run at two substep sizes; both must pass (09 SIM-03).
- **BIO-08**: arrange reference state, apply setup (Signal injection), assert Decay half-life matches parameter within ±5%. Run at two substep sizes; both must pass (09 SIM-03).
