# 05 — Physiology Simulation

> Lumped, sourced, coupled systems models that teach homeostasis — textbook-typical, never diagnostic.

Depends on: docs 01-04 for visualisation. Owns: variables, models, coupling, validation.

## Contents

1. [Purpose and scope](#purpose-and-scope)
2. [Simulation architecture](#simulation-architecture)
3. [Models per system](#models-per-system)
4. [Homeostasis and feedback](#homeostasis-and-feedback)
5. [Coupling examples (must work end-to-end)](#coupling-examples-(must-work-end-to-end))
6. [Visualisation of flows and signals](#visualisation-of-flows-and-signals)
7. [Numerical methods and stability](#numerical-methods-and-stability)
8. [Validation against textbook values](#validation-against-textbook-values)
9. [Performance budgets (physiology)](#performance-budgets-(physiology))
10. [Safety and copy rules](#safety-and-copy-rules)
11. [Testing](#testing)
12. [Anti-patterns (review blockers)](#anti-patterns-(review-blockers))
13. [Acceptance checklist](#acceptance-checklist)

## Purpose and scope

Physiology turns the atlas from a statue into a living system: heart beating and
blood flowing, lungs exchanging gas, gut absorbing, kidneys filtering, hormones
signalling, nerves firing, homeostasis holding variables in range. This document
specifies simulation architecture, per-system models, coupling, user controls,
and validation. It is a teaching simulation with textbook-typical values — never
a patient model, never diagnostic (README invariant 3).

## Simulation architecture

```ts
export interface PhysioVariable {
  id: string;                    // 'heart.rate', 'blood.glucose', ...
  unit: string;
  typical: number;               // healthy adult resting typical
  range: [number, number];       // textbook-typical range, sourced
  source: string;                // citation key into data bibliography
  display: Record<Locale, string>;
}
export interface PhysioState {
  tS: number;                    // simulation time, seconds
  values: Map<string, number>;
  seed: number;                  // determinism (README invariant 8)
}
export interface PhysioModule {
  id: string;                    // 'circulation', 'respiration', ...
  inputs: string[];              // variable ids read
  outputs: string[];             // variable ids written (single-writer rule)
  step(state: PhysioState, dtS: number): void;
}
```

Fixed-timestep integration (dt = 1/120 s substeps, accumulated from frame time,
capped against spiral-of-death); simulation in a worker publishing snapshots;
rendering interpolates. Single-writer per variable — coupling by reading other
modules' variables, never writing them. Time controls: pause, 0.25x/1x/4x, and
'fast-forward to steady state' with elapsed sim-time displayed.

## Models per system

| System | Core model | Key variables | User controls |
| --- | --- | --- | --- |
| Circulation | Lumped Windkessel + heart phases | HR, stroke volume, BP, cardiac output | Exercise level, posture |
| Respiration | Lung volumes + alveolar exchange | Rate, tidal volume, SpO2 typical, CO2 | Exercise, breath-hold (safe cap) |
| Digestion | Compartment chain gut->blood | Glucose, amino acids, water uptake | Preset meals |
| Urinary | Filtration/reabsorption balance | Urine output, blood volume, electrolytes | Water intake preset |
| Endocrine | Feedback loops (insulin/glucose, adrenaline) | Glucose, insulin, adrenaline | Meal, stress preset, exercise |
| Nervous | Signal propagation + reflex arcs (schematic timing) | Conduction speed, reflex latency | Stimulus trigger |
| Thermoregulation | Heat balance + sweat/shiver | Core temp, sweat rate | Ambient temp, exercise |
| Immune (intro) | Pathogen/antibody population dynamics | Pathogen load, antibody level | Exposure preset, vaccination toggle |

Each model is the simplest that teaches the mechanism honestly: lumped,
compartmental, textbook-parameterised. Omissions (e.g. detailed valve dynamics)
are stated in one plain sentence in the module panel. Complexity is added only
when a mission needs it.

## Homeostasis and feedback

- Negative feedback is the hero: glucose/insulin, temperature, baroreflex, CO2/ventilation — each a loop diagram synced with live values, sensor/controller/effector labelled.
- Perturbation presets ('eat a meal', 'run 5 minutes', 'hot day', 'drink water') push variables out of range; graphs show value vs typical-range band over time as recovery happens.
- Positive feedback only where it truly occurs (clotting intro; childbirth in text), clearly distinguished.
- Educational failure modes, non-graphic: insulin absent (type 1 diabetes mechanism) as a labelled scenario with 'simplified model, not medical advice' and no treatment instructions.

## Coupling examples (must work end-to-end)

- Exercise: muscle demand -> HR/respiration up -> CO2 up -> ventilation response -> temperature up -> sweating -> blood volume down -> thirst/urine response. One slider, whole-body story.
- Meal: glucose up -> insulin up -> cellular uptake (doc 04 can show glucose entering a hepatocyte) -> glucose recovers; glucagon path when fasting.
- Breath-hold: CO2 up -> urge signal -> breakpoint; hard safety cap, no competitive framing, no hyperventilation instructions.
- Blood loss is NOT a user scenario; volume changes only via hydration/exercise. Documented here so it is not 'added for realism' later.

## Visualisation of flows and signals

- Blood: instanced RBCs along doc 03 centrelines, speed/density from circulation variables, oxygenation tint; tier-capped, representation ratio stated.
- Air: particle stream nose->trachea->bronchi->alveoli synced to breathing phase; O2/CO2 counters at tissue band.
- Nerve signals: light pulse along centrelines at schematic speed (labelled; real speeds numeric); reflex arc steppable.
- Graphs: any variable pinnable to a live graph with typical-range band; data-table alternative for screen readers.
- Heartbeat: heart mesh contracts in phases synced to a schematic ECG trace, labelled schematic; no abnormal-rhythm diagnosis content.

## Numerical methods and stability

- Explicit Euler at 120 Hz suffices for these lumped models; stiff loops (baroreflex) use semi-implicit update or smaller substeps, documented per module.
- Variables clamped to plausibility bounds with soft saturation; NaN/Inf halts simulation, restores last good snapshot, logs diagnostics — never renders garbage.
- Seeded RNG only for particle jitter, never variable dynamics; same preset + seed reproduces identical graphs.
- Fast-forward iterates to convergence or time cap and reports simulated elapsed time honestly.

## Validation against textbook values

Every resting value and standard-preset response is asserted in CI against its
sourced range: resting HR in the 60-100 bpm band with model resting ~70; BP
~120/80; fasting glucose ~70-99 mg/dL (display-unit conversion tested); core temp
~37 C; respiratory rate 12-20/min. A parameter change moving a resting value out
of its sourced range fails CI until source/range is updated with review. Honest
numbers are enforced mechanically, not by vibes.

## Performance budgets (physiology)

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
| This subsystem | Simulation worker CPU | <= 2 ms/frame-equivalent | <= 1 ms |

## Safety and copy rules

- Every scenario panel: 'Simplified teaching model with typical values. Not medical advice.' in fa and en.
- No symptom input, diagnosis, dosage, or treatment recommendation anywhere.
- Exercise/breath scenarios conservatively capped; no encouragement to imitate extremes.
- Illness mechanisms factual and respectful; people are never 'broken bodies'.

## Testing

### Unit tests
- Each module: resting steady state in sourced ranges; step-response sanity.
- Feedback loops converge after standard perturbations, no oscillation blow-up.
- Unit conversions (mg/dL <-> mmol/L) round-trip.

### Integration tests
- Exercise preset coupling chain moves all expected variables.
- Meal preset glucose/insulin peak and recover in asserted windows.
- Determinism: same seed+preset twice -> identical traces.

### Visual / golden tests
- Flow scenes at rest/exercise; graph range bands; ECG sync frames.

### Performance tests (CI, floor-machine profile)
- Worker step cost at 4x on floor profile; interpolation smoothness.
- Particle flow at tier caps holds doc 01 frame budget.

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

- Invented constants without source/range fields.
- Variable written by two modules; coupling by hidden shared state.
- Simulation on render thread, or timestep tied to frame rate.
- Diagnostic framing, symptom checkers, treatment content.
- Graphs without typical-range bands.
- Gore scenarios (blood loss, injury) added for drama.

## Acceptance checklist

- [ ] Exercise and meal presets tell a coherent whole-body story with live graphs.
- [ ] All resting values inside sourced ranges, CI-enforced.
- [ ] Deterministic traces; pause/speed/fast-forward honest about sim time.
- [ ] Safety copy fa/en; no diagnostic content anywhere.
- [ ] Floor-tier performance with flows at cap.

## Appendix: variable registry discipline

- Every variable registers: id, unit, typical, range, source, display names fa/en, graph colour + pattern.
- Registry is data; modules declare inputs/outputs against it; undeclared access fails in dev builds.
- Derived variables (cardiac output = HR x stroke volume) are computed in one place and marked derived.
- Preset definitions are data: initial perturbations + duration + expected recovery windows for CI assertions.
- Graph sampling: 10 Hz ring buffer, 10 minutes retained; export as CSV for classroom use, locally generated.
- Unit display preferences (mg/dL vs mmol/L, C vs F) are presentation-only and tested by round-trip.
- Module addition checklist: model note, omissions sentence, resting-value test, perturbation test, safety copy review.
- Simulation snapshot format is versioned; old saved scenarios migrate or fail with a plain explanation.

### Definition of done for this document's subsystem

- [ ] Verified in implementation and covered by a test or review record: Every variable registers.
- [ ] Verified in implementation and covered by a test or review record: Registry is data; modules declare inputs/outputs against it; undeclared access fails in dev builds.
- [ ] Verified in implementation and covered by a test or review record: Derived variables (cardiac output = HR x stroke volume) are computed in one place and marked derived.
- [ ] Verified in implementation and covered by a test or review record: Preset definitions are data.
- [ ] Verified in implementation and covered by a test or review record: Graph sampling.
- [ ] Verified in implementation and covered by a test or review record: Unit display preferences (mg/dL vs mmol/L, C vs F) are presentation-only and tested by round-trip.

## Detailed parameters and constants

Values below are normative defaults. Changing one requires updating its
test fixtures and, where a source is cited, the source record itself.

| Parameter | Value | Note |
| --- | --- | --- |
| Integration dt | 1/120 s fixed substeps | Accumulator capped, no spiral |
| Time scales | Pause, 0.25x, 1x, 4x, fast-forward | Elapsed sim time displayed |
| Resting HR | ~70 bpm model, range 60-100 | CI-asserted vs source |
| Blood pressure | ~120/80 mmHg typical | Display unit tested |
| Fasting glucose | ~70-99 mg/dL range | mmol/L conversion round-trips |
| Core temperature | ~37 C | Sweat/shiver thresholds sourced |
| Respiratory rate | 12-20 /min resting | CO2-driven ventilation loop |
| Graph sampling | 10 Hz, 10 min ring buffer | CSV export, local only |
| Worker budget | <= 2 ms/frame-equivalent floor | Snapshots interpolated |
| Variable writes | Single-writer per variable | Registry-enforced in dev |
| Determinism | Seeded; jitter only | Identical traces per preset |
| Safety caps | Exercise/breath conservative | No imitation encouragement |

## Edge cases that must be handled

- User drags exercise slider to max instantly: variables respond with physiological time
  constants, not teleporting values.
- Meal preset during exercise: glucose/insulin and cardiovascular responses compose; no
  module overwrites another's variables.
- Fast-forward during a transient: solver reports simulated elapsed time and lands at a
  converged or capped state honestly.
- Tab backgrounded for minutes: accumulator cap prevents a simulation jump; resume
  continues from pause-equivalent state.
- Variable hits plausibility clamp: soft saturation, diagnostics log, graph shows the
  clamp rather than hiding it.
- Unit preference switched mid-graph: axis converts, data unchanged, range band converts
  with it.
- Breath-hold reaches safety cap: scenario ends calmly with explanation; no score, no
  retry prompt framing.
- Screen-reader user pins a graph: data-table alternative updates at a polite rate with
  range context.

## Implementation milestones for this subsystem

- P1: Variable registry + circulation/respiration + exercise coupling.
- P2: Glucose/insulin loop + meal preset + hepatocyte link (doc 04).
- P3: Thermoregulation, urinary balance, hydration paths.
- P4: Nervous reflex + endocrine stress preset + immune intro.
- P5: Scenario library, graphs/CSV, safety-copy and teacher review.

## Worked example

Worked example — exercise preset trace (asserted in CI): at t=0 HR ~70,
respiratory rate ~14, core temp ~37.0. Exercise at moderate level: by t=60 s HR
rises toward ~120-140 band, ventilation rises with CO2 production, skin blood
flow and sweat rate increase as temperature climbs a few tenths, urine output
falls as water is conserved. On stopping, all variables recover toward resting
bands within asserted windows. The exact curve is deterministic per seed, so a
teacher's projected trace matches students' screens.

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

## Deep dive: module equations and parameter discipline

### Representative equations (teaching models)

```text
Circulation (Windkessel):   C * dP/dt = Q_in(t) - (P - P_venous) / R
  C = arterial compliance, R = peripheral resistance, Q_in from heart phases.
Respiration:               dV/dt = (P_airway - P_alveolar) / R_airway
  Alveolar gas fractions relax toward inspired/blood equilibrium rates.
Glucose-insulin (minimal):  dG/dt = meal_input + hepatic_output - uptake(G, I)
                            dI/dt = secretion(G) - clearance * I
Thermoregulation:           C_body * dT/dt = heat_production - heat_loss(T, ambient, sweat)
```

Equations are documented per module in code-adjacent notes with every parameter's
source and range. A parameter without a source does not merge, however good the
curve looks.

### Parameter table discipline

| Field | Rule |
| --- | --- |
| value | Typical adult resting value; units stated |
| range | Textbook-typical range; CI asserts resting state inside it |
| source | Citation key resolving to the data bibliography |
| sensitivity | Which preset visibly moves it; used to design missions |
| clamp | Plausibility bounds + soft-saturation behaviour |
| display | fa/en names, unit conversions, graph band |

Parameter changes are reviewed like content changes: a diff to a constant needs
the same justification as a diff to a sentence a student will read.

### Scenario library specification

- Each scenario is data: name fa/en, initial state, user controls exposed, expected
  variable windows for CI, safety copy, linked missions.
- Scenarios compose only through variables; a scenario never reaches into a module's
  internals.
- Free-play mode exposes the same controls without a script; scenario and free-play
  share one simulation path.
- Scenario completion is defined by variable conditions (e.g. glucose back in range),
  not by watching an animation to the end.

### Graphs and data literacy

- Every graph shows units, typical-range band, and elapsed simulation time; axes never
  auto-scale silently during a scenario.
- Students can pin two variables to compare (glucose vs insulin) — correlation vs
  causation is a mission, taught explicitly.
- CSV export includes variable metadata (unit, range, source) as header comments for
  classroom analysis.

## Physiology release gate

Before a physiology module or scenario is marked release-ready:

- [ ] Every variable registered with unit, typical, range, source, fa/en display.
- [ ] Resting steady state inside sourced ranges, asserted in CI.
- [ ] Standard perturbation responses inside asserted recovery windows.
- [ ] Single-writer rule holds; coupling only through registered variables.
- [ ] Deterministic traces reproduced from seed + preset in CI.
- [ ] Graphs show units, range bands, and elapsed simulation time.
- [ ] Safety copy present fa/en; no diagnostic or treatment content.
- [ ] Worker step cost and particle caps hold floor-profile budgets.
- [ ] Omissions sentence written in plain language in the module panel.
- [ ] Teacher/clinician reviewer sign-off recorded for values and scenarios.

Physiology numbers are the ones students will quote back, so they carry the
strictest provenance rule in Biovia: sourced, ranged, and mechanically
asserted, or they do not ship. A beautiful curve with an invented constant
fails this gate every time, by design.

Note: this gate applies per module and per scenario, so adding one preset
re-runs the checks for that preset without blocking unrelated content.
