# 10 — Human Body

One reference adult (adjustable age/sex/mass/height) as coupled systems. Vitals are emergent: heart rate, breathing, temperature, and blood pressure come from controllers acting on state, not animation loops.

## 1. Purpose and scope

This document is the implementable specification for human body. It defines state, numbers, equations, interactions, zoom behaviour, user controls, honesty limits, and tests. Anything not defined here is out of scope for the first release and must not be improvised in UI copy or animation.

- State lives in the simulation core (09); this layer owns only its variables and rules.
- Every visible readout maps to a named state variable in §2 or a derived value in §4.
- Every user control maps to an action in §7 with a guard; no decorative controls.
- Numbers are reference ranges for education, shown in the inspector with units.

## 2. Model: entities and state

| Entity | Scale | State variables | Notes |
|---|---|---|---|
| Body | 1.7 m | mass, height, age, sex, bodyFat% | Reference 70 kg; sliders rescale organs/flows |
| Heart | 12 cm | rate, strokeVolume, contractility | Output = rate×SV; see 11 |
| Lungs | 25 cm | tidalVolume, rate, compliance | Minute ventilation emergent |
| Blood | 5 L | volume, hematocrit, O2, glucose, pH | Compartments: arterial/venous/capillary |
| Core | — | coreTemp, skinTemp, sweatRate | Two-compartment thermal model |
| Energy stores | — | glycogen ~500 g, fat kg, protein kg | Starvation order: glycogen→fat→protein |
| Water | ~42 L | ICF/ECF/plasma volumes, osmolality | ADH/thirst controllers |
| Nervous control | — | sympathetic, parasympathetic tone | Baroreflex, chemoreflex, thermoregulation |
| Circadian clock | — | phase, sleepDebt, alertness | Light entrainment ~1 h/day shift |
| Gut contents | — | meal mass, absorption queue | Gastric emptying t½ ~2 h mixed meal |

### 2.1 State ownership rules

- Single writer: only this layer's update function mutates its state; other layers send fluxes/signals.
- Derived values (function %, health, scores) are computed on read, never stored as truth.
- Identifiers are stable across save/load and zoom; sampled/focal instances keep parent references.
- Units are SI internally; display conversion (mmHg, kcal, °F) happens only in the view.
- Missing/unknown parameters use the documented default and are flagged in the inspector.

## 3. Numbers and ranges

| Parameter | Range | Unit | Default / reference | Notes |
|---|---|---|---|---|
| Mass | 40–150 | kg | 70 | Organ masses scale allometrically |
| Height | 140–210 | cm | 175 | BMI derived, shown with caveats |
| Age | 0–100 | yr | 30 | Organ capacity curves; child ≠ small adult |
| Resting HR | 40–100 | bpm | 70 | Athlete preset 50, fever +10 bpm/°C |
| Blood pressure | 70/40–200/130 | mmHg | 120/80 | MAP≈93; baroreflex defends MAP |
| Respiratory rate | 8–40 | /min | 14 | CO2-driven; exercise to 40+ |
| Tidal volume | 0.2–3 | L | 0.5 | Vital capacity ~4.8 L |
| Core temp | 35–42 | °C | 37.0 | Circadian ±0.5 °C |
| BMR | 1000–2500 | kcal/day | 1700 | Mifflin–St Jeor from mass/height/age/sex |
| Blood volume | 3–7 | L | 5.0 | ~70 mL/kg |
| Hematocrit | 30–55 | % | 45 | Altitude/EPO adaptation over weeks |
| VO2 max | 20–80 | mL/kg/min | 40 | Fitness preset; caps exercise |
| Sweat rate | 0–2 | L/h | 0.1 | Heat/exercise; electrolyte loss tracked |
| Sleep need | 6–10 | h/day | 8 | Sleep debt affects cognition/hormones |
| Blood glucose | 2–30 | mmol/L | 5.0 | Fasting 3.9–5.5 |

### 3.1 How ranges are used

- Sliders span the documented range; typing beyond it clamps and explains why.
- Presets are named parameter bundles; selecting one shows every value it sets.
- Inspector shows current value, reference range, and whether the value is measured, derived, or assumed.
- Alarms trigger at documented thresholds, with hysteresis so they do not flicker.

## 4. Equations and update rules

| Rule | Form | Meaning / notes |
|---|---|---|
| Cardiac output | `CO = HR × SV` | Rest ~5 L/min, exercise 20–25 |
| MAP | `MAP ≈ CO × TPR` | Total peripheral resistance from vessel tone |
| Alveolar ventilation | `VA = (VT−VD)×RR` | VD dead space ~150 mL |
| Heat balance | `storage = production − (rad+conv+evap)` | Evap capped by humidity |
| BMI | `mass/height²` | Screening stat only, labeled |
| Water balance | `dW/dt = intake − urine − sweat − breath` | Osmolality 285 mOsm/kg defended |
| Energy balance | `dE/dt = intake − BMR − activity − TEF` | TEF thermic effect of food ~10% |

### 4.1 Numerical notes

- Integrate with the core solver (09): RK4 for smooth ODEs, substep chosen by fastest active rate.
- Flux limiters prevent negative pools; clamping is logged, never silent.
- Stochastic terms (where present) use seeded per-agent RNG streams for replay determinism.
- Feedback loops include physiological/ecological delays; instant feedback is a bug.

## 5. Interactions with other layers

| From | To | Mechanism | Effect |
|---|---|---|---|
| Exercise | Muscle O2 demand | CO↑, ventilation↑, lactate if >threshold | Cardiovascular drift in heat |
| Fever | Set-point↑ (pyrogen) | Shivering/vasoconstriction until new set-point | Antipyretic lowers set-point |
| Blood loss | Volume↓ | HR↑, vasoconstriction, thirst | Shock >30% loss |
| Dehydration | Osmolality↑ | ADH↑, thirst, urine↓ | Performance falls >2% mass loss |
| Meal | Glucose↑ | Insulin↑, glycogen synthesis | See 11 endocrine |
| Altitude | Inspired O2↓ | Ventilation↑ acutely, EPO/Hct over weeks | AMS preset >2500 m rapid ascent |
| Sleep | Circadian + debt | HR/BP dip, GH pulse, cognition restore | REM/NREM cycles ~90 min |

- Cross-layer effects travel as fluxes or signals (08), never as direct state writes.
- If a coupling is omitted for performance, the omission is listed in §8 and badged in UI.

## 6. Zoom transitions

| From | To | Trigger | State preserved / notes |
|---|---|---|---|
| Body | System | Click layer (skin/muscle/skeleton/organ) | Vitals persist; layer opacity only |
| Body | Organ | Click organ | See 11 organ state |
| Body | Cell type | Blood/tissue sample action | Sampled cells, labeled sample |
| Body | Microbiome | Gut/skin view | See 15 |

### 6.1 Zoom rules

- Zoom changes representation and level of detail only; simulation state is untouched.
- Entering a focal view instantiates detail from aggregate distributions; leaving folds deltas back.
- Breadcrumb always shows current scale with a real size reference (scale bar in m/µm/nm).
- Transition animation ≤600 ms and skippable; state is correct even if animation is interrupted.

## 7. State changes the user can make

| Action | Control | Effect | Guard / limit |
|---|---|---|---|
| Exercise | Intensity %VO2max + duration | HR/ventilation/temp/lactate response | Exhaustion caps; injury risk at extremes |
| Eat/drink | Meal/water presets | Glucose, hydration, satiety signals | Gastric capacity ~1 L |
| Environment | Temp/humidity/altitude | Thermal + respiratory stress | Heat stroke path >40.5 °C core |
| Sleep/wake | Schedule control | Circadian phase, debt | Jet-lag shift rate ~1 h/day |
| Age | Age slider / years pass | Capacity curves, organ aging | Irreversible without sandbox reset |
| Injury/illness presets | Fracture, infection, bleeding | Systemic responses | See 15 for infection |
| Fitness training | Weeks program | VO2max↑, resting HR↓, Hct/muscle adaptation | Detraining decay |

### 7.1 Action rules

- Every action is timestamped into the action log (09) and is undoable via snapshot restore.
- Dangerous/irreversible actions (kill, delete, germline edit) require explicit confirmation.
- Sandbox-only actions are visually badged 'sandbox — not physical' wherever they appear.
- Actions apply at substep boundaries; mid-step application is forbidden (replay safety).

## 8. Honesty limits

- Reference-adult model: individual variation shown as ranges; not a medical twin of the user.
- Mental states are proxies (alertness, mood score from sleep/hormones), not psychology.
- Aging curves are population averages; no lifespan prediction for an individual.
- Pain is signal intensity + location, not suffering.
- Pregnancy, disability, and many conditions are presets/omissions listed in-app, not hidden.
- Sex presets are parameter bundles (mass distribution, hormones, Hct); intersex variation noted, not modeled in detail.
- Where science is unsettled, UI copy says so and shows a range instead of a point value.
- No medical, veterinary, or ecological-management advice is generated from simulation output.

## 9. Tests and tolerances

| ID | Setup | Assertion | Tolerance |
|---|---|---|---|
| BODY-01 | Rest 24 h | HR 60–80, MAP 85–100, temp 36.5–37.5 | in band |
| BODY-02 | Exercise 70% VO2max 30 min | CO 15–20 L/min, lactate <4 mmol/L | ±15% |
| BODY-03 | No water 48 h | Osmolality↑, urine minimal, thirst max, no crash | monotonic |
| BODY-04 | Blood loss 1 L | HR↑ ≥15 bpm, MAP defended within 15% | ±10% |
| BODY-05 | Ambient 5 °C, light clothing | Shivering, skin temp↓, core defended ≥2 h | ±0.5 °C |
| BODY-06 | Fever set-point 39 °C | Shivering until core ≈39, then sweating on defervescence | ±0.3 °C |

### 9.1 Test rules

- Tests run headless against the simulation core; rendering is not required to pass.
- Tolerances are part of the spec: widening one requires updating this document in the same change.
- A failing tolerance is a release blocker for this layer, not a warning.
- Determinism test: same seed + action log ⇒ identical checksum (09 SIM-01).

## 10. Edge cases and failure behaviour

- Core >42 °C or <28 °C: lethal path, explicit death state, no recovery without sandbox.
- Zero intake long-term: starvation stages in order, death at ~40% mass loss (labeled estimate).
- Child preset: higher surface/mass, HR, metabolic rate — not a scaled adult.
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

### Body

- Scale: 1.7 m. State: mass, height, age, sex, bodyFat%.
- Reference 70 kg; sliders rescale organs/flows.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Heart

- Scale: 12 cm. State: rate, strokeVolume, contractility.
- Output = rate×SV; see 11.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Lungs

- Scale: 25 cm. State: tidalVolume, rate, compliance.
- Minute ventilation emergent.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Blood

- Scale: 5 L. State: volume, hematocrit, O2, glucose, pH.
- Compartments: arterial/venous/capillary.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Core

- Scale: —. State: coreTemp, skinTemp, sweatRate.
- Two-compartment thermal model.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Energy stores

- Scale: —. State: glycogen ~500 g, fat kg, protein kg.
- Starvation order: glycogen→fat→protein.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Water

- Scale: ~42 L. State: ICF/ECF/plasma volumes, osmolality.
- ADH/thirst controllers.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Nervous control

- Scale: —. State: sympathetic, parasympathetic tone.
- Baroreflex, chemoreflex, thermoregulation.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Circadian clock

- Scale: —. State: phase, sleepDebt, alertness.
- Light entrainment ~1 h/day shift.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

### Gut contents

- Scale: —. State: meal mass, absorption queue.
- Gastric emptying t½ ~2 h mixed meal.
- Update rate follows the fastest coupled process; see §4 numerical notes.
- Inspector exposes every state variable with unit, range, and source flag.
- Save/load round-trips this entity exactly; checksum covers it (09).

## 13. Parameter detail notes

- **Mass** (kg): range 40–150, reference 70. Organ masses scale allometrically. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Height** (cm): range 140–210, reference 175. BMI derived, shown with caveats. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Age** (yr): range 0–100, reference 30. Organ capacity curves; child ≠ small adult. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Resting HR** (bpm): range 40–100, reference 70. Athlete preset 50, fever +10 bpm/°C. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Blood pressure** (mmHg): range 70/40–200/130, reference 120/80. MAP≈93; baroreflex defends MAP. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Respiratory rate** (/min): range 8–40, reference 14. CO2-driven; exercise to 40+. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Tidal volume** (L): range 0.2–3, reference 0.5. Vital capacity ~4.8 L. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Core temp** (°C): range 35–42, reference 37.0. Circadian ±0.5 °C. Out-of-range input clamps with explanation; alarms use hysteresis.
- **BMR** (kcal/day): range 1000–2500, reference 1700. Mifflin–St Jeor from mass/height/age/sex. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Blood volume** (L): range 3–7, reference 5.0. ~70 mL/kg. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Hematocrit** (%): range 30–55, reference 45. Altitude/EPO adaptation over weeks. Out-of-range input clamps with explanation; alarms use hysteresis.
- **VO2 max** (mL/kg/min): range 20–80, reference 40. Fitness preset; caps exercise. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Sweat rate** (L/h): range 0–2, reference 0.1. Heat/exercise; electrolyte loss tracked. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Sleep need** (h/day): range 6–10, reference 8. Sleep debt affects cognition/hormones. Out-of-range input clamps with explanation; alarms use hysteresis.
- **Blood glucose** (mmol/L): range 2–30, reference 5.0. Fasting 3.9–5.5. Out-of-range input clamps with explanation; alarms use hysteresis.

## 14. Interaction detail notes

- **Exercise → Muscle O2 demand**: via co↑, ventilation↑, lactate if >threshold; effect: cardiovascular drift in heat. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Fever → Set-point↑ (pyrogen)**: via shivering/vasoconstriction until new set-point; effect: antipyretic lowers set-point. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Blood loss → Volume↓**: via hr↑, vasoconstriction, thirst; effect: shock >30% loss. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Dehydration → Osmolality↑**: via adh↑, thirst, urine↓; effect: performance falls >2% mass loss. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Meal → Glucose↑**: via insulin↑, glycogen synthesis; effect: see 11 endocrine. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Altitude → Inspired O2↓**: via ventilation↑ acutely, epo/hct over weeks; effect: ams preset >2500 m rapid ascent. Coupling delay and saturation must be implemented, not instantaneous/unbounded.
- **Sleep → Circadian + debt**: via hr/bp dip, gh pulse, cognition restore; effect: rem/nrem cycles ~90 min. Coupling delay and saturation must be implemented, not instantaneous/unbounded.

## 15. Worked scenarios (must reproduce)

### Scenario: Exercise

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Intensity %VO2max + duration. Expected: HR/ventilation/temp/lactate response.
- Guard check: Exhaustion caps; injury risk at extremes — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Eat/drink

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Meal/water presets. Expected: Glucose, hydration, satiety signals.
- Guard check: Gastric capacity ~1 L — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Environment

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Temp/humidity/altitude. Expected: Thermal + respiratory stress.
- Guard check: Heat stroke path >40.5 °C core — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Sleep/wake

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Schedule control. Expected: Circadian phase, debt.
- Guard check: Jet-lag shift rate ~1 h/day — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Age

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Age slider / years pass. Expected: Capacity curves, organ aging.
- Guard check: Irreversible without sandbox reset — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Injury/illness presets

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Fracture, infection, bleeding. Expected: Systemic responses.
- Guard check: See 15 for infection — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

### Scenario: Fitness training

- Setup: reference state (§3 defaults), seed fixed, time scale 1× unless stated.
- User does: Weeks program. Expected: VO2max↑, resting HR↓, Hct/muscle adaptation.
- Guard check: Detraining decay — violating input is clamped/refused with explanation, never silently accepted.
- Record: action log entry, before/after snapshot checksum, graph of the two most affected variables.
- Pass criterion: direction correct, magnitude inside §9 tolerance where a test covers it, no NaN/negative pool.

## 16. Readouts and graphs

| Readout | Source | Update | Alarm / annotation |
|---|---|---|---|
| Mass | §3 parameter / derived | per substep, display ≤10 Hz | Reference 70 kg; range 40–150 shown as band |
| Height | §3 parameter / derived | per substep, display ≤10 Hz | Reference 175 cm; range 140–210 shown as band |
| Age | §3 parameter / derived | per substep, display ≤10 Hz | Reference 30 yr; range 0–100 shown as band |
| Resting HR | §3 parameter / derived | per substep, display ≤10 Hz | Reference 70 bpm; range 40–100 shown as band |
| Blood pressure | §3 parameter / derived | per substep, display ≤10 Hz | Reference 120/80 mmHg; range 70/40–200/130 shown as band |
| Respiratory rate | §3 parameter / derived | per substep, display ≤10 Hz | Reference 14 /min; range 8–40 shown as band |
| Tidal volume | §3 parameter / derived | per substep, display ≤10 Hz | Reference 0.5 L; range 0.2–3 shown as band |
| Core temp | §3 parameter / derived | per substep, display ≤10 Hz | Reference 37.0 °C; range 35–42 shown as band |
| BMR | §3 parameter / derived | per substep, display ≤10 Hz | Reference 1700 kcal/day; range 1000–2500 shown as band |
| Blood volume | §3 parameter / derived | per substep, display ≤10 Hz | Reference 5.0 L; range 3–7 shown as band |

- Graphs keep sim-time axis; time-scale changes are marked as vertical ticks, not rescaled away.
- Exported graph data (CSV) includes units, seed, and parameter set for reproducibility.

## 17. Test implementation notes

- **BODY-01**: arrange reference state, apply setup (Rest 24 h), assert HR 60–80, MAP 85–100, temp 36.5–37.5 within in band. Run at two substep sizes; both must pass (09 SIM-03).
- **BODY-02**: arrange reference state, apply setup (Exercise 70% VO2max 30 min), assert CO 15–20 L/min, lactate <4 mmol/L within ±15%. Run at two substep sizes; both must pass (09 SIM-03).
- **BODY-03**: arrange reference state, apply setup (No water 48 h), assert Osmolality↑, urine minimal, thirst max, no crash within monotonic. Run at two substep sizes; both must pass (09 SIM-03).
- **BODY-04**: arrange reference state, apply setup (Blood loss 1 L), assert HR↑ ≥15 bpm, MAP defended within 15% within ±10%. Run at two substep sizes; both must pass (09 SIM-03).
- **BODY-05**: arrange reference state, apply setup (Ambient 5 °C, light clothing), assert Shivering, skin temp↓, core defended ≥2 h within ±0.5 °C. Run at two substep sizes; both must pass (09 SIM-03).
- **BODY-06**: arrange reference state, apply setup (Fever set-point 39 °C), assert Shivering until core ≈39, then sweating on defervescence within ±0.3 °C. Run at two substep sizes; both must pass (09 SIM-03).
