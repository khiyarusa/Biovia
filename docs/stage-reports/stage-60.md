# Stage 60 — Beginner Clarity

## Stage evidence

| Field | Content |
|---|---|
| Stage | 60 — Guided first success, progressive disclosure audit, state audit |
| What changed | New `src/features/onboarding/BeginnerJourney.tsx`: floating overlay banner guiding home → body → heart → cell → DNA with step chips, progress badge, Next/Back, dismiss/finish persisted in localStorage (`biovia:beginner-journey`), gentle rise/pulse motion stopped by reduced motion. `ExplorePage.tsx` wires steps to sections and passes `initialPart="heart"` on the heart step; `Explore3D.tsx` accepts `initialPart` and focuses/selects the part once loaded. New FA/EN `journey.*` keys. Added timed E2E `tests/e2e/beginner.spec.ts` (EN + FA, assert < 120 s each). Floating overlay keeps the 3D canvas ≥75% viewport. |
| Screenshots | `docs/screenshots/stage-60/` — home en/fa, body high en / potato fa, journey body en, journey heart fa, journey cell en, journey dna fa |
| Tests | Full unit suite 42 files / 226 passed; lint, typecheck, format, validate, build, check:bundle pass; E2E in CI includes new `beginner.spec.ts` (2 tests) + all previous suites |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 1.0 fps (57,572 tris / 104 draws), potato 10.1 fps (14,540 tris / 26 draws). DCL 146 ms high / 203 ms potato. Entry 113.0 KB gzip, lazy 477.0 KB gzip |
| Science added | None |
| Not tested | Human beginner usability session (scripted E2E is the proxy); mobile journey overlay manual visual check beyond screenshot matrix |
| Blockers | None |

## Progressive disclosure audit

| Surface | Finding | Action |
|---|---|---|
| Home | Exactly 3 choices (Explore / Missions / Library) | Unchanged; E2E guards count = 3 |
| Explore 3D | Advanced controls behind "More"; layer chips inside More | Verified; journey only exposes 4 plain steps |
| Atlas inspector | Plain sentence first; expert content behind "Tell me more" | Verified (Stage 50/57) |
| Cell / DNA labs | Organelle detail plain-first; "Tell me more" + molecular numbers in `<details>` | Verified (Stage 53/58) |
| Tissue lab | Function plain sentence; fact + sources visible | Acceptable; sources behind details |
| Missions / Quiz / Library | Advanced density/print/creator content already collapsible | Verified in earlier stages |

## Empty / loading / error / offline state audit

- Loading: scene loader has progress + skeleton; lazy route Suspense fallback shows skeleton.
- Error: WebGL failure shows 2D explanation + retry; route ErrorBoundary exists.
- Offline: offline banner present; service worker shell cached.
- Empty: search/quiz/freelab empty states from earlier stages remain; no new empty surface added.
