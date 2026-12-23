# 07 — Ecology & Evolution Engine

> Deep specification for Biovia's ecology and evolution simulations.
> Companion docs: `11-experiment-catalog.md` (experiments EXP-073…EXP-100),
> `12-reference-values.md` (parameter ranges), `09-performance-overhaul.md`
> (agent-count budgets), `13-interaction-visual-language.md` (canvas language).

## 1. Purpose and scope

Biovia's ecology/evolution layer lets a beginner *see* why populations rise,
crash, adapt, or go extinct — without pretending the screen is a real
ecosystem. Every model in this document is labelled with an honesty tier
(§2) and every parameter ships with a defensible range (§12), never a magic
number typed in because it "looked right."

In scope:

- Population growth (exponential, logistic), carrying capacity, Allee effect.
- Predator–prey and competition dynamics (Lotka–Volterra family).
- Food webs, trophic levels, energy pyramids, keystone species.
- Nutrient cycles: carbon, nitrogen, phosphorus, water (qualitative loops
  with quantitative reservoirs where data exists).
- Ecological succession, disturbance, island biogeography, invasive species.
- Natural selection, genetic drift, mutation, gene flow, Hardy–Weinberg.
- Speciation (allopatric, sympatric simplified), phylogeny tree building.
- Climate/temperature/CO₂ sliders as *scenario* drivers, not forecasts.

Out of scope (explicitly, to stay honest):

- Real weather/climate prediction. Sliders are "what-if" knobs.
- Molecular phylogenetics with real sequence alignment (we use trait-based
  distance only, labelled as such).
- Any claim that simulated extinction dates apply to real species.

## 2. Honesty tiers (used everywhere in Biovia)

| Tier | Label in UI | Meaning | Example |
|---|---|---|---|
| A | Real data | Values measured in literature; source shown | Human genome size |
| B | Simplified model | Real equations, reduced variables | Logistic growth |
| C | Stochastic simulation | Rules are real, outcomes random per run | Genetic drift |
| D | Qualitative | Directionally correct, numbers illustrative | Nutrient loop speed |

Rules:

1. Every simulation screen shows its tier badge next to the title.
2. Tier B/C screens show the equation or rule set in an expandable
   "How this works" panel — no black boxes.
3. Tier D numbers must never be exported as if measured; CSV export adds a
   `# honesty_tier` header line.
4. If a parameter is invented for playability, the tooltip says
   "tuned for learning" instead of citing a fake source.

## 3. Core population models

### 3.1 Exponential growth

`dN/dt = r·N`, discrete form `N(t+1) = N(t)·e^r`.

- `r` range: −0.5 … 2.0 per generation for the teaching presets; bacteria
  preset uses doubling time instead (20 min for *E. coli* in rich medium,
  tier A, see reference doc).
- UI: one slider (r), one input (N₀), live chart, doubling-time readout
  `t_d = ln2 / r` shown only when r > 0.
- Teaching point callout: "Nothing grows forever — try logistic next."

### 3.2 Logistic growth and carrying capacity

`dN/dt = r·N·(1 − N/K)`.

- `K` slider with unit label (individuals), log scale 10 … 1,000,000.
- Chart draws the K asymptote as a dashed line labelled "K".
- Overshoot is impossible in the continuous form; the discrete form with
  large r can oscillate/chaos (logistic map). We expose that deliberately
  in EXP-087 with r up to 3.9 and a bifurcation mini-plot — labelled tier B.
- Resource coupling (optional toggle): K itself degrades when N > K for
  sustained periods (overgrazing), recovering slowly. This is tier D and
  the recovery rate is marked "tuned for learning."

### 3.3 Allee effect

`dN/dt = r·N·(N/A − 1)·(1 − N/K)` with threshold A < K.

- Below A the population declines even with abundant resources.
- Preset: passenger-pigeon-style flocking scenario (tier D narrative,
  tier B equation). The historical story is told in text; numbers are not
  claimed as the real 1914 population curve.

### 3.4 Age/stage structure (Leslie matrix, light version)

- 3 stages only (juvenile, adult, old) to stay beginner-readable.
- Fecundity and survival per stage editable in a 3×3 grid.
- Output: stage pyramid + total N; eigenvalue λ shown as "growth factor
  per step" with plain-language explanation, formula in details panel.

## 4. Species interactions

### 4.1 Predator–prey (Lotka–Volterra)

```
dPrey/dt = α·Prey − β·Prey·Pred
dPred/dt = δ·Prey·Pred − γ·Pred
```

- Default preset must produce stable-looking cycles for ≥ 60 simulated
  years at default step; integration uses RK4, fixed dt (see §10).
- Phase-plane plot (prey x-axis, predator y-axis) beside the time series;
  hovering one highlights the same instant in the other.
- Additions as toggles, each labelled: prey refuge (fraction invulnerable),
  predator satiation (Holling type II), seasonal forcing (sinusoid on α).
- Extinction floor: populations below 1 individual are set to 0 and an
  event is logged ("Predator went extinct at year 23.4") — never negative
  populations, never silent NaN.

### 4.2 Competition (Lotka–Volterra competition)

```
dN1/dt = r1·N1·(1 − (N1 + α12·N2)/K1)
dN2/dt = r2·N2·(1 − (N2 + α21·N1)/K2)
```

- Isocline diagram with the four classical outcomes (coexistence, exclusion
  of 1, exclusion of 2, priority effects) computed and named in plain words.
- Preset pair: two *Paramecium* species narrative (Gause) — tier B model,
  historical note tier A text.

### 4.3 Mutualism and parasitism (qualitative-first)

- Mutualism: both growth rates get a saturating benefit term; runaway
  mutualism is capped by each species' K. Tier B/D.
- Host–parasite: SIS/SIR compartment model reused from physiology docs;
  R₀ readout with formula. Tier B. (Disease in humans lives in the
  physiology module; here it is wildlife/plant disease framing.)

### 4.4 Food webs

- Graph editor: nodes = species (icon, name FA/EN, trophic level auto),
  edges = "eats" arrows. Max 24 nodes in beginner mode, 60 in advanced.
- Energy flow: 10% rule shown as a *range* 5–20% slider (tier A range,
  Lindeman efficiency varies), energy pyramid updates live.
- Keystone removal experiment (EXP-079): delete a node, watch cascade;
  cascade steps animate one trophic level at a time, pausable.
- Validation: cycles allowed (detritus loops) but flagged; a species that
  eats nothing and is eaten by nothing gets a gentle "isolated" hint.
- Trophic level computed as 1 + mean(level of prey), producers = 1;
  fractional levels displayed to one decimal.

## 5. Nutrient cycles

Each cycle is a reservoir diagram: boxes (reservoirs, sized by log of stock)
and arrows (fluxes, width ∝ flux). Stocks tier A where known, fluxes tier
B/D as marked per arrow.

### 5.1 Carbon

- Reservoirs: atmosphere (~870 Gt C), ocean surface, deep ocean
  (~37,000 Gt C), soil, biomass, fossil fuels. Ranges in reference doc.
- Sliders: fossil-fuel emission rate, deforestation rate, ocean uptake
  factor. Output: atmospheric CO₂ ppm trajectory vs. pre-industrial 280 ppm
  baseline line and the ~425 ppm recent marker (dated, tier A, with year).
- Hard rule: the chart title says "Scenario, not a forecast."

### 5.2 Nitrogen

- Steps: fixation → ammonification → nitrification → assimilation →
  denitrification, each a clickable stage card with the responsible
  microbes named (e.g. *Rhizobium*, *Nitrosomonas*, *Nitrobacter*).
- Fertilizer slider → eutrophication mini-sim: algal bloom, dissolved O₂
  crash, fish kill threshold. Tier B/D; thresholds labelled illustrative.

### 5.3 Phosphorus and water

- Phosphorus: slow rock-weathering loop, no gas phase — the "limiting
  nutrient" teaching point; mining input slider.
- Water: evaporation/precipitation/runoff/groundwater with residence-time
  labels (atmosphere ~9 days, ocean ~3,000 years; tier A ranges).

## 6. Succession, disturbance, islands, invasives

### 6.1 Succession

- Timeline scrubber: bare rock → lichen/moss → grass → shrub → young forest
  → mature forest (primary), and field → forest (secondary).
- Each stage: species richness, biomass, soil depth curves (tier D shapes,
  tier A endpoints where cited), dominant species cards.
- Disturbance button (fire/flood/storm) resets to a chosen stage; recovery
  speed depends on seed bank toggle.

### 6.2 Island biogeography

- MacArthur–Wilson equilibrium: immigration curve falls, extinction curve
  rises with species count; equilibrium S* marked.
- Sliders: island area, distance from mainland. Species–area relation
  `S = c·A^z`, z slider 0.2–0.35 (tier A range) with the fitted-line plot.
- Agent version (EXP-084): stochastic colonisation/extinction on a grid of
  islands; run-to-run variance is the lesson (tier C).

### 6.3 Invasive species

- Introduction event into a running food web: invader has no predators
  (toggleable), higher r, generalist diet.
- Metrics: native richness over time, time-to-first-extinction.
- Case-study cards (kudzu, cane toad, zebra mussel) are text tier A;
  the simulation itself is tier C and says so.

## 7. Evolution: selection, drift, mutation, flow

### 7.1 Single-locus selection (the workhorse)

- Allele frequency p, fitnesses w_AA, w_Aa, w_aa sliders 0–1.5.
- Recursion `p' = p·w_A / w̄` computed exactly; chart p over generations.
- Presets: directional, stabilising (via phenotype mode §7.4), disruptive,
  heterozygote advantage (sickle-cell narrative, tier A text, tier B math),
  recessive lethal.
- Fixation/loss detection with event log; "generations to fixation" readout.

### 7.2 Genetic drift

- Wright–Fisher sampling: next generation drawn binomially, N slider
  5 … 5,000 (log), up to 40 replicate lines on one chart.
- Neutral expectation line and variance band `p(1−p)/(2N)` shown.
- Bottleneck/founder presets: N crashes for k generations then recovers;
  heterozygosity H tracked and plotted.
- Seed control: every stochastic run shows its seed and a "same seed"
  replay button (reproducibility is a feature, §10).

### 7.3 Mutation and gene flow

- Mutation rate μ slider 10⁻⁶ … 10⁻² (log), forward/back rates separate.
- Mutation–selection balance readout `q̂ ≈ √(μ/s)` for recessive case,
  formula displayed, tier B.
- Island model: 2–8 demes, migration rate m; F_ST approximation
  `≈ 1/(4Nm + 1)` shown next to the simulated value so users see the
  approximation error — honesty as a feature.

### 7.4 Quantitative traits

- Phenotype = sum of 5–20 loci + environmental noise; heritability h²
  slider; breeder's equation `R = h²·S` with selection differential S
  computed from the truncation the user drags on the histogram.
- Artificial-selection preset (dog size / corn oil content narrative).

### 7.5 Hardy–Weinberg playground

- Genotype counts input or p slider; expected vs. observed bars, χ² value
  with plain-language verdict and the five assumptions as a checklist the
  user can violate one at a time (that violation *is* the lesson).

## 8. Speciation and phylogeny

### 8.1 Allopatric speciation sim

- One population split by a barrier toggle (river/mountain/sea level);
  each side accumulates trait/allele differences under different selection
  pressures; reproductive-isolation meter rises with genetic distance.
- Barrier removal test: if isolation < threshold, populations merge
  (gene flow resumes); if above, they stay distinct — labelled tier D
  threshold, "real speciation has no single meter."

### 8.2 Adaptive radiation / beak-shape sandbox

- Island finch-style: seed size distribution slider, beak depth trait,
  survival curve; drought button shifts seed distribution.
- Narrative card: Galápagos finches, tier A text; sim tier C.

### 8.3 Phylogeny builder

- Trait matrix editor (8 taxa × 10 traits, binary/multistate), distance =
  shared-derived-character count, UPGMA tree drawn live.
- Explicit label: "Phenetic teaching tree — real phylogenetics uses DNA
  sequences and models of evolution."
- Outgroup selection, bootstrap-lite (resample traits, % support) as an
  advanced toggle, tier B.

### 8.4 Deep-time timeline

- Scrollable log-scale timeline: LUCA → photosynthesis → eukaryotes →
  multicellular → Cambrian → land plants → tetrapods → mammals → humans.
- Dates are ranges with error bars (tier A), e.g. Cambrian ~541 Ma;
  "Ma" explained on first use. Mass extinctions marked (the Big Five)
  with % genera lost ranges.

## 9. Climate and environment drivers

- Temperature, rainfall, CO₂, pH (ocean acidification) sliders attach to
  ecology sims as modifiers with documented response curves (e.g. Q10 ≈ 2
  for metabolic rate, tier A range 1.5–3).
- Phenology shift demo: flowering date vs. pollinator emergence mismatch.
- Range-shift map (abstract grid, not a real map): species band moves
  poleward as temperature rises; labelled tier D.
- No scenario may be named after a real IPCC pathway unless parameters
  actually match it; generic names ("high emissions") only.

## 10. Simulation core requirements

- Fixed-timestep integration (RK4 for ODEs), decoupled from frame rate;
  sim speed multiplier 0.1×–100× without changing dt stability.
- Deterministic seeded RNG (mulberry32 or PCG); seed stored in saved run.
- Agent-based scenes cap at budgets in `09-performance-overhaul.md`
  (≤ 3,000 visible agents beginner, spatial hash for interactions).
- All state serialisable: a saved run = parameters + seed + step count;
  replay must reproduce bit-identical allele frequencies (test §12).
- Units on every axis; generation vs. year toggle where both make sense.
- Numerical guards: clamp populations ≥ 0, detect NaN and halt with a
  friendly error + "reset to preset" instead of a frozen canvas.

## 11. Data model (sketch)

```ts
interface EcoSpecies {
  id: string; nameEn: string; nameFa: string; latin?: string;
  trophicRole: 'producer'|'herbivore'|'carnivore'|'omnivore'|'decomposer';
  r: number; K: number; icon: string; colorToken: string;
}
interface SimRun {
  id: string; experimentId: string; honestyTier: 'A'|'B'|'C'|'D';
  params: Record<string, number|string|boolean>;
  seed: number; steps: number; createdAt: string; appVersion: string;
}
```

- Presets live as versioned JSON in the repo, reviewed like code; a preset
  change that alters outcomes bumps `presetVersion` and old saved runs
  keep the old version pinned.

## 12. Validation and tests

1. Logistic solver vs. analytic solution: relative error < 10⁻⁶ at dt=0.01.
2. Lotka–Volterra: conserved quantity drift < 1% over 100 cycles (RK4).
3. Drift sim: mean of 200 replicates stays within 2 SE of p₀; variance
   matches `p(1−p)/(2N)` within 10%.
4. Hardy–Weinberg χ² matches hand-computed fixture values.
5. Seeded replay: same seed + params ⇒ identical series hash.
6. Extinction floor: no negative or NaN population in fuzzed parameter
   sweep (10k random parameter sets, all models).
7. Food-web trophic levels match fixture webs (incl. detritus cycle).
8. Every preset loads, runs 1,000 steps, and produces a non-empty chart
  (smoke test in CI).

## 13. Beginner path and teaching copy

- First-run path: logistic growth → predator–prey → selection → drift →
  food web keystone. Five screens, each ≤ 3 primary controls visible.
- Every screen answers, in order: "What am I looking at?", "What can I
  change?", "What just happened?" (event log in plain FA/EN).
- Misconception callouts, reviewed copy: "Evolution has no goal",
  "Individuals don't evolve, populations do", "Fitness ≠ strength",
  "Extinction is normal; the current rate is the concern."
- Persian copy uses the glossary in `10-i18n-accessibility-qa.md`
  (e.g. گزینش طبیعی، رانش ژنتیکی، ظرفیت برد) — one term per concept.

## 14. Acceptance criteria

- [ ] All models in §3–§8 implemented with tier badges and equations panel.
- [ ] EXP-073…EXP-100 in the catalog map 1:1 to runnable presets.
- [ ] No parameter without a range in `12-reference-values.md` or a
      "tuned for learning" tooltip.
- [ ] Fuzz + solver tests (§12) green in CI.
- [ ] A zero-knowledge tester can run the five-screen path (§13) unaided
      and explain, in their own words, why the predator population lags
      the prey population.
