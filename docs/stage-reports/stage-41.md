# Stage 41 — Design System 2.0

## Stage evidence

| Field | Content |
|---|---|
| Stage | 41 — Design tokens, typography, color, elevation, themes |
| What changed | Added typed `src/design/tokens.ts` (color, typography, spacing, radius, elevation, motion, layout) synced to expanded `src/design/tokens.css`; rebuilt `src/design/components/index.tsx` on token classes (Button loading/disabled states, Badge, Panel/Dialog, Toggle switch, Tabs); tokenised honesty border colors and print styles in `src/styles.css` (no raw hex outside tokens.css); kit gallery shows loading/disabled/Badge states. |
| Screenshots | `docs/screenshots/stage-41/` — 9 PNGs incl. component kit light/dark × en/fa, home en/fa, body high/potato, body mobile en |
| Tests | `npm run test`: 35 files, 191 passed, 0 failed, 0 skipped; lint, format, typecheck, validate, build, check:bundle pass; E2E in CI |
| Performance | Weak profile SwiftShader + 4x CPU: high 1.7 fps / potato 2.9 fps; entry JS 111.4 KB gzip, CSS 3.7 KB gzip; DCL 140/302 ms |
| Science added | None |
| Not tested | Real GPU; screen-reader manual pass (automated axe runs in CI) |
| Blockers | None |

## Notes

- Contrast audit is automated in `tests/unit/designTokens.test.ts` (WCAG AA ≥ 4.5
  for text/bg, muted/bg, primary/primary-text in light and dark).
- CSS parity test enforces spacing/radius/motion values against the typed token module.
- Existing inline styles in some feature screens still use tokens where practical;
  full migration continues as each screen is touched in later stages.
