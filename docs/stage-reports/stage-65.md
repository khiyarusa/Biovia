# Stage 65 — Responsive & Input

## Stage evidence

| Field | Content |
|---|---|
| Stage | 65 — Phone→desktop layouts, bottom sheets, touch pinch, input parity, viewport matrix |
| What changed | `SceneEngine.ts`: two-pointer pinch-to-zoom (tracks active pointers, zooms by distance ratio, keeps single-pointer orbit/pan and tap picking). `Explore3D.tsx`: gesture hint now includes touch/pinch wording; FA/EN key `explore.touchHint`. `styles.css`: floating inspector and controls become bottom sheets on ≤640 px (full width, rounded top, bounded height), journey banner mobile sizing; touch-target token (44 px) retained on buttons/inputs. Stage 65 captures phone (390×844), tablet (768×1024) and desktop (1440×900) matrix in EN/FA. |
| Screenshots | `docs/screenshots/stage-65/` — common home/body en/fa, mobile home en dark, mobile body fa, mobile cell en, mobile tissue fa, tablet dna en, desktop micro fa |
| Tests | Full unit suite 45 files / 233 passed; lint, typecheck, format, validate, build, check:bundle pass; E2E in CI (layout canvas ≥75% desktop+mobile, keyboard, motion, a11y routes, visual-qa job) |
| Performance | Weak-device profiles (named): (1) Chromium headless SwiftShader software WebGL + 4× CPU throttle, 1280×800: high 0.7 fps (57,572 tris / 104 draws), potato 7.4 fps (14,540 tris / 26 draws), DCL 185/827 ms; (2) mobile 390×844 rendered in screenshot matrix; tablet 768×1024; desktop 1440×900. Entry 113.7 KB gzip, lazy 477.5 KB gzip |
| Science added | None |
| Not tested | Real phone/tablet touch hardware and pen input (pointer events simulated in code/tests, not on a physical device); real-GPU mobile fps (container software WebGL proxy only) |
| Blockers | None |

## Input parity

| Input | Supported paths |
|---|---|
| Touch | drag orbit, two-finger pinch zoom, tap pick; 44 px touch targets; bottom sheets |
| Mouse | drag orbit, Shift+drag pan, wheel zoom, click pick, hover/focus intent prefetch |
| Keyboard | focusable canvas (arrows orbit, +/− zoom), journey Tab/Enter, all panels/forms native buttons/inputs, visible focus |
| Pen | uses Pointer Events (same path as mouse/touch) — not hardware-tested |
| Gestures hint | plain FA/EN hint text under controls + canvas aria-label |

## Weak-device matrix

| Profile | Viewport | Tier | Result |
|---|---|---|---|
| SwiftShader + 4× CPU | 1280×800 | high | 0.7 fps (heavy DOF/bloom on software GL, container lower bound) |
| SwiftShader + 4× CPU | 1280×800 | potato | 7.4 fps, 14,540 tris / 26 draws |
| Phone layout | 390×844 | potato | screenshot matrix pass; canvas-dominant E2E ≥75% |
| Tablet layout | 768×1024 | high | screenshot captured |
| Desktop layout | 1440×900 | high | screenshot captured |
