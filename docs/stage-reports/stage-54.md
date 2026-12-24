# Stage 54 — DNA / RNA / Protein

## Stage evidence

| Field | Content |
|---|---|
| Stage | 54 — Central dogma visuals: helix, transcription bubble, translation ribosome/tRNA, folding glow |
| What changed | `DnaLab.tsx`: DNA helix shimmer + central-dogma badge + base-color legend, transcription bubble with unwinding strands and nascent mRNA strand around RNA polymerase, ribosome idle motion + halo and tRNA drop animation on the active codon, folded-protein glow. `styles.css`: transform/opacity-only keyframes with reduced-motion stop. FA/EN keys `dna.legend`, `dna.centralDogma`. New E2E guided path test in `tests/e2e/dna.spec.ts` (Build → Transcribe → Translate → Fold). Stage 54 screenshots expanded to every step in EN/FA. |
| Screenshots | `docs/screenshots/stage-54/` — home en/fa, body high en / potato fa, DNA build en + fa, transcribe en, translate fa, mutation lab en, protein fold fa |
| Tests | Full unit suite 39 files / 219 passed; lint, typecheck, format, validate, build, check:bundle pass; E2E in CI includes new central dogma guided path test |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: body high 0.8 fps (57,572 tris / 104 draws), potato 7.6 fps (14,540 tris / 26 draws). DCL 137 ms high / 502 ms potato. Entry 111.9 KB gzip, lazy 469.6 KB gzip |
| Science added | None new; existing sequences/codon table and simplification labels from earlier stages retained |
| Not tested | DNA visuals are SVG/DOM; no WebGL molecular scene; real 3D replication fork not built (visual is a transcription bubble approximation) |
| Blockers | None |

## Honesty notes

- The helix, transcription bubble and ribosome are `[Simplification]`
  diagrams (existing UI labels state this); sequence data shown is real
  symbolic sequence from the lab's DNA model.
- Animation is transform/opacity only and fully stopped under reduced motion.
- The guided path from DNA → mRNA → protein → fold is covered by E2E.
