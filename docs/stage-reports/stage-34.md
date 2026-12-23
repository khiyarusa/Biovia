# Stage 34 — Content Pipeline, Offline Data & Search (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 34 — Content Pipeline, Offline Data & Search (Part A) |
| What changed | CI content validation already runs zod validators for every dataset; extended `scripts/validate-content.ts` with duplicate-id checks across atlas, organelles, species, tree nodes, fossils plus new 33-term hand-authored FA/EN glossary (definitions, examples, sources, honesty labels) validated by `glossarySchema`. Added global search accessible from the top bar (lazy-loaded so entry budget stays safe): indexes body parts, organelles, species, glossary terms and missions in FA and EN, normalises Persian variants (ي/ك, ZWNJ, diacritics), supports prefix/substring/Levenshtein and subsequence fuzzy matching, shows ranked results with type badges and opens the matching section; empty-search message with next step. Added Glossary view in Library. FA/EN copy. |
| Screenshots | `docs/screenshots/stage-34/search-fa.png`, `search-en.png`, `glossary.png` |
| Tests | `npm run test`: 31 files, 175 passed, 0 failed, 0 skipped. Playwright search suite: 3 passed (EN heart/DNA search + open result, FA قلب search + glossary RTL, glossary sourced terms + empty search next step). Lint, format, typecheck, validate (33 glossary terms, 946 i18n keys parity), build, bundle (initial JS 110.4 KB gzip; GlobalSearch 1.6 KB gzip) pass. |
| Performance | Search index built once lazily when Search opens; no network. No 4x-throttle manual measurement. |
| Science added | 33 hand-authored glossary terms with examples and sources (OpenStax Biology 2e; OpenStax Anatomy & Physiology 2e), labelled `[Verified fact]`/`[Simplification]`. |
| Not tested | 4x CPU-throttled manual walkthrough; screen-reader spoken pass; search of evolution/micro/plant datasets beyond the scoped five types. |
| Blockers | Science reviewer open. |

## Handoff

- Glossary lives in `src/content/glossary.ts`; search sources aggregate from existing content modules, so new species/parts/missions/terms appear automatically.
- TopBar Search is lazy-loaded to keep initial JS under the 120 KB gzip budget.
