# Stage 10 — DNA, RNA & Protein: Central Dogma Visualizer (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 10 — DNA, RNA & Protein (Part A) |
| What changed | New DNA & protein section inside Explore (`#/explore/dna`); pure molecular engine (`src/sim/dna.ts`): DNA base pairing A–T/C–G, complement strand, manual template validation, transcription T→U, simplified intron/exon splicing, full 64-codon table, translation with stop codon handling; DNA double-helix builder with click-to-cycle bases and auto-fill toggle (manual template rejects invalid pairs with an explicit message); transcription animation with moving polymerase, spliced/unspliced toggle and mRNA readout; translation animation with ribosome/tRNA anticodon highlight, amino-acid chain, stop-codon note; interactive codon table (three selects + result + all-64 grid). |
| Screenshots | `docs/screenshots/stage-10/dna-builder-en.png`, `dna-transcription-fa.png`, `dna-translation-en.png`, `dna-codon-table.png` |
| Tests | `npm run test`: 16 files, 82 passed, 0 failed, 0 skipped (11 new DNA/codon/mutation/fold unit tests). Playwright DNA suite: 4 passed. Lint, typecheck, validate (242 i18n keys parity), build, bundle: initial 89.9 KB gzip. |
| Performance | SVG + DOM lab, no WebGL; initial JS 89.9 KB gzip. |
| Science added | Base pairing, transcription and translation steps `[Verified fact]` (standard genetic code; OpenStax Biology 2e); intron/exon excision shown as a simplified 3-base intron region `[Simplification]`; default sequence is illustrative `[Illustrative]`. |
| Not tested | Real human review of Persian biology terminology; codon table accuracy spot-check only via tests for key codons and 64 entries present; animations on very low-end devices. |
| Blockers | Science reviewer open. |
