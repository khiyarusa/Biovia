# Stage 58 — Biology Depth II (Cell / Organelle / DNA)

## Stage evidence

| Field | Content |
|---|---|
| Stage | 58 — Hand-authored molecular depth, misconception cards, quiz hooks |
| What changed | New `src/content/molecular.ts`: 6 hand-authored bilingual molecular facts with ranged numbers labelled `[Estimate]` and sources (Alberts, NHGRI), validator `validateMolecularFacts` wired into `scripts/validate-content.ts`. `cells.ts`: added 4 common-error misconception cards (ribosomes lack membranes; ribosomes read mRNA not DNA directly; lysosomes do not make most ATP; mutations are not always harmful) — quiz bank auto-derives 4 new questions (315 → 319). `CellExplorer.tsx` and `DnaLab.tsx`: hidden "Numbers at this scale" `<details>` panels showing only relevant scale facts with honesty badges. FA/EN key `molecular.title`. New `tests/unit/molecular.test.ts`. |
| Screenshots | `docs/screenshots/stage-58/` — home en/fa, cell en, dna fa, body high en / potato fa |
| Tests | Full unit suite 41 files / 223 passed (new molecular test 2); lint, typecheck, format, validate, build, check:bundle pass; E2E in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.8 fps (57,572 tris / 104 draws), potato 8.4 fps (14,540 tris / 26 draws). DCL 142 ms high / 154 ms potato. Entry 112.0 KB gzip, lazy 475.3 KB gzip |
| Science added | 6 molecular facts + 4 misconception cards, both languages, labelled + sourced (Alberts et al. Molecular Biology of the Cell; NIH NHGRI; OpenStax Biology 2e) |
| Not tested | Human science review (open creator blocker); no new DNA sequence data invented (existing simplified lab DNA model retained) |
| Blockers | None new; science-review owner still open |

## Validator output (record-backed counts)

`Content validation passed: 2 fixture entities, 18 atlas parts, 5 tissues, 6 molecular facts, 3 guided tours, 12 organelles, 6 cell types, 19 tree nodes, 5 fossils, 5 misconception cards, 4 bacteria shapes, 8 bacteria structures, 5 virus cycle steps, 5 fungus lifecycle steps, 4 plant stages, 3 plant facts, 4 flower parts, 4 dispersal methods, 30 missions across 3 paths, 319 quiz questions, 4 scene presets, 39 glossary terms, 979 i18n keys with parity.`

## Sample records (quoted)

- `dna-width` — "A DNA double helix is about 2 nanometres wide." Range 1.8–2.2 nm, `[Estimate]`, Alberts et al.
- `human-genome` — "A human haploid genome is roughly 3.0 to 3.2 billion base pairs long." Range 3.0–3.2 billion bp, `[Estimate]`, NIH NHGRI.
- `standard-amino-acids` — "Proteins are built from 20 standard amino acids, joined in a chain by peptide bonds." `[Verified fact]`, Alberts et al.
- Misconception `dna-direct-protein` — "Ribosomes read DNA directly to build proteins." Corrected fact: ribosomes read mRNA copied from DNA during transcription. `[Verified fact]`, Alberts et al.

## Honesty notes

- Every numeric statement with uncertainty is a range with `[Estimate]`
  (validator rejects a ranged fact that is not labelled Estimate).
- No filler records were generated; the additions are hand-written and sourced.
- Depth stays behind `<details>` so beginner surfaces remain uncluttered.
