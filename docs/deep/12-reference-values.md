# 12 — Reference Values

> The numbers Biovia is allowed to teach. Every value here has a range, a
> context, and a source style. If a number is not in this document (or
> marked "tuned for learning" in its preset), it does not ship.
> Companions: `08-data-ui-polish.md` §3 (schema), `11-experiment-catalog.md`.

## 1. Source style and citation rules

Source labels used in-app (short form) and what they mean:

| Label | Full source style | Used for |
|---|---|---|
| Alberts | *Molecular Biology of the Cell* (Alberts et al.) | Cell, organelles, DNA mechanics |
| Guyton | *Guyton & Hall Textbook of Medical Physiology* | Human physiology |
| Campbell | *Campbell Biology* | Ecology, evolution, plants |
| BioNumbers | BioNumbers database (Milo lab) | Cell/molecular counts & sizes |
| NCBI | NCBI genome/assembly records | Genome sizes, gene counts |
| BRENDA | BRENDA enzyme database | Enzyme kinetics ranges |
| IPCC | IPCC assessment reports | Carbon stocks, CO₂ markers |
| WHO | WHO fact sheets / reference ranges | Health-adjacent ranges |

Rules:

1. In-app, tapping a value shows: range, context, source label, review
   date. The short label is a pointer, never a fabricated pinpoint cite.
2. Values are stored as ranges wherever biology varies (which is almost
   everywhere). A single value is allowed only for defined constants
   (e.g. bp rise 0.34 nm) or dated measurements (CO₂ in a stated year).
3. Rounding follows doc 08 §3: display precision must not exceed the
   precision of the underlying knowledge.
4. Species/age/condition context is part of the value. "Heart rate 72"
   without "healthy adult at rest" is an incomplete record and fails CI.
5. Medical-adjacent ranges carry "typical range — not a diagnosis" in UI.
6. Review cycle: every record re-checked ≤ 24 months (doc 10 §11);
   `reviewed` date lives in the data file, this doc shows the style.

## 2. Cell sizes and counts

| Quantity | Range / value | Unit | Context | Source |
|---|---|---|---|---|
| Typical animal cell diameter | 10–30 | µm | Cultured/mammalian cells | Alberts |
| Typical plant cell diameter | 10–100 | µm | Leaf mesophyll etc. | Campbell |
| *E. coli* length | 1–2 | µm | Rod-shaped bacterium | BioNumbers |
| Human red blood cell diameter | 6–8 | µm | Biconcave disc | Guyton |
| Human egg cell diameter | ~120 | µm | Largest human cell | Alberts |
| Neuron axon length (max) | up to ~1 | m | Sciatic nerve | Guyton |
| Cells in human body | ~3×10¹³ (order of magnitude) | cells | Adult estimate, debated | BioNumbers |
| Bacteria in/on human body | same order as body cells | cells | Gut-dominated estimate | BioNumbers |
| Mitochondria per active cell | 100–2,000 | count | Muscle/liver high end | Alberts |
| Ribosomes per *E. coli* | 10,000–70,000 | count | Growth-rate dependent | BioNumbers |
| Chloroplasts per leaf cell | 20–100 | count | Mesophyll cells | Campbell |
| Membrane thickness | 7–10 | nm | Lipid bilayer + proteins | Alberts |
| Nuclear pore diameter | ~40 (channel ~9) | nm | Transport channel | Alberts |
| Cytosol pH | 7.0–7.4 | pH | Typical eukaryotic cell | Alberts |
| ATP concentration in cell | 1–10 | mmol/L | Maintained far from equilibrium | BioNumbers |
| ATP molecules turned over/day (human) | ~10²⁵ order; ~body mass/day | — | Teaching estimate, tier B | BioNumbers |

## 3. DNA, genes, genomes

| Quantity | Range / value | Unit | Context | Source |
|---|---|---|---|---|
| DNA helix diameter | ~2 | nm | B-form DNA | Alberts |
| Rise per base pair | 0.34 | nm/bp | B-form DNA | Alberts |
| Base pairs per turn | ~10.5 | bp | B-form DNA | Alberts |
| Human genome (haploid) | ~3.1×10⁹ | bp | Reference assembly | NCBI |
| Human protein-coding genes | ~19,000–20,000 | genes | Annotation-dependent | NCBI |
| Human chromosomes | 46 (23 pairs) | count | Somatic cells | Alberts |
| *E. coli* genome | ~4.6×10⁶ | bp | K-12 strain | NCBI |
| *E. coli* genes | ~4,300 | genes | K-12 annotation | NCBI |
| Yeast (*S. cerevisiae*) genome | ~1.2×10⁷ | bp | ~6,000 genes | NCBI |
| Fruit fly genome | ~1.4×10⁸ | bp | *D. melanogaster*, euchromatic | NCBI |
| Mouse genome | ~2.7×10⁹ | bp | Similar size to human | NCBI |
| Largest known genomes | >10¹¹ | bp | Some plants/lungfish; teaching point | NCBI |
| Coding fraction of human genome | ~1–2 | % | Protein-coding exons | Alberts |
| Mutation rate (human) | ~1×10⁻⁸ | /bp/generation | Order of magnitude | Alberts |
| DNA polymerase error (after proofreading) | ~1×10⁻⁹–10⁻¹⁰ | /bp | With repair | Alberts |
| Codons | 64 (61 sense + 3 stop) | count | Standard genetic code | Alberts |
| Amino acids in proteins | 20 | count | Standard set | Alberts |
| Telomere length (human, young) | 5–15 | kb | Shortens with age/division | Alberts |
| Mitochondrial genome | 16,569 | bp | Human, 37 genes | NCBI |

## 4. Molecular and enzyme numbers

| Quantity | Range / value | Unit | Context | Source |
|---|---|---|---|---|
| Typical protein size | 100–1,000 | amino acids | Wide variation | BioNumbers |
| Enzyme turnover (kcat) typical | 10²–10⁶ | /s | Carbonic anhydrase ~10⁶ | BRENDA |
| ATP hydrolysis ΔG (cellular) | ~−50 | kJ/mol | Standard −30.5; cellular more | Alberts |
| Glucose oxidation ΔG | ~−2,870 | kJ/mol | Complete oxidation | Campbell |
| ATP yield per glucose | ~30–32 | ATP | Eukaryotic, shuttle-dependent | Campbell |
| Photosynthesis equation yield | 6 CO₂ + 6 H₂O → glucose + 6 O₂ | — | Net summary | Campbell |
| Chlorophyll absorption peaks | ~430 & ~662 | nm | Chlorophyll a | Campbell |
| Diffusion distance (1 s, small molecule) | ~10–50 | µm | In water/cytosol, order | BioNumbers |
| Water content, human body | 50–65 | % mass | Age/sex dependent | Guyton |
| Blood pH | 7.35–7.45 | pH | Arterial, healthy adult | Guyton |
| Stomach pH | 1.5–3.5 | pH | Fasting/fed variation | Guyton |

## 5. Human physiology — cardiovascular & respiratory

| Quantity | Range | Unit | Context | Source |
|---|---|---|---|---|
| Resting heart rate | 60–100 (typical ~72) | bpm | Healthy adult | Guyton/WHO |
| Stroke volume | 60–80 | mL | Resting adult | Guyton |
| Cardiac output | ~5 | L/min | Resting adult | Guyton |
| Blood pressure | ~120/80 (normal <120/<80) | mmHg | Adult, seated | WHO |
| Blood volume | 4.5–5.5 | L | ~70 kg adult | Guyton |
| Red blood cells | 4.5–5.5×10⁶ | /µL | Adult, sex-dependent | Guyton |
| Haemoglobin | 120–160 | g/L | Adult, sex-dependent | WHO |
| RBC lifespan | ~120 | days | Human | Guyton |
| Platelets | 150,000–400,000 | /µL | Adult | Guyton |
| White blood cells | 4,000–11,000 | /µL | Adult | Guyton |
| Breathing rate | 12–20 | /min | Resting adult | Guyton |
| Tidal volume | ~500 | mL | Resting adult | Guyton |
| Vital capacity | 3–5 | L | Adult, size/sex dependent | Guyton |
| Alveoli count | ~300–500 million | count | Both lungs, estimate | Guyton |
| Alveolar surface area | 50–100 | m² | Estimate, teaching range | Guyton |
| O₂ saturation (SpO₂) | 95–100 | % | Healthy, sea level | WHO |
| Capillary diameter | 5–10 | µm | RBCs pass single-file | Guyton |

## 6. Human physiology — metabolic, renal, neural, thermal

| Quantity | Range | Unit | Context | Source |
|---|---|---|---|---|
| Core body temperature | 36.5–37.5 | °C | Healthy adult | Guyton |
| Basal metabolic rate | 1,200–1,800 | kcal/day | Adult, size/sex/age dependent | Guyton |
| Fasting blood glucose | 70–99 (3.9–5.5 mmol/L) | mg/dL | Healthy adult | WHO |
| GFR | ~90–120 | mL/min/1.73 m² | Healthy young adult | Guyton |
| Urine output | 0.8–2.0 | L/day | Typical hydration | Guyton |
| Neurons in human brain | ~86×10⁹ | count | Estimate (Azevedo et al.) | BioNumbers |
| Synapses in human brain | ~10¹⁴ order | count | Estimate | BioNumbers |
| Action potential peak | ~+30 (rest ~−70) | mV | Typical neuron | Guyton |
| Nerve conduction speed | 1–120 | m/s | Unmyelinated→myelinated | Guyton |
| Reflex arc time (knee jerk) | ~30–50 | ms | Order of magnitude | Guyton |
| Hearing range | 20–20,000 | Hz | Young healthy human | Guyton |
| Visible light range | ~380–740 | nm | Human vision | Campbell |
| Taste buds | 2,000–8,000 | count | Human tongue | Guyton |
| Bones in adult skeleton | 206 | count | Typical adult | Campbell |
| Muscles in human body | ~600 | count | Named muscles, approx. | Campbell |
| Skin surface area | ~1.5–2.0 | m² | Adult | Guyton |
| Sleep need (adult) | 7–9 | h | Typical recommendation | WHO |

## 7. Plants and photosynthesis

| Quantity | Range | Unit | Context | Source |
|---|---|---|---|---|
| Light compensation point | species-dependent | µmol photons/m²/s | Shown per preset species | Campbell |
| Stomata density | 100–300 | /mm² leaf | Typical leaf underside | Campbell |
| Transpiration share of water uptake | >90 | % | Most water lost, not used | Campbell |
| Xylem water column tension | up to ~−2 | MPa | Tall trees, order | Campbell |
| Seed germination temperature | species-dependent | °C | Per preset, never universal | Campbell |
| Global photosynthesis O₂ origin | ~50 | % from ocean phytoplankton | Teaching estimate | Campbell |
| Tallest trees | >100 (max ~116) | m | Coast redwood | Campbell |
| Oldest living trees | ~4,800+ | years | Bristlecone pine | Campbell |

## 8. Microbes and immunity

| Quantity | Range | Unit | Context | Source |
|---|---|---|---|---|
| *E. coli* doubling time | ~20 | min | Rich medium, 37 °C, lab | BioNumbers |
| Typical virus size | 20–300 | nm | Most viruses | Alberts |
| Bacterium size | 0.5–5 | µm | Typical range | Campbell |
| Human gut bacteria | ~10¹³–10¹⁴ order | count | Estimate, debated | BioNumbers |
| Antibody classes | 5 | count | IgG/IgA/IgM/IgE/IgD | Campbell |
| Herd-immunity threshold | 1 − 1/R₀ | fraction | Formula, tier B | Campbell |
| Measles R₀ | 12–18 | — | Highly contagious example | WHO |
| Influenza (seasonal) R₀ | ~1.3 | — | Typical estimate | WHO |
| Fever threshold | ≥38.0 | °C | Common definition | WHO |

## 9. Ecology and evolution parameters

| Quantity | Range | Unit | Context | Source |
|---|---|---|---|---|
| Trophic transfer efficiency | 5–20 (often ~10) | % | Lindeman efficiency varies | Campbell |
| Species–area exponent z | 0.2–0.35 | — | Island/mainland samples | Campbell |
| Q10 (metabolic rate) | 1.5–3 (often ~2) | — | Per 10 °C rise | Campbell |
| Atmospheric CO₂, pre-industrial | ~280 | ppm | ~1750 baseline | IPCC |
| Atmospheric CO₂, recent | ~420–430 | ppm | Dated yearly in-app | IPCC |
| Carbon in atmosphere | ~870 | Gt C | Order, updates yearly | IPCC |
| Carbon in deep ocean | ~37,000 | Gt C | Largest active reservoir | IPCC |
| Water residence, atmosphere | ~9 | days | Average | Campbell |
| Water residence, ocean | ~3,000 | years | Average | Campbell |
| Described species | ~2 million | count | Estimates of total far higher | Campbell |
| Background extinction rate | ~0.1–1 | E/MSY | Order of magnitude | Campbell |
| Cambrian explosion start | ~541 | Ma | Dated range in timeline | Campbell |
| Earth age | ~4.54 | Ga | Radiometric dating | Campbell |
| Life earliest evidence | ~3.5–3.8 | Ga | Debated, shown as range | Campbell |
| Human–chimp divergence | ~6–7 | Ma | Estimate range | Campbell |
| Heterozygosity loss per generation | 1/(2N) | fraction | Drift, ideal population | Campbell |

## 10. How values enter the app

1. This document is the review surface; the shipped JSON is generated
   from the same records (doc 08 §3) — no hand-copied second copy.
2. Each record: `id`, labels FA/EN, range/value, unit, context, source
   label, tier, rounding, reviewed date.
3. CI checks: no missing source/context/tier; units from the allowed
   list; ranges ordered (low < high); review date ≤ 24 months old.
4. Presets reference values by ID; changing a value here changes every
   screen that uses it, and the changelog names affected experiments.
5. "Tuned for learning" parameters (doc 07 §2) live in presets only,
   never in this document, and are labelled as such in UI.

## 11. Known debates we show honestly

- Human cell count and microbiome count: order-of-magnitude only.
- ATP yield per glucose: 30–32, shuttle-dependent, not a fixed 38.
- Brain neuron count: ~86 billion estimate, not 100 billion folklore.
- Species total: described ~2M vs. estimated several million — both shown.
- CO₂ "recent" value: always with its year; stale year = content bug.

## 12. Comparative biology (scale anchors)

| Quantity | Range / value | Unit | Context | Source |
|---|---|---|---|---|
| Blue whale mass | up to ~150 | tonnes | Largest known animal | Campbell |
| Hummingbird mass | 2–20 | g | Smallest birds | Campbell |
| Elephant gestation | ~22 | months | Longest land mammal | Campbell |
| Mouse gestation | ~20 | days | Lab mouse | Campbell |
| Human gestation | ~40 | weeks | From last menstrual period | Guyton |
| Giant sequoia height | up to ~95 | m | Massive, not tallest | Campbell |
| *E. coli* generation (lab) | ~20 | min | Rich medium (see §8) | BioNumbers |
| Fruit fly life cycle | ~10 | days | 25 °C, egg to adult | Campbell |
| Human lifespan (record) | ~122 | years | Verified maximum, dated | WHO |
| Typical human lifespan | 70–85 | years | Country-dependent, dated | WHO |

- Comparative values exist to anchor scale intuition; extremes are
  labelled "record/maximum", never presented as typical.

## 13. Measurement and units reference

| Conversion | Value | Note |
|---|---|---|
| 1 µm | 1,000 nm | Cell → molecule scale jump |
| 1 mm | 1,000 µm | Tissue → cell scale jump |
| 1 kcal | 4.184 kJ | Food energy; UI shows kcal + kJ |
| 1 mmHg | 0.133 kPa | Blood pressure stays mmHg in UI |
| Glucose mg/dL → mmol/L | ÷ 18 | Both shown in physiology screens |
| 1 Da | 1.66×10⁻²⁴ g | Molecular mass, advanced screens |
| Ma / Ga | million / billion years ago | Defined on first use (doc 07) |

- The app teaches SI and shows conversions; it never silently converts a
  user's exported data (doc 08 §5).

## 14. How a value gets challenged and fixed

1. Anyone can flag a value from its in-app detail card ("question this
   number") — locally stored note with the record ID.
2. Maintainer checks the source style in §1, updates range/context, bumps
   `reviewed`, and notes affected experiments in the changelog.
3. If a shipped value was wrong (not just imprecise), it is an S1 content
   bug (doc 10 §10) and the fix ships in the next patch, named plainly.

## 16. Values deliberately not taught as fixed

Some numbers are famous, wrong, or meaningless without context; Biovia
either omits them or teaches the correction explicitly:

| Folklore | Reality taught instead |
|---|---|
| "We use 10% of our brains" | Brain imaging shows activity throughout; myth named as myth |
| "38 ATP per glucose" | ~30–32, shuttle-dependent (§4) |
| "100 billion neurons" | ~86 billion estimate (§6) |
| "Blood is blue until air" | Blood is always red; veins look blue by light/skin optics |
| "Hair/nails grow after death" | Skin retracts; no growth |
| "Five senses" | More: balance, proprioception, temperature, pain… |
| "Evolution = progress ladder" | Branching tree; no goal (doc 07 §13) |
| "10% energy rule is exact" | 5–20% range (§9) |
| "Humans evolved from chimps" | Shared common ancestor ~6–7 Ma (§9) |

- Misconception entries are content, reviewed like values: each names
  the myth, the correction, and where in the catalog it is addressed.

## 17. Record-keeping checklist for editors

When adding or editing a value in this document, the editor confirms:

- [ ] Range given, or single value justified under §1 rule 2.
- [ ] Context (species/age/condition) written in the table row.
- [ ] Source label exists in the §1 table; no new label invented inline.
- [ ] Unit from the allowed list; conversion noted if dual units (§13).
- [ ] FA label checked against the glossary (doc 10 §3).
- [ ] Affected experiments listed in the changelog entry.
- [ ] `reviewed` date set to today in the generated data record.
- [ ] Rounding does not imply precision the source does not have.
- [ ] Medical-adjacent rows carry the typical-range wording (§1.5).
- [ ] Dated values (CO₂, lifespan records) carry their year.

Editors who cannot tick every box leave the value out and file a content
issue instead — a missing number is a gap, a wrong number is a lesson
taught incorrectly, and Biovia treats the second as far worse.

## 17. Acceptance criteria

- [ ] Every numeric claim in the 128 experiments traces to a record here
      or carries the "tuned for learning" label.
- [ ] No single-value record where biology varies (audit §1.2).
- [ ] Source labels resolve to §1 table; no invented citations.
- [ ] FA labels reviewed against glossary (doc 10 §3).
- [ ] Review dates all ≤ 24 months at release.
