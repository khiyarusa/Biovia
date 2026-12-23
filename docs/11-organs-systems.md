# 11 — Organs & Systems

Eleven systems, each organ a compartment with perfusion, oxygen, damage, and function%. Function is computed from those inputs — the UI cannot set 'kidney = 50%' directly; it sets an insult and watches function fall.

## 1. Purpose and scope

This document is the implementable specification for organs & systems. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| Cardiovascular | heart+vessels | CO, MAP, TPR, blood volume | Baroreflex loop, delay ~seconds |
| Respiratory | lungs+airways | VA, PaO2, PaCO2, compliance | Chemoreflex on CO2/pH primarily |
| Nervous | brain+cord+nerves | alertness, reflex gain, signal speed | 120 m/s myelinated, 1 m/s unmyelinated |
| Endocrine | glands | hormone levels, receptor sensitivity | Feedback axes: HPA, HPT, insulin/glucagon |
| Digestive | GI tract | absorption rates, gut contents, microbiome link | Transit 24–72 h |
| Urinary | kidneys+bladder | GFR, urine output, electrolytes | GFR ~125 mL/min reference |
| Immune | marrow+lymph+nodes | WBC, antibodies, inflammation | See 15 |
| Musculoskeletal | muscle+bone | force, fatigue, bone density | Muscle ~40% mass reference |
| Integumentary | skin | barrier, sweat, temp sensing | ~2 m², largest organ |
| Reproductive | gonads | hormones, gamete production | Cycle model where applicable, opt-in detail |
| Lymphatic | vessels+nodes | fluid return, immune trafficking | ~3 L/day returned |
| Liver (organ) | 1.5 kg | detox Vmax, bile, glucose output, clotting factors | Regenerates after partial loss |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Heart mass | 250–400 | g | 300 | Hypertrophy with chronic load |
| Stroke volume | 40–140 | mL | 70 | Frank–Starling: preload↑ ⇒ SV↑ |
| GFR | 0–150 | mL/min | 125 | Falls with MAP<80, damage |
| Liver mass | 1.2–1.8 | kg | 1.5 | Regenerates; detox capacity Vmax |
| Brain mass | 1.2–1.5 | kg | 1.4 | 20% resting O2 use at 2% mass |
| Lung capacity TLC | 4–7 | L | 6 | Residual volume ~1.2 L |
| Kidney function | 0–2 kidneys | — | 2 | One kidney ≈70–80% GFR after adaptation |
| Bone density | T-score -4 to +2 | SD | 0 | Fracture risk curve |
| Muscle force | per group | N | preset | Fatigue: metabolite + central components |
| Insulin sensitivity | 0.2–2 | × ref | 1 | Exercise↑, obesity/inflammation↓ |
| Nerve conduction | 1–120 | m/s | preset | Demyelination preset slows |
| Hormone half-lives | min–days | — | per hormone | Insulin ~5 min, T4 ~7 days |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| Organ function | `f = fmax·perfusionFactor·O2Factor·(1−damage)` | Multiplicative; any zero ⇒ zero |
| O2 delivery | `DO2 = CO × CaO2` | CaO2 ≈ 1.34·Hb·SaO2 |
| GFR | `GFR = Kf·(net filtration pressure)` | Autoregulated MAP 80–180 |
| Hormone feedback | `secretion = drive/(1+(level/setpoint)^n)` | Negative feedback default |
| Fatigue | `dF/dt = load − recovery·perfusion` | Recovery minutes–hours |
| Ventilation control | `VA ∝ PaCO2 error + hypoxic drive` | CO2 most sensitive |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| Heart | Kidney | MAP→GFR; RAAS→volume→MAP | Long loop, hours–days |
| Lungs | Brain | PaCO2→ventilation drive | Most sensitive reflex |
| Liver | Muscle | Glucose/lactate Cori cycle | Exercise recovery |
| Gut | Immune | Microbiome→inflammation tone | See 15 |
| Bone | Kidney/Parathyroid | Ca²⁺/phosphate/PTH loop | Slow, days |
| Skin | Hypothalamus | Temp sensors→sweat/shiver | See 10 |
| Pancreas | Liver/Muscle/Fat | Insulin/glucagon glucose control | Diabetes presets type 1/2 |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| System | Organ | Click organ in system view | Other organs ghosted, still simulated |
| Organ | Tissue | Zoom to mm field | Functional units: nephron, alveolus, villus, lobule |
| Tissue unit | Cell | Click unit cell | Cell type correct for unit (podocyte, hepatocyte…) |
| Organ | Vessel/nerve | Trace mode | Follow supply path, blockage points |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Block vessel | Stenosis % slider | Downstream ischemia, collateral growth | 100% = infarct timer starts |
| Remove organ (sandbox) | Surgical preset | Compensation by paired/remaining organs | Lethal organs trigger death path |
| Stimulate nerve | Frequency/intensity | Muscle contraction / secretion | Fatigue + refractory period |
| Hormone dose | Named hormone + dose | Axis suppression/feedback | Chronic dose downregulates receptors |
| Train muscle | Program weeks | Hypertrophy, VO2max, insulin sensitivity | Detraining decay |
| Transplant (sandbox) | Donor organ preset | Function + rejection risk (15) | Immunosuppression tradeoff |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- Organ shapes are stylized anatomical models, not patient scans; proportions labeled approximate.
- Brain function is systems-level (alertness, reflexes); no cognition/thought simulation.
- Reproductive detail is educational and toggleable; fertility is probabilistic, not predictive.
- Transplant/rejection is simplified immunology, see 15 limits.
- Diabetes/cancer presets are mechanism models, not prognosis tools.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| ORG-01 | MAP forced 60 mmHg | GFR falls, RAAS activates, urine↓ | direction+band |
| ORG-02 | Coronary block 100% | Heart damage rises, CO falls within minutes | ±20% time |
| ORG-03 | One kidney removed | GFR recovers to ≥65% baseline in weeks | ±10% |
| ORG-04 | Insulin bolus | Glucose falls, counter-regulation (glucagon) follows | no crash at ref dose |
| ORG-05 | Thyroid hormone excess | BMR↑, HR↑, heat intolerance | direction |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- Brain O2 zero: consciousness lost ~10 s, damage from ~4 min (labeled population values).
- Liver failure: toxins/ammonia rise, clotting falls — multi-system cascade, not single stat.
- Sepsis preset: vasodilation + capillary leak → MAP collapse despite high CO early.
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

### Cardiovascular

- Scale: heart+vessels. State: CO, MAP, TPR, blood volume.
- Baroreflex loop, delay ~seconds.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Respiratory

- Scale: lungs+airways. State: VA, PaO2, PaCO2, compliance.
- Chemoreflex on CO2/pH primarily.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Nervous

- Scale: brain+cord+nerves. State: alertness, reflex gain, signal speed.
- 120 m/s myelinated, 1 m/s unmyelinated.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Endocrine

- Scale: glands. State: hormone levels, receptor sensitivity.
- Feedback axes: HPA, HPT, insulin/glucagon.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Digestive

- Scale: GI tract. State: absorption rates, gut contents, microbiome link.
- Transit 24–72 h.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Urinary

- Scale: kidneys+bladder. State: GFR, urine output, electrolytes.
- GFR ~125 mL/min reference.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Immune

- Scale: marrow+lymph+nodes. State: WBC, antibodies, inflammation.
- See 15.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Musculoskeletal

- Scale: muscle+bone. State: force, fatigue, bone density.
- Muscle ~40% mass reference.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Integumentary

- Scale: skin. State: barrier, sweat, temp sensing.
- ~2 m², largest organ.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Reproductive

- Scale: gonads. State: hormones, gamete production.
- Cycle model where applicable, opt-in detail.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Lymphatic

- Scale: vessels+nodes. State: fluid return, immune trafficking.
- ~3 L/day returned.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Liver (organ)

- Scale: 1.5 kg. State: detox Vmax, bile, glucose output, clotting factors.
- Regenerates after partial loss.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Heart mass** (g): range 250–400, reference 300. Hypertrophy with chronic load. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Stroke volume** (mL): range 40–140, reference 70. Frank–Starling: preload↑ ⇒ SV↑. Out-of-range input clamps with explanation; alarms use hysteresis.
- **GFR** (mL/min): range 0–150, reference 125. Falls with MAP<80, damage. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Liver mass** (kg): range 1.2–1.8, reference 1.5. Regenerates; detox capacity Vmax. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Brain mass** (kg): range 1.2–1.5, reference 1.4. 20% resting O2 use at 2% mass. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Lung capacity TLC** (L): range 4–7, reference 6. Residual volume ~1.2 L. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Kidney function** (—): range 0–2 kidneys, reference 2. One kidney ≈70–80% GFR after adaptation. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Bone density** (SD): range T-score -4 to +2, reference 0. Fracture risk curve. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Muscle force** (N): range per group, reference preset. Fatigue: metabolite + central components. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Insulin sensitivity** (× ref): range 0.2–2, reference 1. Exercise↑, obesity/inflammation↓. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Nerve conduction** (m/s): range 1–120, reference preset. Demyelination preset slows. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Hormone half-lives** (—): range min–days, reference per hormone. Insulin ~5 min, T4 ~7 days. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **Heart → Kidney**: via map→gfr; raas→volume→map; effect: long loop, hours–days. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Lungs → Brain**: via paco2→ventilation drive; effect: most sensitive reflex. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Liver → Muscle**: via glucose/lactate cori cycle; effect: exercise recovery. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Gut → Immune**: via microbiome→inflammation tone; effect: see 15. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Bone → Kidney/Parathyroid**: via ca²⁺/phosphate/pth loop; effect: slow, days. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Skin → Hypothalamus**: via temp sensors→sweat/shiver; effect: see 10. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Pancreas → Liver/Muscle/Fat**: via insulin/glucagon glucose control; effect: diabetes presets type 1/2. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Block vessel

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Stenosis % slider. Expected: Downstream ischemia, collateral growth.
- Guard check: 100% = infarct timer starts — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Remove organ (sandbox)

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Surgical preset. Expected: Compensation by paired/remaining organs.
- Guard check: Lethal organs trigger death path — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Stimulate nerve

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Frequency/intensity. Expected: Muscle contraction / secretion.
- Guard check: Fatigue + refractory period — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Hormone dose

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Named hormone + dose. Expected: Axis suppression/feedback.
- Guard check: Chronic dose downregulates receptors — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Train muscle

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Program weeks. Expected: Hypertrophy, VO2max, insulin sensitivity.
- Guard check: Detraining decay — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Transplant (sandbox)

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Donor organ preset. Expected: Function + rejection risk (15).
- Guard check: Immunosuppression tradeoff — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Heart mass | §3 parameter / derived | per substep, display ≤10 Hz | Reference 300 g; range 250–400 shown as band |
| Stroke volume | §3 parameter / derived | per substep, display ≤10 Hz | Reference 70 mL; range 40–140 shown as band |
| GFR | §3 parameter / derived | per substep, display ≤10 Hz | Reference 125 mL/min; range 0–150 shown as band |
| Liver mass | §3 parameter / derived | per substep, display ≤10 Hz | Reference 1.5 kg; range 1.2–1.8 shown as band |
| Brain mass | §3 parameter / derived | per substep, display ≤10 Hz | Reference 1.4 kg; range 1.2–1.5 shown as band |
| Lung capacity TLC | §3 parameter / derived | per substep, display ≤10 Hz | Reference 6 L; range 4–7 shown as band |
| Kidney function | §3 parameter / derived | per substep, display ≤10 Hz | Reference 2 —; range 0–2 kidneys shown as band |
| Bone density | §3 parameter / derived | per substep, display ≤10 Hz | Reference 0 SD; range T-score -4 to +2 shown as band |
| Muscle force | §3 parameter / derived | per substep, display ≤10 Hz | Reference preset N; range per group shown as band |
| Insulin sensitivity | §3 parameter / derived | per substep, display ≤10 Hz | Reference 1 × ref; range 0.2–2 shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **ORG-01**: arrange reference state, apply setup (MAP forced 60 mmHg), assert GFR falls, RAAS activates, urine↓ within direction+band. Run at two substep sizes; both must pass (09 SIM-03).
- **ORG-02**: arrange reference state, apply setup (Coronary block 100%), assert Heart damage rises, CO falls within minutes within ±20% time. Run at two substep sizes; both must pass (09 SIM-03).
- **ORG-03**: arrange reference state, apply setup (One kidney removed), assert GFR recovers to ≥65% baseline in weeks within ±10%. Run at two substep sizes; both must pass (09 SIM-03).
- **ORG-04**: arrange reference state, apply setup (Insulin bolus), assert Glucose falls, counter-regulation (glucagon) follows within no crash at ref dose. Run at two substep sizes; both must pass (09 SIM-03).
- **ORG-05**: arrange reference state, apply setup (Thyroid hormone excess), assert BMR↑, HR↑, heat intolerance within direction. Run at two substep sizes; both must pass (09 SIM-03).
