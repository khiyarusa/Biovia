# 16 — Ecosystems & Evolution

Populations, food webs, nutrient cycles, and allele-frequency change over generations. Evolution is the long-timescale output of mutation, selection, drift, and gene flow — visible, measurable, and never goal-directed.

## 1. Purpose and scope

This document is the implementable specification for ecosystems & evolution. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| Population | habitat | N, age/sex structure, alleleFreq | Focal species individual-based optional |
| Species | — | traits, niche, trophic level | Trait distributions, not single values |
| Food web | habitat | predator/prey/competitor edges, strengths | Energy transfer ~10% per level |
| Habitat | km² | carrying capacity K per species, patches | Fragmentation/corridors |
| Nutrient pool | habitat | C, N, P, water cycles | Limiting nutrient logic |
| Climate | region | T, rainfall, seasonality, extremes | Scenario sliders, labeled |
| Fossil record | — | extinct lineages, trait history | Generated from sim history, labeled |
| Lineage tree | — | branching, divergence time | From reproductive isolation events |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Population N | 0–10^9 | individuals | preset | Log scale; extinction at 0 |
| Growth rate r | -1 to +2 | /yr | species preset | r- vs K-strategist presets |
| Carrying capacity K | habitat-dep. | individuals | computed | From resources, not magic number |
| Selection coefficient s | -1 to +1 | per generation | trait preset | Strong s=0.1, weak 0.001 |
| Mutation rate | 10^-9–10^-5 | /gene/gen | preset | See 13 |
| Migration rate m | 0–1 | /generation | 0.01 | Gene flow vs local adaptation |
| Trophic efficiency | 5–20 | % | 10 | Lindeman approximation, range shown |
| Generation time | days–decades | yr | species preset | Evolution speed scales with it |
| Effective size Ne | ≤ census N | individuals | computed | Bottlenecks crush Ne |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| Logistic | `dN/dt=rN(1−N/K)` | Overshoot/oscillation with delay |
| Lotka–Volterra | `prey/predator coupled ODEs` | Cycles emergent, damping options |
| Selection | `Δp from genotype fitnesses wAA,wAa,waa` | Exact allele recursion |
| Drift variance | `Var(Δp)=pq/(2Ne)` | Small Ne ⇒ drift dominates |
| Island biogeography | `S equilibrium immigration=extinction` | Area/distance effects |
| Response to selection | `R = h²·S` | Breeder's equation, see 13 |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| Predator | Prey | Functional response type I/II/III | Refuges stabilize |
| Plant | Herbivore | Defense chemistry vs digestion | Coevolution arms-race preset |
| Pollinator | Plant | Mutualism, network robustness | Loss cascades |
| Decomposer | Nutrient pool | Recycling rate | Bottleneck in cold/dry |
| Invasive species | Native web | Competition/predation, enemy release | Lag phase then boom |
| Keystone species | Web | Disproportionate effect | Removal test in missions |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| Region | Habitat patch | Click patch | Local N, resources |
| Habitat | Organism | Click individual | Focal agent full biology (08) |
| Population | Gene pool | Allele view | Frequencies, Hardy–Weinberg deviation |
| Present | Deep time | Time scrub generations | Fossil/lineage tree from history |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Introduce/remove species | Species picker | Web re-equilibration or cascade | Extinction debt delayed losses |
| Climate shift | ΔT, rainfall sliders | Range shifts, phenology mismatch | Rate matters vs adaptation |
| Harvest/hunt | Quota slider | MSY concept, collapse if exceeded | Age-selective effects |
| Fragment habitat | Draw barriers/corridors | Ne↓, drift↑, inbreeding | Corridor restores gene flow |
| Select trait | Artificial selection | Response = h²×selection differential | Limits + correlated traits |
| Restore habitat | Area/quality sliders | K↑, recolonization | Lag + source population needed |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- Food webs are simplified (10–40 species); real webs have hundreds — omission labeled.
- Climate scenarios are what-if sliders, not forecasts; no policy claims.
- Speciation is modeled as reproductive-isolation threshold, a simplification of a continuum.
- Human evolution content follows consensus science; no ladder, no teleology.
- Extinction risk output is scenario-relative, not a Red List assessment.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| ECO-01 | Logistic alone | N→K, no overshoot without delay | ±1% |
| ECO-02 | Predator removal | Prey boom then resource crash or new K | direction |
| ECO-03 | Neutral allele, Ne=50, 100 gen | Drift variance matches pq/2Ne | ±20% |
| ECO-04 | Strong selection s=0.1 | Beneficial allele sweeps in ~100 generations | ±25% |
| ECO-05 | Harvest > MSY sustained | Population collapse | direction |
| ECO-06 | Corridor added to fragments | Allele frequencies homogenize, Ne rises | direction |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- N below Allee threshold: decline accelerates despite resources (mate finding etc.).
- Extinction is permanent in-run; reintroduction is an explicit user action.
- Bottleneck: census recovers fast, genetic diversity recovers slowly — both shown.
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

### Population

- Scale: habitat. State: N, age/sex structure, alleleFreq.
- Focal species individual-based optional.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Species

- Scale: —. State: traits, niche, trophic level.
- Trait distributions, not single values.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Food web

- Scale: habitat. State: predator/prey/competitor edges, strengths.
- Energy transfer ~10% per level.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Habitat

- Scale: km². State: carrying capacity K per species, patches.
- Fragmentation/corridors.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Nutrient pool

- Scale: habitat. State: C, N, P, water cycles.
- Limiting nutrient logic.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Climate

- Scale: region. State: T, rainfall, seasonality, extremes.
- Scenario sliders, labeled.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Fossil record

- Scale: —. State: extinct lineages, trait history.
- Generated from sim history, labeled.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Lineage tree

- Scale: —. State: branching, divergence time.
- From reproductive isolation events.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Population N** (individuals): range 0–10^9, reference preset. Log scale; extinction at 0. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Growth rate r** (/yr): range -1 to +2, reference species preset. r- vs K-strategist presets. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Carrying capacity K** (individuals): range habitat-dep., reference computed. From resources, not magic number. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Selection coefficient s** (per generation): range -1 to +1, reference trait preset. Strong s=0.1, weak 0.001. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Mutation rate** (/gene/gen): range 10^-9–10^-5, reference preset. See 13. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Migration rate m** (/generation): range 0–1, reference 0.01. Gene flow vs local adaptation. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Trophic efficiency** (%): range 5–20, reference 10. Lindeman approximation, range shown. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Generation time** (yr): range days–decades, reference species preset. Evolution speed scales with it. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Effective size Ne** (individuals): range ≤ census N, reference computed. Bottlenecks crush Ne. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **Predator → Prey**: via functional response type i/ii/iii; effect: refuges stabilize. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Plant → Herbivore**: via defense chemistry vs digestion; effect: coevolution arms-race preset. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Pollinator → Plant**: via mutualism, network robustness; effect: loss cascades. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Decomposer → Nutrient pool**: via recycling rate; effect: bottleneck in cold/dry. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Invasive species → Native web**: via competition/predation, enemy release; effect: lag phase then boom. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Keystone species → Web**: via disproportionate effect; effect: removal test in missions. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Introduce/remove species

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Species picker. Expected: Web re-equilibration or cascade.
- Guard check: Extinction debt delayed losses — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Climate shift

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: ΔT, rainfall sliders. Expected: Range shifts, phenology mismatch.
- Guard check: Rate matters vs adaptation — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Harvest/hunt

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Quota slider. Expected: MSY concept, collapse if exceeded.
- Guard check: Age-selective effects — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Fragment habitat

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Draw barriers/corridors. Expected: Ne↓, drift↑, inbreeding.
- Guard check: Corridor restores gene flow — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Select trait

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Artificial selection. Expected: Response = h²×selection differential.
- Guard check: Limits + correlated traits — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Restore habitat

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Area/quality sliders. Expected: K↑, recolonization.
- Guard check: Lag + source population needed — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Population N | §3 parameter / derived | per substep, display ≤10 Hz | Reference preset individuals; range 0–10^9 shown as band |
| Growth rate r | §3 parameter / derived | per substep, display ≤10 Hz | Reference species preset /yr; range -1 to +2 shown as band |
| Carrying capacity K | §3 parameter / derived | per substep, display ≤10 Hz | Reference computed individuals; range habitat-dep. shown as band |
| Selection coefficient s | §3 parameter / derived | per substep, display ≤10 Hz | Reference trait preset per generation; range -1 to +1 shown as band |
| Mutation rate | §3 parameter / derived | per substep, display ≤10 Hz | Reference preset /gene/gen; range 10^-9–10^-5 shown as band |
| Migration rate m | §3 parameter / derived | per substep, display ≤10 Hz | Reference 0.01 /generation; range 0–1 shown as band |
| Trophic efficiency | §3 parameter / derived | per substep, display ≤10 Hz | Reference 10 %; range 5–20 shown as band |
| Generation time | §3 parameter / derived | per substep, display ≤10 Hz | Reference species preset yr; range days–decades shown as band |
| Effective size Ne | §3 parameter / derived | per substep, display ≤10 Hz | Reference computed individuals; range ≤ census N shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **ECO-01**: arrange reference state, apply setup (Logistic alone), assert N→K, no overshoot without delay within ±1%. Run at two substep sizes; both must pass (09 SIM-03).
- **ECO-02**: arrange reference state, apply setup (Predator removal), assert Prey boom then resource crash or new K within direction. Run at two substep sizes; both must pass (09 SIM-03).
- **ECO-03**: arrange reference state, apply setup (Neutral allele, Ne=50, 100 gen), assert Drift variance matches pq/2Ne within ±20%. Run at two substep sizes; both must pass (09 SIM-03).
- **ECO-04**: arrange reference state, apply setup (Strong selection s=0.1), assert Beneficial allele sweeps in ~100 generations within ±25%. Run at two substep sizes; both must pass (09 SIM-03).
- **ECO-05**: arrange reference state, apply setup (Harvest > MSY sustained), assert Population collapse within direction. Run at two substep sizes; both must pass (09 SIM-03).
- **ECO-06**: arrange reference state, apply setup (Corridor added to fragments), assert Allele frequencies homogenize, Ne rises within direction. Run at two substep sizes; both must pass (09 SIM-03).
