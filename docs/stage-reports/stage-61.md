# Stage 61 — FA/EN, RTL/LTR & Accessibility Hardening

## Stage evidence

| Field | Content |
|---|---|
| Stage | 61 — Full FA/EN + RTL audit, accessibility hardening, 3D text alternative, keyboard journey E2E |
| What changed | `Explore3D.tsx`: added SR-only 3D scene text alternative listing every visible part with plain name, function and scientific name (`data-testid="scene-text-alternative"`), FA/EN keys `explore.textAlt` / `explore.textAltIntro`. `tests/e2e/beginner.spec.ts`: added keyboard-only full journey test (home → body → heart → cell → DNA via Tab/Enter). `tests/e2e/a11y-routes.spec.ts`: axe route matrix extended to tissue, physiology and 3D explore body. `docs/a11y-v2.md`: contrast ratio table (computed WCAG luminance, all pairs ≥ 6.0), FA/EN + RTL audit table, tested accessibility checklist. |
| Screenshots | `docs/screenshots/stage-61/` — home en/fa, body high en / potato fa, cell en (light), dna fa (dark) |
| Tests | Full unit suite 42 files / 226 passed; lint, typecheck, format, validate (996 i18n keys parity), build, check:bundle pass; E2E in CI includes keyboard journey + extended axe routes + existing a11y/motion suites |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.6 fps, potato 5.8 fps (14,540 tris / 26 draws). DCL 234 ms high / 1,275 ms potato. Entry 113.1 KB gzip, lazy 477.1 KB gzip |
| Science added | None |
| Not tested | Screen-reader hardware pass (NVDA/VoiceOver) — axe + SR label/live-region checks used; real screen reader remains an honest gap |
| Blockers | None |

## Audit results

- Contrast: all audited light/dark pairs 6.02–16.38 (AA normal ≥4.5).
- i18n: 996 EN/FA keys, parity green; all new keys translated both ways.
- RTL: shell uses logical properties; journey banner mirrors in RTL; 3D label
  `left/top` is canvas projection coordinates and intentionally not mirrored
  (documented in `docs/a11y-v2.md`).
- 3D facts now have a text alternative list; WebGL-unavailable fallback still
  renders the 2D explanation with selectable parts.
- Reduced motion, high contrast, larger text, colorblind-safe palette remain
  covered by existing E2E + new physiology ambient check.
