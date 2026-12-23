# 11 — Experiment Catalog (128 Experiments)

> The complete, fixed catalog of Biovia experiments. IDs are permanent:
> an ID, once shipped, never changes meaning. Companions:
> `07-ecology-evolution.md`, `12-reference-values.md` (parameter ranges),
> `08-data-ui-polish.md` (saved runs), `10-i18n-accessibility-qa.md` (QA).

## 1. Honesty rules for this catalog

Every experiment carries an honesty tier (defined in doc 07 §2):

| Tier | Meaning | Catalog obligation |
|---|---|---|
| A | Real data | Source named in-app; values trace to doc 12 |
| B | Simplified model | Equation/rule shown in "How this works" |
| C | Stochastic simulation | Seed shown; replay with same seed offered |
| D | Qualitative | Numbers labelled illustrative; no fake precision |

Hard rules:

1. No experiment may present invented numbers as measured fact.
2. Tier D experiments must not export numeric series as if data (doc 08).
3. Historical/narrative content (peppered moths, finches, Gause) is
   labelled separately from the simulation's own tier.
4. Medical-adjacent experiments (EXP-033…048, 101…112) teach physiology;
   they never diagnose, and carry a standing "not medical advice" note.
5. If an experiment cannot be built honestly at its stated tier, the tier
   is downgraded in this catalog *before* release — never silently.

## 2. Catalog structure

- 128 experiments, 10 categories (A–J), IDs EXP-001…EXP-128.
- Levels: Beginner (first success path), Intermediate, Advanced.
- Time: typical focused minutes for a first run, not a limit.
- Every experiment defines, in its preset file: learning goal (one
  sentence, FA+EN), key variable(s), parameter ranges (doc 12 or
  "tuned for learning"), misconception it addresses, and a 3-question
  check (doc 10 §11).
- Category counts: A16 B16 C16 D12 E12 F16 G12 H12 I8 J8 = 128.

## 3. The catalog

| ID | Experiment | Level | Min | Tier | Key variable |
|---|---|---|---|---|---|
| | **A. Cell biology (EXP-001…016)** | | | | |
| EXP-001 | Tour a living cell | Beginner | 5 | D | — (explore) |
| EXP-002 | Animal vs plant cell | Beginner | 5 | D | cell type |
| EXP-003 | Membrane gatekeeper: what gets in? | Beginner | 8 | B | molecule size/polarity |
| EXP-004 | Osmosis: shrinking and swelling | Beginner | 10 | B | solute concentration |
| EXP-005 | Diffusion race | Beginner | 6 | B | temperature, distance |
| EXP-006 | Active transport pumps | Intermediate | 10 | B | ATP supply |
| EXP-007 | Mitochondria: energy factory | Beginner | 8 | D | oxygen, glucose |
| EXP-008 | Chloroplast: catching light | Beginner | 8 | D | light intensity |
| EXP-009 | Build-a-cell challenge | Intermediate | 15 | D | organelle set |
| EXP-010 | Cell size limits (surface/volume) | Intermediate | 10 | B | cell radius |
| EXP-011 | Mitosis step-by-step | Beginner | 10 | D | stage |
| EXP-012 | Meiosis and variety | Intermediate | 12 | B | crossing over on/off |
| EXP-013 | Cell cycle checkpoints | Advanced | 12 | B | damage signal |
| EXP-014 | Apoptosis vs necrosis | Intermediate | 8 | D | death signal |
| EXP-015 | Stem cells and differentiation | Intermediate | 10 | D | signal mix |
| EXP-016 | Microscope scale explorer | Beginner | 6 | A | magnification |
| | **B. DNA, genes & heredity (EXP-017…032)** | | | | |
| EXP-017 | Build a DNA double helix | Beginner | 8 | B | base sequence |
| EXP-018 | DNA replication fork | Intermediate | 12 | B | enzyme set |
| EXP-019 | Transcription: DNA to mRNA | Intermediate | 10 | B | promoter strength |
| EXP-020 | Translation: build a protein | Intermediate | 12 | B | codon sequence |
| EXP-021 | Mutation lab: silent/missense/nonsense | Intermediate | 12 | B | mutation position |
| EXP-022 | Punnett square playground | Beginner | 8 | B | parent genotypes |
| EXP-023 | Dominant, recessive, codominant | Beginner | 10 | B | inheritance mode |
| EXP-024 | Sex-linked traits | Intermediate | 10 | B | parent genotypes |
| EXP-025 | Pedigree detective | Intermediate | 15 | C | family data |
| EXP-026 | Blood groups (ABO + Rh) | Beginner | 8 | B | parent alleles |
| EXP-027 | Karyotype: count the chromosomes | Intermediate | 10 | A | sample |
| EXP-028 | Gel electrophoresis race | Intermediate | 12 | B | fragment length, voltage |
| EXP-029 | PCR: copy DNA exponentially | Advanced | 12 | B | cycle count |
| EXP-030 | CRISPR guide design (concept) | Advanced | 15 | D | target sequence |
| EXP-031 | Gene expression switch (operon) | Advanced | 12 | B | lactose presence |
| EXP-032 | Epigenetics: same DNA, different cell | Advanced | 10 | D | methylation level |
| | **C. Human physiology (EXP-033…048)** | | | | |
| EXP-033 | Heartbeat: pacemaker and ECG | Beginner | 10 | B | heart rate |
| EXP-034 | Blood pressure lab | Intermediate | 10 | B | vessel radius, volume |
| EXP-035 | Breathing mechanics | Beginner | 8 | B | diaphragm effort |
| EXP-036 | Gas exchange in alveoli | Intermediate | 10 | B | partial pressures |
| EXP-037 | Blood oxygen curve (haemoglobin) | Advanced | 12 | A | pH, temperature |
| EXP-038 | Digestion journey | Beginner | 10 | D | meal composition |
| EXP-039 | Enzyme activity: pH and temperature | Intermediate | 12 | B | pH, temperature |
| EXP-040 | Blood sugar feedback loop | Intermediate | 12 | B | insulin/glucagon |
| EXP-041 | Kidney filtration | Advanced | 15 | B | blood pressure, ADH |
| EXP-042 | Nerve impulse race | Intermediate | 10 | B | myelin, diameter |
| EXP-043 | Synapse: chemical messenger | Intermediate | 10 | B | transmitter amount |
| EXP-044 | Reflex arc timing | Beginner | 6 | B | path length |
| EXP-045 | Eye: focus and blind spot | Beginner | 8 | B | lens shape, distance |
| EXP-046 | Ear: pitch and loudness | Beginner | 8 | B | frequency, amplitude |
| EXP-047 | Thermoregulation challenge | Intermediate | 12 | B | ambient temperature |
| EXP-048 | Exercise physiology: heart & breath | Intermediate | 12 | B | exercise intensity |
| | **D. Plants (EXP-049…060)** | | | | |
| EXP-049 | Photosynthesis rate lab | Beginner | 10 | B | light, CO2, temperature |
| EXP-050 | Leaf anatomy tour | Beginner | 6 | D | — (explore) |
| EXP-051 | Transpiration pull | Intermediate | 10 | B | humidity, wind |
| EXP-052 | Stomata open/close | Intermediate | 8 | B | light, water status |
| EXP-053 | Seed germination conditions | Beginner | 10 | C | water, O2, temperature |
| EXP-054 | Plant hormones: bending to light | Intermediate | 10 | B | light direction |
| EXP-055 | Root vs shoot growth | Beginner | 8 | C | gravity direction |
| EXP-056 | Xylem and phloem transport | Intermediate | 10 | D | source/sink strength |
| EXP-057 | Flower and pollination | Beginner | 8 | D | pollinator type |
| EXP-058 | Fruit and seed dispersal | Beginner | 6 | D | dispersal agent |
| EXP-059 | C3 vs C4 vs CAM plants | Advanced | 12 | B | climate scenario |
| EXP-060 | Plant mineral deficiency clinic | Intermediate | 12 | D | missing mineral |
| | **E. Microbes & immunity (EXP-061…072)** | | | | |
| EXP-061 | Bacteria growth curve | Beginner | 10 | B | nutrients, temperature |
| EXP-062 | Antibiotic resistance selection | Intermediate | 15 | C | antibiotic dose |
| EXP-063 | Virus replication cycle | Intermediate | 10 | D | host cell type |
| EXP-064 | Immune response timeline | Intermediate | 12 | B | exposure dose |
| EXP-065 | Vaccination and herd immunity | Intermediate | 12 | C | coverage % |
| EXP-066 | Antibody-antigen matching | Beginner | 8 | D | antigen shape |
| EXP-067 | Fermentation: yeast at work | Beginner | 10 | B | sugar, temperature |
| EXP-068 | Bacteria shapes and Gram stain | Beginner | 8 | D | sample |
| EXP-069 | Biofilm city | Advanced | 12 | D | nutrient flow |
| EXP-070 | Microbiome balance | Intermediate | 10 | C | diet, antibiotics |
| EXP-071 | Pandemic spread (SIR) | Advanced | 15 | B | R0, interventions |
| EXP-072 | Sterile technique challenge | Beginner | 8 | D | procedure steps |
| | **F. Ecology (EXP-073…088)** | | | | |
| EXP-073 | Logistic growth and carrying capacity | Beginner | 8 | B | r, K |
| EXP-074 | Exponential growth surprise | Beginner | 6 | B | r |
| EXP-075 | Predator-prey cycles | Beginner | 12 | B | attack/birth rates |
| EXP-076 | Competition: two species, one niche | Intermediate | 12 | B | competition coefficients |
| EXP-077 | Build a food web | Beginner | 15 | D | species set |
| EXP-078 | Energy pyramid: the 10% rule | Beginner | 8 | B | transfer efficiency |
| EXP-079 | Keystone species removal | Intermediate | 12 | C | removed species |
| EXP-080 | Carbon cycle scenario | Intermediate | 12 | B | emissions rate |
| EXP-081 | Nitrogen cycle and fertilizer | Intermediate | 12 | B | fertilizer input |
| EXP-082 | Eutrophication: lake in trouble | Intermediate | 12 | B | nutrient load |
| EXP-083 | Ecological succession | Beginner | 10 | D | disturbance type |
| EXP-084 | Island biogeography | Advanced | 15 | C | area, distance |
| EXP-085 | Invasive species invasion | Intermediate | 15 | C | invader traits |
| EXP-086 | Allee effect: too few to survive | Advanced | 12 | B | threshold A |
| EXP-087 | Chaos in populations (logistic map) | Advanced | 12 | B | r |
| EXP-088 | Climate shift: species on the move | Intermediate | 12 | D | temperature rise |
| | **G. Evolution (EXP-089…100)** | | | | |
| EXP-089 | Natural selection: peppered moths | Beginner | 10 | C | predation pressure |
| EXP-090 | Allele frequency lab | Intermediate | 12 | B | fitness values |
| EXP-091 | Genetic drift: small populations | Intermediate | 12 | C | population size N |
| EXP-092 | Bottleneck and founder effect | Intermediate | 12 | C | bottleneck size |
| EXP-093 | Mutation-selection balance | Advanced | 12 | B | mu, s |
| EXP-094 | Gene flow between islands | Advanced | 12 | C | migration rate m |
| EXP-095 | Hardy-Weinberg playground | Intermediate | 10 | B | allele frequency p |
| EXP-096 | Heterozygote advantage (sickle cell) | Advanced | 12 | B | malaria pressure |
| EXP-097 | Artificial selection: breed it | Beginner | 12 | C | selection strength |
| EXP-098 | Speciation: split by a river | Intermediate | 15 | D | barrier duration |
| EXP-099 | Finch beaks and drought | Intermediate | 12 | C | seed size |
| EXP-100 | Build a phylogeny tree | Advanced | 15 | B | trait matrix |
| | **H. Body systems & health (EXP-101…112)** | | | | |
| EXP-101 | Skeleton and joints tour | Beginner | 8 | D | — (explore) |
| EXP-102 | Muscle contraction (sliding filaments) | Intermediate | 12 | B | calcium, ATP |
| EXP-103 | Heart valves and circulation loop | Beginner | 10 | D | — (explore) |
| EXP-104 | Lymph and immunity patrol | Intermediate | 10 | D | pathogen entry |
| EXP-105 | Liver: chemical factory | Intermediate | 10 | D | substance load |
| EXP-106 | Hormone feedback: thyroid loop | Advanced | 12 | B | TSH/T4 levels |
| EXP-107 | Menstrual cycle hormones | Advanced | 12 | B | cycle day |
| EXP-108 | Bone growth and remodelling | Intermediate | 10 | D | calcium, load |
| EXP-109 | Skin: barrier and senses | Beginner | 8 | D | stimulus type |
| EXP-110 | Nutrition: build a balanced day | Beginner | 12 | A | meal choices |
| EXP-111 | Sleep and circadian rhythm | Intermediate | 10 | B | light exposure |
| EXP-112 | Smoking and lung capacity | Intermediate | 10 | B | exposure years |
| | **I. Biochemistry basics (EXP-113…120)** | | | | |
| EXP-113 | Water: the molecule of life | Beginner | 8 | D | — (explore) |
| EXP-114 | pH scale explorer | Beginner | 8 | A | substance |
| EXP-115 | Proteins fold: shape is function | Intermediate | 12 | D | temperature, pH |
| EXP-116 | Enzyme lock-and-key vs induced fit | Intermediate | 10 | D | substrate shape |
| EXP-117 | ATP: energy currency | Intermediate | 10 | B | ATP demand |
| EXP-118 | Cellular respiration stages | Advanced | 15 | B | oxygen availability |
| EXP-119 | Fermentation vs respiration yield | Intermediate | 10 | B | glucose supply |
| EXP-120 | Macromolecule builder | Beginner | 12 | D | monomer set |
| | **J. Environment & society (EXP-121…128)** | | | | |
| EXP-121 | Ocean acidification and shells | Intermediate | 12 | B | CO2 level |
| EXP-122 | Biodiversity index calculator | Intermediate | 10 | A | species counts |
| EXP-123 | Water quality testing | Intermediate | 12 | B | sample source |
| EXP-124 | Air pollution and lungs | Intermediate | 10 | B | PM2.5 level |
| EXP-125 | Deforestation and rainfall | Advanced | 12 | D | forest cover % |
| EXP-126 | Sustainable fishing quota | Advanced | 15 | B | harvest rate |
| EXP-127 | Urban heat island | Intermediate | 10 | D | green cover % |
| EXP-128 | Design a nature reserve | Advanced | 20 | D | size, corridors |

## 4. Beginner path (first success)

The default guided path uses eight experiments, in order, each ≤ 12 min:

1. EXP-001 Tour a living cell — orientation, zero failure states.
2. EXP-004 Osmosis — first slider, first visible cause/effect.
3. EXP-017 Build a DNA double helix — first construction task.
4. EXP-006… (Punnett is EXP-022) — first prediction task.
5. EXP-033 Heartbeat and ECG — first body-systems wow.
6. EXP-049 Photosynthesis rate lab — first multi-variable graph.
7. EXP-073 Logistic growth — first population model.
8. EXP-089 Natural selection: peppered moths — first evolution story.

Completion of the path unlocks missions; nothing is ever locked behind
payment or account creation.

## 5. Missions built on the catalog

- Missions chain 3–5 experiments around a theme (e.g. "Save the lake":
  EXP-081 → EXP-082 → EXP-128) with a narrative frame and a final
  open-ended challenge.
- Mission progress is stored locally (doc 08 §2); skipping an experiment
  inside a mission is allowed and recorded as skipped, never punished.

## 6. Per-experiment specification template

Every preset file must contain these fields; CI validates presence:

```yaml
id: EXP-073
title_en: Logistic growth and carrying capacity
title_fa: رشد لجستیک و ظرفیت برد
level: beginner
minutes: 8
tier: B
learning_goal_en: "Populations level off at carrying capacity K."
learning_goal_fa: "جمعیت‌ها در ظرفیت برد (K) ثابت می‌شوند."
key_variables: [r, K]
parameter_ranges: { r: [0.01, 2.0], K: [10, 1000000] }  # doc 12 ref
misconception: "Populations grow forever if food exists."
check_questions: 3
seeded: false
```

## 7. Adding or changing experiments

- New experiments get the next free ID (EXP-129+); retired experiments
  keep their ID with `status: retired` and a redirect suggestion, so old
  saved runs and shared links never break (doc 08 §20).
- Title changes are allowed; meaning changes are not — a meaning change
  is a new ID.
- Tier changes require content review sign-off (doc 10 §11) and a note in
  release notes.
- Catalog count claims in marketing/UI ("128 experiments") are generated
  from this file's data, never typed by hand elsewhere.

## 8. Coverage audit (what the 128 must collectively cover)

- [ ] Every organelle, every body system, every nutrient cycle appears.
- [ ] Each honesty tier appears in every category (no category is all-D).
- [ ] At least 24 experiments are graph-first (data literacy goal).
- [ ] At least 16 are construction/build tasks, not only sliders.
- [ ] FA and EN titles exist for all 128 before release (doc 10).
- [ ] Every parameter range traces to doc 12 or "tuned for learning".

## 9. Category design notes

### A. Cell biology (001–016)
Entry category. Spatial exploration first (001–002), transport second
(003–006), energy organelles third (007–008), division last (011–013).
EXP-010 (surface/volume) is the category's quantitative peak and the
first place a formula is shown with pride, not apology.

### B. DNA, genes & heredity (017–032)
Build → copy → read → mutate → inherit. EXP-021 (mutation lab) must show
that most mutations are neutral/silent — the anti-misconception core of
the category. EXP-030 (gel) and EXP-031 (PCR) are the lab-technique pair;
EXP-032 (CRISPR) is concept-only, tier D, with ethics discussion card.

### C. Human physiology (033–048)
Feedback loops are the through-line: EXP-040 (blood sugar), EXP-047
(thermoregulation), EXP-041 (kidney/ADH). Every screen shows the typical
range band (doc 08 §6.5) and the not-medical-advice note (doc 11 §1.4).

### D. Plants (049–060)
EXP-049 is deliberately the mirror of EXP-007/008 (chloroplast) at whole-
plant scale. Stochastic germination (EXP-053) teaches replication: one
seed proves nothing, twenty seeds show a pattern.

### E. Microbes & immunity (061–072)
EXP-062 (antibiotic resistance) and EXP-065 (herd immunity) are the
category's civic core; both are tier C so learners see run-to-run
variance and cannot memorise "the answer". EXP-071 (SIR) reuses the
ecology engine's compartment model (doc 07 §4.3).

### F. Ecology (073–088)
Fully specified in doc 07. Order matters: single population (073–074),
interactions (075–079), cycles (080–082), community/landscape (083–088).
EXP-087 (chaos) is Advanced and optional; it must never block a mission.

### G. Evolution (089–100)
Story first (089 moths), mechanism second (090–095), synthesis last
(096–100). EXP-093 (Hardy–Weinberg) is placed after drift/selection so
its assumptions can be violated knowingly (doc 07 §7.5).

### H. Body systems & health (101–112)
Complements category C with structure (101, 103, 109) and lifestyle
(110–112). EXP-110 nutrition uses real reference data (tier A) and must
avoid moralising copy; it teaches composition, not guilt.

### I. Biochemistry basics (113–120)
The smallest category; it exists to serve A–C, not as a chemistry course.
EXP-118 (respiration stages) is the capstone and links back to EXP-007.

### J. Environment & society (121–128)
Applied capstone. EXP-128 (design a reserve) is the catalog's longest
experiment (20 min) and the recommended final mission; it grades on
reasoning shown in the event log, not on one "correct" map.

## 10. Difficulty and time honesty

- Level and minutes in the table are measured with beginner testers each
  release (doc 10 §8); if median completion exceeds the stated minutes by
  > 50%, either the experiment is simplified or the label is corrected.
- "Advanced" means more variables/assumptions, never more obscure words.
  Vocabulary load is audited against the glossary (doc 10 §3).

## 11. Acceptance criteria

- [ ] All 128 IDs resolve to runnable presets; smoke test runs each
      preset 1,000 steps (doc 07 §12.8).
- [ ] Tier badges match this catalog on every screen (automated check).
- [ ] Beginner path (§4) completable unaided in ≤ 60 min total.
- [ ] No experiment lacks learning goal, misconception note, or check
      questions in either language.
