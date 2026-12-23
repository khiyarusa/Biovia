# Stage 11 — DNA, RNA & Protein: Central Dogma Visualizer (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 11 — DNA, RNA & Protein (Part B) |
| What changed | Added Mutation lab tab: substitution/insertion/deletion with position + base controls, live classification (silent/missense/nonsense/frameshift), reference vs mutant protein chain, per-base before→after DNA display, plain-language explanation for each effect, Apply-to-DNA primary action updating builder + complement. Added protein fold toy tab: stylised 2D deterministic fold of a 13-residue demo chain, hydrophobic core vs hydrophilic outside, fold-amount slider + animated folding (instant under reduce motion), labelled `[Simplification]`/`[Illustrative]`, FA/EN names for all 20 amino acids. |
| Screenshots | `docs/screenshots/stage-11/dna-builder-en.png`, `dna-transcription-fa.png`, `dna-translation-en.png`, `dna-codon-table.png`, `mutation-lab-en.png`, `protein-fold-fa.png` |
| Tests | `npm run test`: 16 files, 82 passed, 0 failed, 0 skipped. Playwright DNA suite: 6 passed (incl. mutation classification/apply and fold toy animation). Lint, typecheck, validate (276 i18n keys parity), build, bundle: initial 92.7 KB gzip. |
| Performance | DOM/SVG only; initial JS 92.7 KB gzip. Reduce-motion skips animation. |
| Science added | Mutation effect definitions and standard genetic code `[Verified fact]` (OpenStax Biology 2e); simplified single-intron splicing `[Simplification]`; protein fold toy explicitly labelled stylised 2D `[Simplification]` `[Illustrative]` — not a real structure prediction. No medical advice. |
| Not tested | Human biology review; real 3D folding; browser screen-reader sweep across new tabs (buttons/selects labelled). |
| Blockers | Science reviewer open. |
