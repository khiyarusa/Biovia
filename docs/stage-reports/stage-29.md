# Stage 29 — Missions, Learning Paths & Guided Discovery (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 29 — Missions, Learning Paths & Guided Discovery (Part B) |
| What changed | Mission authoring format/validator enforced in CI with 30 hand-authored launch missions across 3 paths (validates duplicate ids, path membership, known part/sim targets, answer checks/correctIndex, hint count, XP bounds); added Parent & teacher view toggle on Missions with read-only overall progress, per-path completion, badges, in-progress list and print-friendly CSS + Print summary action; added `missionLod` adaptive-density mapping (potato hides goal previews/path summary/in-progress list, low compacts cards and hides in-progress, medium+ full); wrapped Missions route in ErrorBoundary for recoverable error state; empty states for no badges/no in-progress; FA/EN copy. |
| Screenshots | `docs/screenshots/stage-29/missions-path.png`, `mission-active.png`, `badges-fa.png` |
| Tests | `npm run test`: 27 files, 154 passed, 0 failed, 0 skipped. Playwright missions suite: 3 passed (EN first mission with hints/badge/reload, FA first mission RTL, parent/teacher summary + print action). Lint, format, typecheck, validate (30 missions, 816 i18n keys parity), build, bundle (initial JS 105.6 KB gzip) pass. |
| Performance | DOM/SVG only; print CSS hides shell chrome. No 4x-throttle manual measurement for this stage. |
| Science added | No new science claims. |
| Not tested | 4x CPU-throttled manual walkthrough; actual printed page on paper; screen-reader spoken pass. |
| Blockers | Science reviewer open. |

## Manual walkthrough result

- Missions → path tabs → open "Find the heart" → select part + run activity → complete + badge → reload persists (Playwright E2E, both EN and FA RTL).
- Parent & teacher view shows 0/30 (0%) for a fresh profile and offers Print summary; learner view returns via toggle.
