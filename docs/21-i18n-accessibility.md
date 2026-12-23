# 21 — Internationalisation & Accessibility

## 1. Purpose

Biovia is Persian and English from the first commit — not English with
a translation bolted on — and usable by learners with different eyes,
ears, hands, reading levels, and devices. This document specifies
localisation (i18n) and accessibility (a11y) as engineering
requirements with tests, not aspirations.

Target: WCAG 2.2 AA for all UI surfaces; the simulation canvas meets
AA via equivalent list/table views (§7). Both languages pass the same
acceptance bar; a feature that works only in English is not done.

## 2. Languages and locales

| Locale | Direction | Status |
|---|---|---|
| `fa-IR` Persian | RTL | First-class, launch |
| `en` English | LTR | First-class, launch |
| Future locales | — | Architecture-ready, content-gated |

- Language is chosen on first run (big, bilingual picker — each
  language named in itself: «فارسی» / "English"), changeable anytime in
  Settings without restart, and remembered per local profile.
- UI language, content language, and number format are one setting by
  default, separable in Advanced (e.g., English UI, Persian digits).
- No language is ever detected-and-forced from IP or account; there
  are no accounts. OS locale only pre-selects the picker highlight.

## 3. String management

- All user-visible strings live in catalogues (`content/strings/`),
  keyed semantically: `mission.foodwebs_b3.hook`, never by English text.
- No string concatenation for sentences. Interpolation uses named
  placeholders with plural/gender-aware message format (ICU
  MessageFormat), e.g. `{count, plural, one {# frog} other {# frogs}}`
  and the Persian equivalent written by a fluent author.
- Plurals follow CLDR rules per locale; Persian plural handling is
  tested explicitly, not assumed English-shaped.
- Dates/times: simulated time ("Day 3, morning") localised; real dates
  use locale calendars where appropriate (Jalali for fa-IR display,
  Gregorian in exported filenames for sortability — doc 19 §10).
- Numbers: locale digits optional for fa (۰۱۲۳ vs 0123) as a user
  setting, defaulting to Persian digits in fa UI; CSV export always
  uses ASCII digits and `.` decimal (doc 19 §9).
- Units: metric everywhere, localised labels; no imperial conversion
  layer in v1.
- Missing-string behaviour in production: fall back to the other
  language with a discreet marker, log locally, never show a raw key
  to a child. CI fails on missing keys (doc 20 §7), so this is a
  safety net, not a workflow.

## 4. RTL engineering

- Layout uses logical properties (`margin-inline-start`, `inset-inline`)
  exclusively; physical left/right in UI code is a lint error.
- Mirroring: navigation, panels, palette/inspector swap sides,
  progress bars, timeline direction, and back/forward icons mirror.
- Non-mirroring: world canvas coordinates, charts' time axis direction
  follows locale convention and is labelled either way, media controls
  (play triangle), clocks, and mathematical notation stay stable.
- Icons with inherent direction (undo arrow, "next") mirror; icons
  without (frog, sun) do not. The icon set documents each choice.
- Mixed-direction text (Persian sentence containing "DNA" or a number)
  uses bidi isolation; test fixtures cover known trap cases.
- Persian typography: bundled open-licensed font with proper shaping
  (e.g. Vazirmatn), line-height ≥1.8 for body fa text, no fake bold,
  ZWNJ preserved in authored strings and checked by lint.
- English typography: bundled rounded sans matching the clay-like UI;
  system-font fallback stack documented and tested.

## 5. Text quality

- Plain language: short sentences, everyday words first, scientific
  term introduced after experience (doc 18 §2). Reading-level targets
  per age band, checked in both languages by human reviewers —
  automated scores are advisory only for Persian.
- Every concept term comes from the glossary (doc 20 §10); synonyms in
  UI copy are a review defect.
- Error/empty-state copy follows doc 17 §18 tone rules in both languages.
- Text expansion budget: UI must survive +40% string length without
  truncation of primary actions; truncation, where unavoidable, is
  ellipsis + full text on focus/hover, never silent clipping.

## 6. Visual accessibility

- Contrast: text ≥4.5:1 (≥3:1 large text), UI components and chart
  lines ≥3:1 against adjacent colours, verified by automated checks
  on design tokens for light and dark themes.
- Colour is never the only signal: species/series get pattern, shape,
  or label in addition to colour (docs 17, 19); status uses icon+text.
- Colourblind-safe categorical palette (Okabe–Ito derived), tested
  under deuteranopia/protanopia/tritanopia simulation in CI snapshots.
- Text scaling: UI respects OS text size and an in-app 100–200% scale;
  layout reflows, canvas remains usable, no horizontal scrolling of
  chrome at 200%.
- Dark theme and high-contrast theme are first-class token sets, not
  inversions; world art has dark-theme variants where legibility needs.
- Motion: `prefers-reduced-motion` and in-app Calm Mode reduce
  ambient animation, camera easing, and particle effects; no flashing
  content above WCAG thresholds, ever; simulation speed is user-set.
- Focus visible: 2 px outline + offset on every interactive element,
  in both themes, never removed without replacement.

## 7. Canvas accessibility

The living world is the hardest surface; equivalence is provided, not
excused:

- **List view toggle:** every entity in the world as a navigable,
  sortable list (species, state, health) with the same actions as
  canvas selection. Screen-reader and keyboard users get full parity
  of *decisions*, even if the experience differs.
- **Keyboard builder:** palette → canvas cursor (arrow keys, grid
  snap announced) → place/inspect with Enter; full shortcut map in
  Help, localised, remappable in v1.1 (fixed but documented in v1).
- **Announcements:** polite live-region summaries of major events
  ("A fox caught a rabbit", "Day 4 begins"), rate-limited and
  summarised, with verbosity setting (Quiet / Normal / Detailed).
  The event log (doc 19 §3.2) is the full text record.
- **Data equivalence:** charts have tables and summary sentences
  (doc 19 §9); food-web lens has a text adjacency list.
- **Target size:** ≥40×40 px primary targets (WCAG 2.2 AA 24 px is
  the floor; children need more); canvas entity picking uses generous
  hit radii with nearest-entity disambiguation list on overlap.

## 8. Motor, cognitive, and reading accessibility

- No action requires drag precision, multi-touch, timing, or
  simultaneous keys. Drag always has a tap-tap alternative.
- Undo everywhere (doc 17 §14) is an accessibility feature: mistakes
  are cheap for everyone.
- Consistent layout: same buttons in same places across modes;
  home is always one tap; back behaviour is predictable and labelled.
- Reading support: read-aloud (platform TTS) for mission text, facts,
  and journal; adjustable speech rate; text highlighting follows
  speech where the platform supports it.
- Dyslexia-friendly options: increased letter/word spacing toggle,
  left/right alignment follows language (never justified body text),
  no italics for long passages in either script.
- Cognitive load: max 3 primary choices on home, 7 controls per panel
  (doc 17 §4), progressive disclosure, plain-language everything.
- Calm Mode: reduces disasters, death framing, sound, and motion
  (doc 18 §12); available to all, no stigma, no locked content.

## 9. Hearing accessibility

- Every sound has a visual equivalent (icon flash, caption chip, or
  log entry). No information is audio-only.
- Captions for any future narrated media; transcripts in Help.
- Volume controls separate: ambience, effects, voice/TTS; mono option.

## 10. Input and platform

- Full keyboard operability with logical tab order in LTR and RTL
  (tab order follows reading direction), skip links to canvas/palette.
- Touch, mouse, pen, and keyboard are peers; hover-only information
  is forbidden (tap/focus reveals the same).
- Switch-control / dwell compatibility via standard focus semantics;
  no custom gestures required anywhere.
- Screen readers tested: NVDA + JAWS (Windows), VoiceOver (macOS),
  Orca (Linux) smoke suite per release (doc 22); semantic roles,
  labels, and live regions are part of component definitions.

## 11. Engineering rules

- Components ship with: role, accessible name source (string key),
  keyboard behaviour, focus style, RTL behaviour, reduced-motion
  behaviour. A component missing any is incomplete.
- Lint/CI gates: no hard-coded strings in UI code, no physical CSS
  direction properties, contrast token checks, missing alt text,
  focus-outline removal.
- Pseudo-localisation build (expanded, accented, RTL-forced) runs in
  CI screenshots to catch layout breakage before translators do.
- i18n/a11y defects are release blockers at the same severity as
  crashes when they block a language or input method entirely.

## 12. Testing

Detailed in doc 22. Minimum per release:

1. Keyboard-only completion of: first mission, sandbox placement,
   data export — in fa (RTL) and en.
2. Screen-reader smoke: home, mission hook, inspector, data table.
3. 200% text scale + narrow window layout pass, both languages.
4. Colour-vision simulation snapshot review of charts and palette.
5. Bidi fixture suite (mixed fa/en/numbers) renders correctly.
6. Reduced-motion and Calm Mode verified to remove targeted motion.

## 13. Acceptance criteria

1. Zero hard-coded UI strings; zero missing fa/en keys in CI.
2. WCAG 2.2 AA audit: no A/AA failures on UI surfaces; canvas
   equivalence (§7) verified by keyboard + screen-reader testers.
3. RTL layout mirrors correctly with no overlap/clipping at 200% scale.
4. Persian digits, Jalali dates, and plural forms correct in fixtures.
5. A learner can complete mission 1 keyboard-only, in either language,
   with announcements conveying every required event.

## 14. Open questions

- Additional languages (Arabic, Kurdish, Turkish are natural next
  candidates given the audience): gated on content review capacity,
  not engineering. Architecture must not assume two languages.
- Sign-language video for mission hooks: valuable, budget-dependent,
  never auto-generated avatars presented as interpretation.

## 15. Component accessibility checklist

Every UI component PR answers, in its description:

- [ ] Accessible name from a string key, in fa and en
- [ ] Role/semantics correct; no div-button without keyboard support
- [ ] Keyboard: reachable, operable, visible focus, Esc behaviour
- [ ] RTL: mirrors correctly; icons direction-checked
- [ ] Contrast: tokens pass in light, dark, high-contrast themes
- [ ] Text scale 200%: no clipping, no overlap, targets still ≥40 px
- [ ] Reduced motion / Calm Mode behaviour defined
- [ ] Screen-reader announcement for state changes, rate-limited
- [ ] Touch target ≥40×40 px; hover not required for any information
- [ ] Error state described in text, not colour alone

## 16. Localisation QA process

1. String freeze (doc 20 §10); catalogue diff reviewed by both
   language owners.
2. Pseudo-localisation screenshot run; layout defects fixed in code,
   not by shortening translations.
3. In-context review: reviewers walk the app in fa and en separately,
   checking terminology against the glossary and tone against doc 18.
4. Bidi and plural fixture suites green; Jalali date spot-checks
   against known conversions, including leap years.
5. Read-aloud check: TTS pronounces species/concept terms acceptably
   in both languages; pronunciation hints added where the platform
   supports them, or spelling adjusted in the spoken string variant.
6. Sign-off recorded per language in the release checklist; one
   language cannot sign off for the other.

## 17. Accessibility debt and feedback

- Known a11y limitations are published in Help and release notes with
  workarounds, not hidden. Example honesty: "Canvas entity picking by
  switch control uses list view; direct canvas scanning is planned."
- Feedback channel for accessibility barriers is reachable from
  Settings and Help without an account (exportable report file).
- A11y defects reported by users are triaged at S2 minimum when they
  block a task for an input method or language.
- Annual external audit (or per major version) against WCAG 2.2 AA;
  findings become tracked issues with owners and dates.
