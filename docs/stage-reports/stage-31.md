# Stage 31 — Quizzes, Assessment & Spaced Repetition (Part B — complete, harden & prove)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 31 — Quizzes, Assessment & Spaced Repetition (Part B) |
| What changed | Added SM-2-lite spaced repetition (`src/sim/srs.ts`: bounded ease 1.3–2.8, intervals 1–180 days, Again resets due to now with lapse, due queue, reviewed-today helper) and Flashcards tab in Library with reveal → confidence rating (Again/Hard/Good/Easy), due queue, empty caught-up state, explorer link, local persistence (`biovia:quiz`, versioned, backup + corrupt/future recovery, unknown ids dropped). Quiz results now save per-topic results and show persistent topic mastery, weak spots (<60%) with a recommended mission link to `#/missions`, and no-weak-spots message. Added `flashcardLod` tier caps for due queue (potato 5, low 10, medium 20, high 50); error boundary/Suspense/offline inherited from Library route; keyboard/SR-friendly buttons, aria-live card, progress labels. FA/EN copy. |
| Screenshots | `docs/screenshots/stage-31/quiz-feedback.png`, `quiz-results.png`, `flashcards-fa.png` |
| Tests | `npm run test`: 29 files, 165 passed, 0 failed, 0 skipped. Playwright quiz suite: 6 passed (quick quiz + explorer link, topic/timed exam, fa RTL, flashcard reveal/grade/reschedule + reload persistence, mastery/weak-spot recommendation, fa flashcards). Lint, format, typecheck, validate (315 questions, 873 i18n keys parity), build, bundle (initial JS 107.2 KB gzip; LibraryPage 14.2 KB gzip) pass. |
| Performance | DOM/SVG only; flashcard deck derived from lazy LibraryPage bank. No 4x-throttle manual measurement. |
| Science added | No new claims; scheduling is a labelled SM-2-lite simplification. |
| Not tested | 4x CPU-throttled manual walkthrough; screen-reader spoken pass; multi-day interval passage in real time (unit-tested with injected timestamps). |
| Blockers | Science reviewer open. |

## Walkthrough note

- Library → Flashcards: reveal a card, rate Good; the card leaves the current due queue and a new card appears; reload keeps the schedule. Empty state appears when a capped queue has no due cards.
- Finish a Quick 5 quiz: results show score, by-topic mastery from saved stats, weak spots with a recommended mission link when a topic is below 60%.
