# 09 — Simulation Core

Deterministic, fixed-substep, multi-rate solver. Same seed + same action log = same outcome on any machine. Rendering frame rate never changes biology.

## 1. Purpose and scope

This document is the implementable specification for simulation core. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| SimClock | — | simTime, timeScale, paused, stepCount | Single source of time; wall clock only for UI |
| Solver | — | substep dt, method, errorEstimate | RK4 for ODEs, explicit Euler only where stable |
| Compartment | any | volume, pools{}, fluxes[] | Well-mixed; spatial gradients via compartment chains |
| Flux | edge | rate, source, sink, limiter | All transfers are fluxes; no teleporting mass |
| Event | — | time, kind, payload, priority | Scheduled: division, death, dose, season change |
| Agent | varies | id, type, state, rngStream | Per-agent RNG stream for reproducibility |
| Snapshot | — | version, state, checksum | Save/load + zoom transitions + undo |
| ActionLog | — | timestamped user actions | Replay = determinism test harness |
| SpatialGrid | habitat/tissue | cellSize, occupancy, fields | Diffusion + neighbor queries; see 15/16 |
| Field | grid | concentration[] per species | O2, nutrient, toxin, pheromone fields |
| LODManager | — | representation level per entity | Aggregate ↔ focal promotion/demotion |
| Diagnostics | — | conservation error, NaN count, lag | Visible in dev overlay, summarized for users |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Base substep | 0.001–1 | s | adaptive | Chosen by fastest active process |
| Max substeps/frame | 1–1000 | count | 200 | Beyond: sim slows, never spirals (spiral-of-death guard) |
| RK4 error tolerance | 10^-6–10^-3 | relative | 10^-4 | Step halving on exceedance |
| Diffusion stability | dt ≤ dx²/(2D) | s | enforced | Explicit scheme; implicit if violated by user grid |
| Agent cap (individual) | 10^3–10^5 | agents | 20000 | Above: switch to population/field model |
| Field grid | 32²–512² | cells | 128² | Memory: 512²×8 species×4 B ≈ 8 MB |
| Snapshot interval | 1–3600 | sim-s | 60 | Ring buffer 100 snapshots for time scrub |
| RNG | — | PCG32 | seeded | Seed shown in UI; shareable scenarios |
| Float precision | f32 state / f64 accumulators | — | mixed | Conservation checks in f64 |
| Event queue cap | 10^4–10^6 | events | 10^5 | Overflow merges same-kind events, logs warning |
| Target frame budget | 8–33 | ms | 16 | Sim share ≤50% before LOD reduction |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| RK4 step | `k1..k4 weighted 1,2,2,1 /6` | Default integrator for smooth ODEs |
| Stability (explicit) | `dt < 2/λmax` | λ = fastest decay rate in system |
| Diffusion update | `C += D·dt/dx²·(Σneighbors − 4C)` | 2D; 3D factor 6 |
| Flux limiter | `flux = min(requested, available/dt)` | Prevents negative pools |
| Multi-rate coupling | `fast subsystem substeps n× per slow step` | Heart 1 Hz vs gene expression hours |
| Conservation check | `Σpools + Σexcreted − Σintake = const` | Asserted every snapshot |
| Stochastic reaction (low copy) | `Gillespie SSA when count <100` | Gene expression bursts, see 13 |
| Agent update order | `shuffled by rngStream, fixed per step` | Avoids order bias, keeps determinism |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| User action | ActionLog→Event queue | Applied at next substep boundary | Never mid-step; replay-safe |
| Fast subsystem | Slow subsystem | Averaged flux over slow step | e.g. heartbeat → mean perfusion |
| Field | Agent | Sample concentration at position | Chemotaxis, O2 uptake |
| Agent | Field | Deposit/consume per rate | Waste, secretion, grazing |
| Solver | Snapshot | Checksum + state copy | Undo, scrub, crash recovery |
| Event | Subsystem | Division/death/dose handlers | Handlers may schedule follow-up events |
| LODManager | Agent/Population | Promote/demote by zoom + cap | Mass/energy folded, never dropped |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| Any | Any (zoom) | Camera only; sim unchanged | Zoom never resets state; LOD changes representation |
| Population | Individual | Promote sampled agents to full model | Aggregate stats preserved as boundary |
| Individual | Population | Demote when zoomed out / cap hit | Mass/energy folded back into aggregate |
| Tissue aggregate | Focal cell | Instantiate cell from tissue distributions | Return path writes back deltas only |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Pause / step / scrub | Transport controls | Freeze, single substep, snapshot scrub | Scrub backward = restore snapshot, branch log |
| Set seed | Numeric / randomize | New RNG streams | Warns: resets stochastic history |
| Save / load scenario | File export JSON | Full state + action log + seed | Versioned schema, migration or clear error |
| Speed control | 0.001×–10000× | Substeps per frame adapt | Sim-lag indicator when cap hit |
| Inspect variable | Click any readout | History graph + equation + parameters | Shows range/source, not just value |
| Replay scenario | Action log playback | Deterministic re-run for sharing/tests | Version mismatch warning |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- Determinism is per build/version; float differences across versions may diverge chaotic systems.
- Well-mixed compartments hide intracellular gradients except where fields are explicitly used.
- Stochastic mode is seeded pseudo-randomness, labeled as such; not true quantum randomness.
- Performance caps (agent/grid) are shown in UI when they change model fidelity.
- Time scrub is snapshot restore, not time travel; branched futures replace, not coexist.
- Chaotic systems (food webs) diverge from tiny differences; ensemble bands offered instead of single line.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| SIM-01 | Same seed+actions, 2 runs, 10^6 steps | Identical checksum | exact |
| SIM-02 | Conservation audit every snapshot | Mass/energy drift | <0.1% / sim-day |
| SIM-03 | dt doubling | Outcome change within tolerance | <1% key vars |
| SIM-04 | 10^5 agents requested | Degrades to population model, UI badge shown | no crash |
| SIM-05 | Save mid-event, load | Event fires once, not zero/twice | exact |
| SIM-06 | Extreme parameters fuzz 10^4 cases | No NaN/negative pool escapes solver | 0 |
| SIM-07 | Frame rate 10 vs 144 fps | Same sim outcome at same sim-time | exact |
| SIM-08 | Scrub back then branch | Old future discarded, log consistent | exact |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- Spiral of death: if substep cap hit repeatedly, timeScale auto-reduces and UI says so.
- Clock overflow: simTime f64 seconds; >10^9 years uses year counter, no precision loss in rates.
- Corrupt save: checksum mismatch → refuse load, offer last good snapshot, never partial-load.
- Event storm (mass death): merge same-kind events, keep counts exact, log the merge.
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

### SimClock

- Scale: —. State: simTime, timeScale, paused, stepCount.
- Single source of time; wall clock only for UI.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Solver

- Scale: —. State: substep dt, method, errorEstimate.
- RK4 for ODEs, explicit Euler only where stable.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Compartment

- Scale: any. State: volume, pools{}, fluxes[].
- Well-mixed; spatial gradients via compartment chains.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Flux

- Scale: edge. State: rate, source, sink, limiter.
- All transfers are fluxes; no teleporting mass.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Event

- Scale: —. State: time, kind, payload, priority.
- Scheduled: division, death, dose, season change.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Agent

- Scale: varies. State: id, type, state, rngStream.
- Per-agent RNG stream for reproducibility.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Snapshot

- Scale: —. State: version, state, checksum.
- Save/load + zoom transitions + undo.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### ActionLog

- Scale: —. State: timestamped user actions.
- Replay = determinism test harness.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### SpatialGrid

- Scale: habitat/tissue. State: cellSize, occupancy, fields.
- Diffusion + neighbor queries; see 15/16.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Field

- Scale: grid. State: concentration[] per species.
- O2, nutrient, toxin, pheromone fields.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### LODManager

- Scale: —. State: representation level per entity.
- Aggregate ↔ focal promotion/demotion.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Diagnostics

- Scale: —. State: conservation error, NaN count, lag.
- Visible in dev overlay, summarized for users.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Base substep** (s): range 0.001–1, reference adaptive. Chosen by fastest active process. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Max substeps/frame** (count): range 1–1000, reference 200. Beyond: sim slows, never spirals (spiral-of-death guard). Out-of-range input clamps with explanation; alarms use hysteresis.
- **RK4 error tolerance** (relative): range 10^-6–10^-3, reference 10^-4. Step halving on exceedance. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Diffusion stability** (s): range dt ≤ dx²/(2D), reference enforced. Explicit scheme; implicit if violated by user grid. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Agent cap (individual)** (agents): range 10^3–10^5, reference 20000. Above: switch to population/field model. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Field grid** (cells): range 32²–512², reference 128². Memory: 512²×8 species×4 B ≈ 8 MB. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Snapshot interval** (sim-s): range 1–3600, reference 60. Ring buffer 100 snapshots for time scrub. Out-of-range input clamps with explanation; alarms use hysteresis.
- **RNG** (PCG32): range —, reference seeded. Seed shown in UI; shareable scenarios. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Float precision** (—): range f32 state / f64 accumulators, reference mixed. Conservation checks in f64. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Event queue cap** (events): range 10^4–10^6, reference 10^5. Overflow merges same-kind events, logs warning. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Target frame budget** (ms): range 8–33, reference 16. Sim share ≤50% before LOD reduction. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **User action → ActionLog→Event queue**: via applied at next substep boundary; effect: never mid-step; replay-safe. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Fast subsystem → Slow subsystem**: via averaged flux over slow step; effect: e.g. heartbeat → mean perfusion. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Field → Agent**: via sample concentration at position; effect: chemotaxis, o2 uptake. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Agent → Field**: via deposit/consume per rate; effect: waste, secretion, grazing. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Solver → Snapshot**: via checksum + state copy; effect: undo, scrub, crash recovery. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Event → Subsystem**: via division/death/dose handlers; effect: handlers may schedule follow-up events. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **LODManager → Agent/Population**: via promote/demote by zoom + cap; effect: mass/energy folded, never dropped. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Pause / step / scrub

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Transport controls. Expected: Freeze, single substep, snapshot scrub.
- Guard check: Scrub backward = restore snapshot, branch log — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Set seed

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Numeric / randomize. Expected: New RNG streams.
- Guard check: Warns: resets stochastic history — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Save / load scenario

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: File export JSON. Expected: Full state + action log + seed.
- Guard check: Versioned schema, migration or clear error — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Speed control

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: 0.001×–10000×. Expected: Substeps per frame adapt.
- Guard check: Sim-lag indicator when cap hit — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Inspect variable

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Click any readout. Expected: History graph + equation + parameters.
- Guard check: Shows range/source, not just value — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Replay scenario

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Action log playback. Expected: Deterministic re-run for sharing/tests.
- Guard check: Version mismatch warning — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Base substep | §3 parameter / derived | per substep, display ≤10 Hz | Reference adaptive s; range 0.001–1 shown as band |
| Max substeps/frame | §3 parameter / derived | per substep, display ≤10 Hz | Reference 200 count; range 1–1000 shown as band |
| RK4 error tolerance | §3 parameter / derived | per substep, display ≤10 Hz | Reference 10^-4 relative; range 10^-6–10^-3 shown as band |
| Diffusion stability | §3 parameter / derived | per substep, display ≤10 Hz | Reference enforced s; range dt ≤ dx²/(2D) shown as band |
| Agent cap (individual) | §3 parameter / derived | per substep, display ≤10 Hz | Reference 20000 agents; range 10^3–10^5 shown as band |
| Field grid | §3 parameter / derived | per substep, display ≤10 Hz | Reference 128² cells; range 32²–512² shown as band |
| Snapshot interval | §3 parameter / derived | per substep, display ≤10 Hz | Reference 60 sim-s; range 1–3600 shown as band |
| RNG | §3 parameter / derived | per substep, display ≤10 Hz | Reference seeded PCG32; range — shown as band |
| Float precision | §3 parameter / derived | per substep, display ≤10 Hz | Reference mixed —; range f32 state / f64 accumulators shown as band |
| Event queue cap | §3 parameter / derived | per substep, display ≤10 Hz | Reference 10^5 events; range 10^4–10^6 shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **SIM-01**: arrange reference state, apply setup (Same seed+actions, 2 runs, 10^6 steps), assert Identical checksum within exact. Run at two substep sizes; both must pass (09 SIM-03).
- **SIM-02**: arrange reference state, apply setup (Conservation audit every snapshot), assert Mass/energy drift within <0.1% / sim-day. Run at two substep sizes; both must pass (09 SIM-03).
- **SIM-03**: arrange reference state, apply setup (dt doubling), assert Outcome change within tolerance within <1% key vars. Run at two substep sizes; both must pass (09 SIM-03).
- **SIM-04**: arrange reference state, apply setup (10^5 agents requested), assert Degrades to population model, UI badge shown within no crash. Run at two substep sizes; both must pass (09 SIM-03).
- **SIM-05**: arrange reference state, apply setup (Save mid-event, load), assert Event fires once, not zero/twice within exact. Run at two substep sizes; both must pass (09 SIM-03).
- **SIM-06**: arrange reference state, apply setup (Extreme parameters fuzz 10^4 cases), assert No NaN/negative pool escapes solver within 0. Run at two substep sizes; both must pass (09 SIM-03).
- **SIM-07**: arrange reference state, apply setup (Frame rate 10 vs 144 fps), assert Same sim outcome at same sim-time within exact. Run at two substep sizes; both must pass (09 SIM-03).
- **SIM-08**: arrange reference state, apply setup (Scrub back then branch), assert Old future discarded, log consistent within exact. Run at two substep sizes; both must pass (09 SIM-03).
