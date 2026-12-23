# 10 — Internationalisation, Accessibility & QA

> Deep specification for Biovia in Persian (FA, RTL) and English (EN, LTR),
> accessible to every learner, and tested like it matters.
> Companions: `08-data-ui-polish.md`, `13-interaction-visual-language.md`.

## 1. Languages and direction

- Launch languages: Persian (fa-IR) and English (en). Architecture must
  allow a third language without code changes: all strings externalised,
  no concatenated sentences, no text baked into images.
- Persian UI is fully RTL: layout mirrors, navigation flips, sliders fill
  right-to-left. Exceptions that never mirror: charts (time flows
  left→right by scientific convention, axis labels in FA), DNA sequences
  (5′→3′ left→right), chemical/biological notation, code-like IDs
  (EXP-073), and media playback progress.
- Directional icons (back arrow, "next") mirror; symmetric or scientific
  icons (play triangle in media context, magnifier) follow platform
  convention and are reviewed case by case in the icon set.
- Mixed-direction text (FA sentence containing "DNA" or a Latin species
  name) uses proper bidi isolation (`<bdi>` / unicode isolates) — tested
  with fixture strings, because bidi bugs are where FA UIs usually break.

## 2. Typography and numerals

- FA font: a clean, highly legible Persian sans (e.g. Vazirmatn class),
  subset and bundled; EN font metric-compatible in x-height so mixed
  lines don't jump.
- Line-height FA = EN + 0.15; letter-spacing always 0 for FA (joined
  script); no faux-bold synthesis — real weights bundled.
- Numerals: FA UI defaults to Persian digits (۱۲۳) for counts and prose;
  scientific notation, axis tick labels in dense charts, and IDs keep
  Latin digits. User setting can force Latin digits everywhere (doc 08).
- Decimal separator: FA uses ٫ (U+066B) in prose; CSV export always `.`
  (doc 08 §5) and the export dialog states this.
- Units: SI symbols stay Latin (µm, mmHg, bpm) with FA label beside them
  on first use per screen: «میکرومتر (µm)».

## 3. Translation workflow and glossary

- One glossary, one term per concept, FA↔EN, reviewed by a biology-literate
  Persian speaker. Core entries (extend in the glossary file, not ad hoc):

| EN | FA | Note |
|---|---|---|
| cell | سلول | |
| nucleus | هسته | |
| mitochondria | میتوکندری | plural usage checked |
| chromosome | کروموزوم | |
| gene / allele | ژن / الل | |
| natural selection | گزینش طبیعی | not «انتخاب طبیعی» — pick one, everywhere |
| genetic drift | رانش ژنتیکی | |
| carrying capacity | ظرفیت برد | |
| predator / prey | شکارچی / شکار | |
| ecosystem | بوم‌سازگان | اکوسیستم acceptable in prose, one choice |
| photosynthesis | فتوسنتز | |
| respiration (cellular) | تنفس سلولی | vs. breathing: تنفس |
| mutation | جهش | |
| species | گونه | |
| extinction | انقراض | |
| homeostasis | هم‌ایستایی | هومئوستازی in advanced text |
| enzyme | آنزیم | |
| protein | پروتئین | |
| habitat | زیستگاه | |
| population | جمعیت | |
| trait | صفت | |

- Strings use ICU MessageFormat: plurals (FA has simpler plural rules than
  EN — still use the mechanism), gender-free phrasing, placeholder order
  free per language.
- No string concatenation for sentences; translators get full sentences
  with context notes and screenshots for ambiguous UI text.
- Untranslated string = build warning; shipping with fallback EN inside FA
  UI requires explicit sign-off and a visible list in release notes.
- Scientific (Latin) names are never translated or transliterated in data;
  FA common names are additional fields, shown first in FA UI.

## 4. Localisation beyond words

- Dates: FA UI shows Jalali calendar for user-facing dates (saved runs),
  with Gregorian available in details; EN shows Gregorian. Internal
  storage is ISO 8601 UTC always.
- Sorting: FA collation for FA lists (species, glossary); search matches
  with/without ZWNJ and Arabic/Persian letter variants (ی/ي, ک/ك) —
  normalisation tested with fixtures.
- Keyboard: FA input fields accept Persian keyboard layout naturally;
  numeric fields accept both digit sets and normalise.
- Examples and names in missions are culturally neutral or localised;
  no idiom-dependent quiz questions.

## 5. Accessibility standard

Target: WCAG 2.2 AA for all screens; AAA contrast for body text where
the palette allows. Accessibility is a release gate, not a backlog item.

### 5.1 Vision

- Contrast: text ≥ 4.5:1, large text/UI components ≥ 3:1, checked in both
  themes and on canvas overlays.
- Colour is never the only channel: series differ by line style too,
  out-of-range values get markers, correct/incorrect quiz states get
  icons + words.
- Colourblind-safe categorical palette (doc 13), verified under
  deuteranopia/protanopia/tritanopia simulation for every chart type.
- Text scales to 200% without loss of content or horizontal scroll;
  canvas labels scale with the text-size setting.
- No information conveyed by animation alone; every animated change has a
  static end-state and a text equivalent (event log).

### 5.2 Motor

- Touch targets ≥ 44×44 px; slider alternatives: paired numeric input and
  step buttons, so no task requires precise dragging.
- Full keyboard operation: logical tab order (mirrored correctly in RTL),
  visible focus ring, ESC closes sheets, arrow keys adjust sliders,
  shortcuts listed in a help dialog and never single-letter-only.
- No time-limited interactions without an extend/off option (quiz timers
  are optional and off by default).
- Drag-and-drop (food web, cell building) always has a tap-to-select,
  tap-to-place alternative.

### 5.3 Hearing

- No audio-only information; optional sounds have visual equivalents;
  any future narration ships with captions/transcripts in FA and EN.

### 5.4 Cognitive

- Consistent layout and naming across modes; one primary action per
  screen; plain language (doc 08 §12) in both languages.
- Undo for destructive actions; confirmations state consequences plainly.
- Progress and place are always visible ("Experiment 3 of 5 in this
  mission"); no surprise navigation or auto-advance.

## 6. Screen-reader and assistive-tech specifics

- Semantic structure: headings, landmarks, lists, labelled controls;
  canvas scenes get `role="img"` with a generated text summary plus a
  data-table alternative for charts (doc 08 §6.10).
- Live regions announce sim milestones ("Predator population peaked"),
  throttled to meaningful events, never per-frame values.
- Sliders expose name, value, unit, and typical range via aria attributes
  in the UI language.
- Tested with: NVDA + Chrome (Windows), VoiceOver (iOS/macOS), TalkBack
  (Android) — including FA voice where available; FA screen-reader
  quirks logged as known issues with workarounds, not ignored.

## 7. Motion and sensory settings

- `prefers-reduced-motion` honoured: no parallax, no auto-playing
  decorative animation, sims still run (motion is the content) but camera
  moves and celebrations become fades.
- Flashing: nothing flashes > 3 times/second, ever (seizure safety).
- Background patterns behind text are banned; canvas scenes keep UI
  panels on solid token surfaces.

## 8. QA strategy — layers

| Layer | What | Where |
|---|---|---|
| Unit | Models, solvers, migrations, i18n formatting | CI, every PR |
| Property/fuzz | Parameter sweeps, no NaN/negative populations | CI nightly |
| Snapshot | 20 core screens × FA/EN × light/dark | CI, diff-reviewed |
| E2E | First-run path, save/restore, export/import | CI + pre-release |
| A11y automated | axe-core on all routes | CI, zero critical |
| A11y manual | Keyboard pass, SR pass, 200% zoom | Pre-release checklist |
| Device | Weak Android, old Windows laptop, typical phone | Pre-release, logged |
| Beginner | Zero-knowledge tester, 5-min first success | Each release |
| Content | Reference values, glossary, honesty tiers | Reviewer sign-off |

## 9. Test data and fixtures

- Golden fixtures: Hardy–Weinberg χ² values, logistic analytic solution,
  drift variance band, trophic levels of fixture webs, FA bidi strings,
  Jalali date conversions, digit normalisation cases.
- Fixtures are hand-verified once and then frozen; changing a fixture
  requires explaining why the old expectation was wrong.
- Saved-run fixtures for every historical schema version (doc 08 §4.4).

## 10. Bug severity and release gates

| Severity | Definition | Gate |
|---|---|---|
| S1 | Data loss, crash on launch, wrong science taught | Blocks release |
| S2 | Broken experiment, a11y blocker, FA layout breakage | Blocks release |
| S3 | Visual glitch, minor copy issue | Fix or explicit waiver |
| S4 | Enhancement | Backlog |

- "Wrong science" is S1 by design: a mislabelled axis or an invented
  number presented as real is worse than a crash.
- Release checklist: budgets (doc 09), snapshot diffs reviewed, a11y
  passes signed, beginner test done, reference-data review dates checked,
  FA/EN string completeness 100% or waived in writing.

## 11. Content QA (the part most apps skip)

- Every experiment (doc 11) has: learning goal, honesty tier, parameter
  ranges traced to doc 12 or marked "tuned for learning", FA+EN copy
  reviewed, and a "what could mislead here" note written by the author.
- Reference values carry source + review date (doc 08 §3); stale values
  (> 24 months unreviewed) are flagged automatically.
- Quiz questions reviewed for single defensible answer; distractors based
  on real misconceptions, listed in the question metadata.

## 12. RTL layout rules (concrete)

- Use logical CSS properties (`margin-inline-start`, `inset-inline-end`,
  `text-align: start`) everywhere; physical left/right only inside
  canvas/chart code with a comment saying why.
- Flex/grid direction follows `dir`; manual `row-reverse` hacks are
  banned — if it needs reversing by hand, the markup order is wrong.
- Sliders: FA fill grows from the right, thumb value bubble mirrors,
  min/max labels swap sides; the numeric input stays LTR for digits.
- Progress/mission segments fill from the inline-start side (right in FA).
- Carousels/pagers swipe direction mirrors; page dots order mirrors.
- Charts stay LTR internally (doc 10 §1) but their surrounding card,
  legend order, and tooltip text follow UI direction.
- Icons with inherent direction (back, forward, undo/redo, trend arrows)
  mirror; icons depicting physical objects (microscope, leaf, heart) do
  not. The icon set carries a `mirrorInRtl` flag per icon.
- Screenshot tests include one deliberately nasty screen: FA UI + Latin
  species name + number with unit + EXP id, all in one line.

## 13. Persian copy style guide

- Register: clear, friendly, semi-formal written Persian; not slang, not
  bureaucratic. Short sentences, active voice.
- ZWNJ (نیم‌فاصله) used correctly: «می‌شود»، «کتاب‌ها»، «به‌صورت» —
  linted with a wordlist; missing ZWNJ is a copy bug (S3).
- Arabic-script variants normalised to Persian ی/ک in all shipped text.
- English terms kept only where Persian has no settled equivalent, given
  in parentheses on first use: «هم‌ایستایی (homeostasis)».
- Numbers in prose: Persian digits, thousands separator ٬, decimal ٫.
- Avoid literal translations of English idioms; rewrite the idea.
- Every FA string reviewed by a second Persian speaker before release;
  machine translation may draft, never ship unreviewed.

## 14. English copy style guide

- Plain international English; no US/UK-specific idioms or units.
- Sentence case for headings and buttons; scientific names italicised
  with genus capitalised (*Homo sapiens*).
- SI units throughout; "billion" avoided in favour of ×10⁹ or "thousand
  million" where ambiguity could bite (deep-time dates use Ma/Ga).

## 15. Accessibility test scripts (run verbatim pre-release)

1. **Keyboard only:** launch → start EXP-073 → change r and K → run →
   read event log → save → find it in library. No mouse, focus always
   visible, ≤ 40 tab stops total.
2. **Screen reader:** same path with NVDA/VoiceOver; chart summary and
   honesty tier must be announced without hunting.
3. **200% zoom:** home, experiment, library, settings — no clipped text,
   no horizontal scroll, targets still ≥ 44 px.
4. **Colourblind simulation:** all chart types + quiz states under three
   simulations; pass = meaning survives without colour.
5. **Reduced motion:** enable OS setting; celebrations/camera moves off,
   sim still runs, nothing essential disappears.
6. **FA + TalkBack/VoiceOver:** core path in Persian; log quirks honestly.

Each script records: tester, device, OS/AT versions, date, pass/fail,
issues filed. Scripts live in-repo and change only via review.

## 16. QA environments and data

- Environments: dev build (fixtures + debug overlay), release candidate
  (production data), store build (smoke only).
- Debug overlay (dev only): FPS, quality tier, honesty tier of current
  screen, string-key viewer for translators, RTL toggle, pseudo-locale
  (expanded accented strings) to catch truncation before translation.
- Pseudo-locale run is part of CI snapshot set: any clipped pseudo-string
  predicts a clipped FA/EN string later.

## 17. Regression discipline

- Every S1/S2 bug gets a regression test or a written reason it cannot
  have one (e.g. hardware-specific), linked from the fix.
- Flaky tests are quarantined within 48 h with an owner; a quarantined
  test still runs nightly and its failure is visible, not silent.
- Snapshot diffs are reviewed by a human who did not make the change;
  bulk-accepting diffs is banned.

## 18. Third-language readiness

- Adding a language = new string bundle + glossary column + font subset
  + snapshot set; zero code changes is the test of the architecture.
- Locale data (dates, numbers, collation) comes from platform ICU, never
  hand-rolled tables.
- RTL readiness is already proven by FA; a second RTL language (e.g.
  Arabic) must reuse the same layout with only strings/fonts changed —
  verified once with a pseudo-RTL bundle before claiming support.

## 19. Acceptance criteria

- [ ] FA and EN complete, RTL verified screen-by-screen, bidi fixtures pass.
- [ ] WCAG 2.2 AA audit: zero critical/serious issues open.
- [ ] Keyboard-only completion of the five-screen beginner path.
- [ ] Screen-reader pass on home, one experiment, one chart, library.
- [ ] All QA layers in §8 green or waived in writing for the release.
- [ ] Zero-knowledge tester (FA) and (EN) each reach first success ≤ 5 min.
