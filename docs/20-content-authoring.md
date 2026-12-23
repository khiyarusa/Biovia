# 20 — Content Authoring

## 1. Purpose

Biovia's value is its content: species, worlds, missions, explanations,
and the honest biology underneath. This document defines how content is
authored, structured, validated, reviewed, translated, versioned, and
shipped — so that quality is a pipeline property, not a hope.

Hard rule, learned from rushed projects: **counts are never inflated.**
"60 missions" means 60 hand-authored, playtested missions. Auto-generated
variants, recoloured duplicates, and stub entries do not count, are not
reported, and do not ship. If content is thin, we say so and ship less,
better.

## 2. Content types

| Type | Examples | Format |
|---|---|---|
| Species | frog, oak, yeast, mitochondrion | YAML + art assets |
| Habitat pieces | pond edge, burrow, shade tree | YAML + art |
| Worlds | templates, mission worlds, gallery | `.biovia` + metadata YAML |
| Missions | doc 18 anatomy | YAML referencing a world |
| Concepts | carrying capacity, predation | YAML glossary entries |
| Behaviour defaults | per-species rules | YAML parameters |
| UI strings | buttons, hints, feedback | i18n catalogues (doc 21) |
| Tutorials | first-run guided moments | YAML step scripts |
| Quiz items | Field Quiz sets | YAML |
| Art & audio | illustrations, icons, ambience | SVG/PNG/WebP, OGG |

All content lives in the repository under `content/`, reviewable in
pull requests. No content is fetched from a server at runtime in v1;
the app works fully offline with bundled packs.

## 3. Repository layout

```
content/
├── species/            # one file per species: frog.yaml
├── habitats/
├── concepts/           # glossary, fa+en
├── missions/           # foodwebs-b3-green-pond.yaml
├── worlds/             # .biovia files + .meta.yaml sidecars
├── quizzes/
├── tutorials/
├── strings/            # en.json, fa.json (doc 21)
├── art/                # source SVG + exported assets
├── audio/
└── packs/              # pack manifests (core, classroom, ...)
tools/content/          # validators, preview, pack builder
```

One file per content item: diffs stay readable, ownership stays clear,
merge conflicts stay rare. Generated indexes (`content/index.json`)
are build artefacts, never hand-edited.

## 4. Species schema (illustrative)

```yaml
id: species.frog.common
version: 3
names: { en: "Common frog", fa: "قورباغهٔ معمولی" }
role: predator            # producer|herbivore|predator|decomposer|...
habitats: [pond-edge, wetland]
diet: [species.fly, species.snail.small]
predators: [species.snake.grass, species.heron]
life:
  lifespan_days: [900, 1800]
  maturity_days: 365
  offspring: [200, 2000]        # eggs; survival handled by sim
  gestation_or_incubation_days: 14
needs:
  food_per_day: 0.8             # sim units, see unit registry
  water: required
  temperature_c: [4, 30]
traits:
  speed: { mean: 1.2, spread: 0.15, heritable: true }
  size_cm: { mean: 8, spread: 1.0, heritable: true }
behaviour: behaviour.amphibian-pond
facts:
  en: ["A frog drinks through its skin.", ...]
  fa: ["قورباغه از راه پوستش آب می‌نوشد.", ...]
simplifications:
  en: "Real frogs also eat worms and beetles; we model flies and snails."
  fa: "..."
art: { icon: art/species/frog.svg, stages: [egg, tadpole, froglet, adult] }
sources: ["Field guide / textbook reference, edition, page"]
review: { biology: "name, date", language_fa: "name, date" }
```

Rules: every numeric parameter cites a source or is marked
`sim_tuning: true` with a reason; ranges, not fake precision; units
from the registry (doc 19 §13); simplifications are mandatory and
shown to learners in the inspector (doc 17 §6).

## 5. Mission schema

As sketched in doc 18 §11, with these enforced requirements:

- Hook, prediction, goal, 5 hint rungs, explanation with misconception
  distractors, transfer task — all present, both languages.
- Concept tags: exactly one `concept_new`, ≤2 `concepts_reused`.
- Goal predicates reference existing species/series; sustain window set.
- At least two solution paths documented and verified by scripted
  simulation runs in CI (doc 22).
- Reading level target per age band; sentence length checked by lint.
- Estimated minutes from playtest data, not author guess, before release.

## 6. Authoring workflow

```
Idea → Outline review → Draft (fa or en first) → Biology review
     → Second-language writing → Playtest (≥5 learners)
     → Revise → Validation suite → Merge → Pack release
```

1. **Outline review** checks curriculum fit (doc 18 §3), one-new-idea
   rule, and that the simulation can honestly support the phenomenon.
   If the sim cannot model it truthfully, the mission waits for the
   sim — content never fakes a result with scripting.
2. **Drafting** in the author's stronger language; the other language
   is *written*, not machine-translated, by a fluent writer using the
   draft as a brief. Machine translation may assist a human; it never
   ships unreviewed.
3. **Biology review** by a qualified reviewer (teacher/biologist)
   checks facts, parameters, misconceptions, and simplifications.
4. **Playtest** per doc 18 §14; notes attach to the pull request.
5. **Validation** (§7) must pass; **merge** requires one content
   reviewer + green CI.

Roles can overlap in a small team, but biology review and language
review must not be the author alone. Reviewer names/dates live in the
content file (`review:` block) — accountability is part of the data.

## 7. Validation suite

`tools/content/validate` runs locally and in CI (doc 23), failing the
build on:

- Schema violations, unknown fields, duplicate IDs, broken references
  (species ↔ diet ↔ predators must be reciprocal or explicitly waived).
- Missing fa or en text, empty strings, untranslated placeholders,
  string length overflow risks for UI (doc 21).
- Numeric parameters outside plausible ranges per role; missing source
  or `sim_tuning` justification; unit-registry violations.
- Mission completeness (hints, misconceptions, transfer, solutions).
- Art: missing stages, oversized assets, non-SVG icons, contrast of
  icon on both themes, alt-text presence.
- Worlds: entity caps, seed present, goal predicates satisfiable in
  headless simulation within the mission's time budget.
- Glossary: every concept used in a mission has a fa+en entry with a
  beginner definition and an example.

Warnings (not failures) cover style: long sentences, passive voice
heuristics, repeated fact phrasing. Warnings are triaged, not ignored
forever; the warning count is reported per release.

## 8. Art and audio standards

- Illustration style: soft, rounded, clay-like, consistent palette;
  species recognisable by silhouette at 32 px. No photorealism, no
  scary close-ups for Sprout band.
- Every species: icon, in-world sprite(s) per life stage, inspector
  portrait. Vector source retained; exports sized for weak GPUs
  (texture atlas budget in doc 22 performance tests).
- Animation: 2–4 frame loops or procedural bob/sway; no heavy sprite
  sheets. Reduced-motion setting freezes ambient animation (doc 21).
- Audio: gentle ambience and soft UI sounds, loudness-normalised,
  every sound has a visual equivalent, mute is one tap and remembered.
  No voice acting in v1; TTS reads text (doc 18 §17).
- Licensing: only original or clearly licensed assets; licence file
  per asset in `content/art/LICENSES.md`; no scraped images, ever.

## 9. Content packs and versioning

- **Core pack** ships with the app: all strands' v1 missions, species,
  worlds. App updates deliver content updates; no separate store in v1.
- Pack manifest: `packId`, `version` (semver), `minAppVersion`,
  item list with hashes, total size. The app verifies hashes on load
  (doc 24) and refuses tampered packs with a friendly message.
- Content IDs are permanent. Renaming a species changes display names,
  never the ID; removed content leaves a tombstone so old worlds load
  with placeholders (doc 17 §15) instead of breaking.
- Deprecation: content can be marked `deprecated: true` with a
  replacement pointer; it remains loadable for one major version.

## 10. Localisation workflow

See doc 21 for i18n engineering. Content-side rules:

- fa and en are both first-class; neither is "the translation".
- Glossary (`content/concepts/`) is the terminology authority:
  e.g. carrying capacity = «ظرفیت برد» agreed once, used everywhere.
- Numbers, units, and examples localise (local species examples where
  biology allows: Caspian/Central Asian fauna alongside global ones,
  chosen with reviewers, not tokenism).
- String freeze 1 week before release; late strings need reviewer
  sign-off in both languages.

## 11. Community and teacher contributions (future-safe design)

Not in v1 runtime, but formats are designed for it: content is plain
YAML + files, validators are open, and a contribution guide can be
published without rework. Any future submission pipeline needs
moderation, child-safety, and licence review before launch (doc 24).
User-made worlds already share as files (doc 17 §16) with no platform.

## 12. Quality metrics per release

Reported honestly in release notes (doc 23):

- Missions by strand and age band, with playtest counts.
- Species with full life stages vs single-stage.
- Validation warnings outstanding and why.
- Known simplifications list (public, linked from About).
- Content defects found/fixed since last release.

## 13. Authoring tools

- `content preview`: renders a species/mission in a local preview page
  with both languages, RTL toggle, and dark theme.
- `content simulate <mission>`: headless runs of documented solution
  paths; reports goal success and timing.
- `content lint`: schema + style + i18n checks with fix suggestions.
- World editor is the app itself (doc 17); authors build mission
  worlds in Sandbox, then add metadata — no separate editor to learn.

Tools are for authors; they are not shipped in the learner app.

## 14. Acceptance criteria

1. Validator catches seeded defects in test fixtures (100% of fixture
   cases) and runs in ≤60 s on the full core pack in CI.
2. Every shipped mission/species has biology + language review records.
3. No shipped string exists in only one language.
4. Documented solution paths pass headless simulation in CI.
5. Release notes report true content counts by the §12 metrics.

## 15. Risks

| Risk | Mitigation |
|---|---|
| Content bottleneck delays launch | Strand-by-strand release; sandbox valuable alone |
| Biology errors embarrass trust | Independent review, sources, public simplifications |
| fa/en drift | Glossary authority, dual playtests, string freeze |
| Asset bloat on weak systems | Budgets + validator size checks |
| Author burnout on volume targets | Quality gates over counts; ship less, better |

## 16. Worked example: adding a species end-to-end

Adding the grass snake illustrates the full pipeline:

1. Outline: role (predator of frogs), strands served (B, C), art needs
   (adult + juvenile), parameters needing sources (diet, lifespan,
   temperature range, offspring).
2. Draft `content/species/grass-snake.yaml` with fa/en names and facts
   written natively in each language; simplifications stated
   ("We model frog-hunting only; real grass snakes also eat fish").
3. Reciprocity update: frog's `predators` list gains the snake; the
   validator fails the PR until both sides agree.
4. Art: icon silhouette check at 32 px, in-world sprite, portrait;
   licence entry added.
5. Biology review: diet and hibernation behaviour checked; a parameter
   without a source is either sourced or marked `sim_tuning` with reason.
6. Simulation check: snake survives in the pond template world for
   30 simulated days across 20 seeds without exterminating frogs in
   more than 10% of runs at default density — otherwise tuning changes,
   documented in the PR.
7. Mission impact: existing Food Webs missions re-run their solution
   paths in CI; a mission whose balance broke is retuned or the snake
   is excluded from that mission's palette, with the reason recorded.
8. Glossary: any new term ("hibernation" / «خواب زمستانی») added once,
   reused everywhere.
9. Merge with review records filled; release notes count it only now.

## 17. Content debt and pruning

- Quarterly content audit: species never used in missions or templates,
  facts duplicated across species, missions with high hint-rung-4 rates,
  strings that overflow in fa at 200% scale.
- Pruning is allowed and healthy: deprecated content follows §9
  tombstone rules so old worlds keep loading.
- Debt is tracked as issues labelled `content-debt` with the audit date;
  a release may ship with known debt, but not with unrecorded debt.
- Refactoring content (splitting a species, renaming display names)
  follows the same review path as new content.

## 18. Style guide (summary)

- Voice: warm, curious, precise; second person for instructions,
  third person for biology facts; no baby-talk for Explorer band.
- Sentences: one idea each; active voice; numbers with units always.
- Persian: standard written Persian with ZWNJ, agreed glossary terms,
  no Arabised or overly colloquial forms in instructional text;
  dialogue/hook text may be warmer but stays clear.
- English: international plain English; avoid idioms that block
  translation; define every scientific term at first use per mission.
- Humour: gentle, never at the learner's expense, never about death
  of an animal the learner named.
- Inclusive examples: names, family structures, and settings varied
  across both language versions; local fauna/flora examples chosen
  with reviewers for authenticity.
