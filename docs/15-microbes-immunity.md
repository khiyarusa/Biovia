# 15 — Microbes & Immunity

Bacteria, viruses, fungi, and the immune system as interacting populations. Infection outcome emerges from growth vs clearance — dose, virulence, and immune state decide, not a scripted 'sick' flag.

## 1. Purpose and scope

This document is the implementable specification for microbes & immunity. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| Bacterium | 0.5–5 µm | strain, growthRate, resistance[], toxin | Binary fission; plasmid transfer |
| Virus | 20–300 nm | genome type, infectivity, mutation rate | Obligate intracellular; no metabolism alone |
| Fungus | µm–m | yeast/hyphal form, spores | Opportunistic presets |
| Innate immunity | cells+proteins | macrophage, neutrophil, complement, inflammation | Minutes–hours |
| Adaptive immunity | B/T cells | clones, antibody titer, memory | Days primary, hours–days secondary |
| Antibody | protein | class IgM/IgG/IgA, titer, affinity | Affinity maturation |
| Microbiome | gut/skin | diversity, metabolite output | Colonization resistance |
| Biofilm | surface | matrix, tolerance×100–1000 | Antibiotic penetration limit |
| Parasite (preset) | µm–m | life-cycle stage, host(s) | Malaria/worm simplified cycles |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Bacterial doubling | 10 min–24 h | min | 30 (E. coli rich) | In host usually slower |
| Viral burst size | 10–10000 | virions/cell | ~1000 | Lysis vs budding |
| Infectious dose ID50 | 10–10^8 | particles | strain preset | Cholera high, norovirus low |
| Incubation | hours–years | days | strain preset | Rabies/HIV long tails |
| Antibody titer | 0–10^5 | units | 0 naive | Memory persists years–life |
| Fever response | 37–41 | °C set-point | 38.5 typical | Pyrogen-driven, see 10 |
| Resistance frequency | 10^-9–10^-4 | fraction | strain preset | Selection under antibiotic |
| WBC count | 4–11 | ×10^9/L | 7 | Infection leukocytosis |
| CD4 count | 0–1500 | cells/µL | ~900 | HIV preset decline; AIDS <200 |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| Microbe growth | `dN/dt = rN − clearance·immune(N)` | Immune term saturates |
| Antibiotic kill | `kill = Emax·C/(EC50+C), MIC threshold` | Sub-MIC selects resistance |
| Antibody response | `logistic rise after lag, IgG t½ ~21 d` | Memory: faster+higher second time |
| R effective | `Re = R0·S/N·(1−intervention)` | Herd threshold 1−1/R0 |
| Inflammation | `mediators → vasodilation, permeability, pain` | Collateral tissue damage term |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| Microbe | Host cell | Adhesion, invasion, toxin, lysis | Tropism by receptor |
| Innate | Adaptive | Antigen presentation | Bridge, days |
| Microbiome | Pathogen | Competition, acids, bacteriocins | Antibiotics disrupt → C. diff preset |
| Immune | Self tissue | Autoimmunity presets | Tolerance failure |
| Vaccine | Adaptive | Memory without disease | Booster dynamics |
| Allergen | IgE/mast cells | Histamine release, anaphylaxis preset | Dose + sensitization |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| Body | Infection site | Click inflamed tissue | Load + immune infiltrate |
| Tissue | Microbe+immune cells | Zoom µm field | Phagocytosis animation tied to rates |
| Microbe | Genome/plasmid | Click microbe | Resistance genes, see 13 |
| Population | Transmission | Contact network view | R0/Re, herd threshold visual |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Infect | Strain, dose, route | Incubation→symptoms or clearance | Route changes ID50 |
| Antibiotic/antiviral | Drug, dose, duration | Kill curve, resistance selection | Stop early → relapse preset |
| Vaccinate | Type, timing | Memory, protection on challenge | Waning over years |
| Immunosuppress | Slider/preset | Opportunistic infections emerge | HIV preset: CD4 decline |
| Isolate / hygiene | Intervention sliders | Transmission Re falls | Compliance parameter |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- Strain presets are archetypes; real outbreaks vary — no epidemiological forecasting.
- Immune repertoire is clonal abstraction (~10^7 specificities compressed to tracked clones).
- Antibiotic guidance is mechanism education, never dosing advice for a real infection.
- Pandemic scenarios are sandbox math, labeled, with uncertainty bands.
- Vaccine content follows consensus science; effectiveness shown as ranges with waning.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| MIC-01 | Low dose, healthy host | Clearance without symptoms possible | probabilistic band |
| MIC-02 | Antibiotic above MIC | Load falls ≥3 log10 in 24 h (susceptible) | ±0.5 log |
| MIC-03 | Rechallenge after recovery | Faster clearance, higher antibody peak | direction |
| MIC-04 | Sub-MIC exposure | Resistance frequency rises over generations | monotonic |
| MIC-05 | Vaccinated cohort, Re<1 | Outbreak dies out | direction |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- Virus without host cells: no replication, decay only — UI must not show metabolism.
- Sterile site breach (blood) escalates severity vs gut lumen same load.
- Septic shock path when inflammation term exceeds cardiovascular compensation (11).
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

### Bacterium

- Scale: 0.5–5 µm. State: strain, growthRate, resistance[], toxin.
- Binary fission; plasmid transfer.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Virus

- Scale: 20–300 nm. State: genome type, infectivity, mutation rate.
- Obligate intracellular; no metabolism alone.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Fungus

- Scale: µm–m. State: yeast/hyphal form, spores.
- Opportunistic presets.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Innate immunity

- Scale: cells+proteins. State: macrophage, neutrophil, complement, inflammation.
- Minutes–hours.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Adaptive immunity

- Scale: B/T cells. State: clones, antibody titer, memory.
- Days primary, hours–days secondary.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Antibody

- Scale: protein. State: class IgM/IgG/IgA, titer, affinity.
- Affinity maturation.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Microbiome

- Scale: gut/skin. State: diversity, metabolite output.
- Colonization resistance.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Biofilm

- Scale: surface. State: matrix, tolerance×100–1000.
- Antibiotic penetration limit.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Parasite (preset)

- Scale: µm–m. State: life-cycle stage, host(s).
- Malaria/worm simplified cycles.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Bacterial doubling** (min): range 10 min–24 h, reference 30 (E. coli rich). In host usually slower. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Viral burst size** (virions/cell): range 10–10000, reference ~1000. Lysis vs budding. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Infectious dose ID50** (particles): range 10–10^8, reference strain preset. Cholera high, norovirus low. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Incubation** (days): range hours–years, reference strain preset. Rabies/HIV long tails. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Antibody titer** (units): range 0–10^5, reference 0 naive. Memory persists years–life. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Fever response** (°C set-point): range 37–41, reference 38.5 typical. Pyrogen-driven, see 10. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Resistance frequency** (fraction): range 10^-9–10^-4, reference strain preset. Selection under antibiotic. Out-of-range input clamps with explanation; alarms use hysteresis.
- **WBC count** (×10^9/L): range 4–11, reference 7. Infection leukocytosis. Out-of-range input clamps with explanation; alarms use hysteresis.
- **CD4 count** (cells/µL): range 0–1500, reference ~900. HIV preset decline; AIDS <200. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **Microbe → Host cell**: via adhesion, invasion, toxin, lysis; effect: tropism by receptor. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Innate → Adaptive**: via antigen presentation; effect: bridge, days. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Microbiome → Pathogen**: via competition, acids, bacteriocins; effect: antibiotics disrupt → c. diff preset. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Immune → Self tissue**: via autoimmunity presets; effect: tolerance failure. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Vaccine → Adaptive**: via memory without disease; effect: booster dynamics. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Allergen → IgE/mast cells**: via histamine release, anaphylaxis preset; effect: dose + sensitization. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Infect

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Strain, dose, route. Expected: Incubation→symptoms or clearance.
- Guard check: Route changes ID50 — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Antibiotic/antiviral

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Drug, dose, duration. Expected: Kill curve, resistance selection.
- Guard check: Stop early → relapse preset — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Vaccinate

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Type, timing. Expected: Memory, protection on challenge.
- Guard check: Waning over years — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Immunosuppress

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Slider/preset. Expected: Opportunistic infections emerge.
- Guard check: HIV preset: CD4 decline — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Isolate / hygiene

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Intervention sliders. Expected: Transmission Re falls.
- Guard check: Compliance parameter — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Bacterial doubling | §3 parameter / derived | per substep, display ≤10 Hz | Reference 30 (E. coli rich) min; range 10 min–24 h shown as band |
| Viral burst size | §3 parameter / derived | per substep, display ≤10 Hz | Reference ~1000 virions/cell; range 10–10000 shown as band |
| Infectious dose ID50 | §3 parameter / derived | per substep, display ≤10 Hz | Reference strain preset particles; range 10–10^8 shown as band |
| Incubation | §3 parameter / derived | per substep, display ≤10 Hz | Reference strain preset days; range hours–years shown as band |
| Antibody titer | §3 parameter / derived | per substep, display ≤10 Hz | Reference 0 naive units; range 0–10^5 shown as band |
| Fever response | §3 parameter / derived | per substep, display ≤10 Hz | Reference 38.5 typical °C set-point; range 37–41 shown as band |
| Resistance frequency | §3 parameter / derived | per substep, display ≤10 Hz | Reference strain preset fraction; range 10^-9–10^-4 shown as band |
| WBC count | §3 parameter / derived | per substep, display ≤10 Hz | Reference 7 ×10^9/L; range 4–11 shown as band |
| CD4 count | §3 parameter / derived | per substep, display ≤10 Hz | Reference ~900 cells/µL; range 0–1500 shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **MIC-01**: arrange reference state, apply setup (Low dose, healthy host), assert Clearance without symptoms possible within probabilistic band. Run at two substep sizes; both must pass (09 SIM-03).
- **MIC-02**: arrange reference state, apply setup (Antibiotic above MIC), assert Load falls ≥3 log10 in 24 h (susceptible) within ±0.5 log. Run at two substep sizes; both must pass (09 SIM-03).
- **MIC-03**: arrange reference state, apply setup (Rechallenge after recovery), assert Faster clearance, higher antibody peak within direction. Run at two substep sizes; both must pass (09 SIM-03).
- **MIC-04**: arrange reference state, apply setup (Sub-MIC exposure), assert Resistance frequency rises over generations within monotonic. Run at two substep sizes; both must pass (09 SIM-03).
- **MIC-05**: arrange reference state, apply setup (Vaccinated cohort, Re<1), assert Outbreak dies out within direction. Run at two substep sizes; both must pass (09 SIM-03).
