# Stage 12 — Genetics Lab: Inheritance, Punnett, Pedigree & Traits (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 12 — Genetics Lab (Part A) |
| What changed | New Genetics lab section in Explore (`#/explore/genetics`); traits library (pea seed shape/color, ABO blood type with multiple alleles + codominance, simplified eye color with explicit polygenic warning, X-linked red-green colour blindness) with inheritance text, honesty labels and sources; pure genetics sim (`src/sim/genetics.ts`) for monohybrid and dihybrid Punnett squares, genotype/phenotype ratios, probability explanations; seeded breeding simulator with observed vs expected counts and chi-square-lite surprising/typical verdict; interactive FA/EN UI with trait picker, parent selectors, Punnett grids, ratio badges. |
| Screenshots | `docs/screenshots/stage-12/punnett-pea-en.png`, `trait-library-fa.png`, `breeding-sim-en.png` |
| Tests | `npm run test`: 17 files, 88 passed, 0 failed, 0 skipped. Playwright genetics suite: 4 passed (Punnett mono/di, blood type, breeding, FA RTL). Lint, typecheck, validate (303 i18n keys parity), build, bundle: initial 98.2 KB gzip. |
| Performance | Pure TS + DOM tables; initial JS 98.2 KB gzip. Seeded RNG deterministic. |
| Science added | Mendelian dominance for pea shape/colour, ABO multiple alleles/codominance, X-linked recessive inheritance `[Verified fact]` (OpenStax Biology 2e); eye colour classroom model explicitly `[Simplification]` with polygenic note; colour blindness labelled general education, no diagnosis. |
| Not tested | Human science review; real-world eye colour prediction (intentionally out of scope). |
| Blockers | Science reviewer open. |
