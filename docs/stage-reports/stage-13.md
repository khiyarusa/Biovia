# Stage 13 — Genetics Lab: Inheritance, Punnett, Pedigree & Traits (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 13 — Genetics Lab (Part B) |
| What changed | Added pure pedigree model (`src/sim/pedigree.ts`): generation layout from parent links, Mendelian cross helper, genotype inference under autosomal recessive/dominant models (affected child with unaffected parents infers carrier parents), family-risk probability from inferred parent genotypes. Added Pedigree builder tab: generation SVG chart with clickable/keyboard people, shade affected toggle, add child of selected mother+father, add parents to selected person, reset, model selector, inferred genotype badges, family-risk explainer with explicit `[Not medical advice]` label and classroom-model disclaimer. FA/EN copy complete. |
| Screenshots | `docs/screenshots/stage-13/punnett-pea-en.png`, `trait-library-fa.png`, `breeding-sim-en.png`, `pedigree-builder-en.png`, `pedigree-builder-fa.png` |
| Tests | `npm run test`: 17 files, 91 passed, 0 failed, 0 skipped. Playwright genetics suite: 5 passed (incl. pedigree inference/child add/affected toggle/disclaimer). Lint, typecheck, validate (322 i18n keys parity), build, bundle pass. |
| Performance | DOM/SVG only; initial JS under 100 KB gzip. |
| Science added | Autosomal recessive/dominant pedigree inference is a simplified classroom model `[Simplification]`; family-risk numbers are model-based education labelled `[Not medical advice]`, no diagnosis or personal risk prediction. Source: OpenStax Biology 2e. |
| Not tested | Human science review; complex pedigrees with X-linked traits (linkage models other than the colour-blindness Punnett example). |
| Blockers | Science reviewer open. |
