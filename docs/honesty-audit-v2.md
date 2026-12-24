# Biovia v2 Honesty Audit (Stage 59)

Date: 2026-12-24. Scope: whole app — content records, UI copy, quiz/mission counts,
sources, labels, no-medical-advice notices, and shipped-surface placeholder scan.

## Checked areas

| Area | Check performed | Result / fix |
|---|---|---|
| Content schemas | `npm run validate` across entities, atlas, tissues, molecular, organelles, evolution, micro, plants, ecology, missions, quiz, glossary | Pass; every claim record requires bilingual text, label and source |
| Atlas (18 parts) | Expert coverage + sources | 18/18 have plain + expert layers, labels and OpenStax sources |
| Tissues (5) | Function/fact bilingual + source | Pass; existing labels kept (muscle `[Simplification]`) |
| Molecular facts (6) | Ranged numbers must be `[Estimate]` | Pass; validator rejects ranged fact not labelled Estimate |
| Cell misconceptions (8) | New misconception cards auto-flow to quiz (`cell-myth-*`) | Quiz 315 → 319, all with explanation + source |
| Quiz bank | Count backed by records, unique ids, topic minimums | 319 unique questions ≥ 300; validator passes |
| Missions | Count backed by records | 30 missions across 3 paths |
| Glossary | Bilingual definitions/examples/sources | 39 → 51 terms (+12 across genetics, physiology, micro, ecology, evolution, plants) |
| i18n FA/EN | Key parity + honesty labels | 979 keys, parity test green; no `coming soon` / `lorem ipsum` / `TBD` strings |
| Shipped surfaces | grep for TODO/FIXME/placeholder/stub/lorem/fake in `src/content`, `src/features`, `src/app`, `src/i18n` | Only legitimate UI keys (`missions.todo` = "To do", `search.placeholder`) and "no fake accuracy" comments; no stubs or dead content shipped |
| Medical advice | Not-medical-advice notices preserved in physiology/immune/BP content | Present; no diagnosis/treatment content added |
| Inflated counts | Hardcoded question/term counts in shipped UI | None found; counts read from record arrays (`QUESTION_BANK.length`, etc.) |
| New audit test | `tests/unit/honestyAudit.test.ts` | Guards placeholder copy, source presence, unique quiz ids, minimum counts |

## Removals / fixes

- No inflated count or stub was found in shipped app surfaces; no records were deleted.
- Fixed an audit-test field name (`explanation`) during authoring; no content removed.
- Added guardrails so future unsourced/ranged-unlabelled facts fail CI.

## Remaining honest gaps

- Independent human biologist review has not been performed (open creator decision).
- Visual scenes at SVG/DOM scales remain stylised `[Illustrative]` / `[Simplification]`
  diagrams, not measured scientific renderings.
- Desktop installers remain unbuilt/unsigned from Stage 38–39 blocker.
