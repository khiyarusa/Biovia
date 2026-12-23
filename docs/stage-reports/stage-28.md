# Stage 28 — Missions, Learning Paths & Guided Discovery (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 28 — Missions, Learning Paths & Guided Discovery (Part A) |
| What changed | Replaced the Missions placeholder with a working mission engine: three curated paths (Curious Kid, School, Deep Diver) with 30 hand-authored FA/EN missions (10 per path), objectives checked by app events through `src/lib/events.ts` (`select-part`, `run-sim`, `answer` with wrong-answer retry), 3-tier hints, mission completion/XP, five meaningful badges (first mission, half-way, one per completed path), streak-free progress, resume last mission, local persistence (`biovia:missions`, versioned, backup + recovery on corrupt/future storage), confirmed reset. Wired app-event emissions into body-atlas selection, evolution selection run and ecology logistic run; fixed route parsing so `#/missions` and `#/library` resolve to their own routes on reload. FA/EN copy. |
| Screenshots | `docs/screenshots/stage-28/missions-path.png`, `mission-active.png`, `badges-fa.png` |
| Tests | `npm run test`: 27 files, 152 passed, 0 failed, 0 skipped. Playwright missions suite: 2 passed (first mission EN with hints/badge/reload persistence; first mission FA RTL end-to-end). Lint, format, typecheck, validate (30 missions / 3 paths), build, bundle (initial JS 104.6 KB gzip) pass. |
| Performance | DOM/SVG only; mission data is small and static. No 4x-throttle manual measurement for this stage. |
| Science added | No new science claims; mission prompts reuse existing labelled content. |
| Not tested | 4x CPU-throttled manual walkthrough; screen-reader spoken pass; progress interaction from Explore live (runner path tested end-to-end, underlying event bus unit-tested). |
| Blockers | Science reviewer open. |

## Walkthrough note

1. Home → Missions (third home choice unchanged). Pick a path tab; each mission card shows progress and XP.
2. Open "Find the heart": press Select part, then Run activity; objectives tick through app events and the mission completes with XP. Hints reveal one tier at a time.
3. Back to path: XP, completed count and First mission badge update and survive reload. Reset asks for confirmation before clearing local progress.

Note: route parsing previously sent `#/missions` and `#/library` to Explore after reload; fixed in this stage so direct links and reload land on the right page.
