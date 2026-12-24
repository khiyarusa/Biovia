# Stage 57 — Biology Depth I (Body / Organ / Tissue)

## Stage evidence

| Field | Content |
|---|---|
| Stage | 57 — Hand-authored depth expansion for atlas, organs and tissue glossary |
| What changed | `atlas.ts`: added sourced bilingual `expert` layers to the remaining 13 atlas parts (skin, skull, spine, ribcage, pelvis, femur, humerus, pectorals, biceps, abdominals, quadriceps, stomach, intestines) so all 18/18 atlas records now have plain sentence + "Tell me more" expert paragraph with honesty label and OpenStax Anatomy & Physiology 2e source (5 organs already had expert layers from Stage 50). `glossary.ts`: added 6 hand-authored tissue terms (tissue, epithelium, muscle tissue, nerve tissue, blood tissue, bone tissue) with FA/EN definitions, examples, sources — search and glossary pick them up automatically (39 terms total). New unit test asserts every atlas part has a sourced bilingual expert layer. |
| Screenshots | `docs/screenshots/stage-57/` — home en/fa, body high en / potato fa, cell en, dna fa |
| Tests | Full unit suite 40 files / 221 passed (new atlas expert test); lint, typecheck, format, validate, build, check:bundle pass; E2E in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.8 fps (57,572 tris / 104 draws), potato 7 fps (14,540 tris / 26 draws). DCL 152 ms high / 1,170 ms potato. Entry 111.9 KB gzip, lazy 473.4 KB gzip |
| Science added | 13 atlas expert paragraphs + 6 glossary tissue terms, both languages, each labelled + sourced to OpenStax Anatomy & Physiology 2e |
| Not tested | Content review by an independent human biologist (existing open blocker) |
| Blockers | Science review owner remains an open creator decision (logged in PROGRESS) |

## Validator output (record-backed counts)

`Content validation passed: 2 fixture entities, 18 atlas parts, 5 tissues, 3 guided tours, 12 organelles, 6 cell types, 19 tree nodes, 5 fossils, 5 misconception cards, 4 bacteria shapes, 8 bacteria structures, 5 virus cycle steps, 5 fungus lifecycle steps, 4 plant stages, 3 plant facts, 4 flower parts, 4 dispersal methods, 30 missions across 3 paths, 315 quiz questions, 4 scene presets, 39 glossary terms, 978 i18n keys with parity.`

- Atlas expert coverage: 18/18 (asserted by unit test).
- Glossary terms: 33 → 39 (+6 tissue terms, all bilingual + sourced).

## Honesty notes

- All new claims are `[Verified fact]` sourced to OpenStax Anatomy &
  Physiology 2e; Persian wording was written as terminology (e.g. بافت پوششی,
  بافت عصبی, ترابکول), not literal word-for-word translation.
- Expert depth remains hidden in the existing "Tell me more" `<details>`, so
  beginner surfaces stay clean.
