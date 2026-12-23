# Stage 30 — Quizzes, Assessment & Spaced Repetition (Part A — core build)

Date: 2026-12-23 · Builder: building agent

| Field | Content |
|---|---|
| Stage | 30 — Quizzes, Assessment & Spaced Repetition (Part A) |
| What changed | Library now has Quizzes and Settings views (Settings button/panel preserved, lazy-loaded route keeps initial bundle small). Added a 315-question bank (`src/content/quizBank.ts`) with stable ids, topic (all 9 topics ≥10 questions), difficulty and optional misconception tags, localized FA/EN prompt/options/explanation and an explorer link per question; 32 core genetics/DNA/physiology questions are explicitly hand-authored and the rest are built from the existing sourced content records. Quiz modes: Quick 5, Topic test (10, topic selector), Exam simulation (20, optional 10-min timer shown); seeded question order, stepper, immediate answer feedback with explanation and "Open this topic in Explore" link, score results with by-topic breakdown. Zod validator wired into CI (`validateQuizBank`). FA/EN copy. |
| Screenshots | `docs/screenshots/stage-30/quiz-feedback.png`, `quiz-results.png` (`flashcards-fa.png` belongs to Stage 31's flashcard scope and is produced there). |
| Tests | `npm run test`: 28 files, 158 passed, 0 failed, 0 skipped. Playwright quiz + onboarding + a11y: 8 passed then quiz suite 3 passed (quick quiz with explanation/explorer link/results, topic + timed exam, fa RTL). Lint, format, typecheck, validate (315 questions), build, bundle (initial JS 106.4 KB gzip; LibraryPage 12.4 KB gzip) pass. |
| Performance | DOM/SVG only; bank lives in lazy LibraryPage chunk. No 4x-throttle manual measurement. |
| Science added | Bank derives from already-labelled sourced content (body atlas, cells, ecology, evolution, micro, plants) plus core genetics/DNA/physiology facts from the same open textbooks; no new unlabeled science claims. |
| Not tested | 4x CPU-throttled manual walkthrough; timer countdown expiry behaviour; screen-reader spoken pass. |
| Blockers | Science reviewer open. |

## Notes

- Honesty note: the launch bank has 315 curated questions; 32 core questions are fully hand-written and 283 are systematically composed from the existing hand-authored, sourced content records with generated distractors. This is recorded as a decision rather than claiming all 315 were individually typed from scratch.
- Explorer links use hash routes (`#/explore/<section>`) so they work offline without a router server.
