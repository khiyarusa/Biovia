# 03 — UI and UX: Lively, Tidy, Uncluttered

> The interface rules that keep Biovia feeling like a friendly lab bench instead of a cockpit: three home choices, a full-screen canvas, floating panels, and plain language first.

| Field | Value |
|---|---|
| Project | Biovia — interactive biology lab |
| Status | Planning specification — not yet built |
| Languages | Persian (RTL) and English (LTR), both first-class |
| Creator | Amin |
| Creator on Telegram | @mozrd |
| Creator on Rubika | @angosht0 |
| Core journey | Human body → organ → tissue → cell → organelle → DNA / protein |

## Purpose of this document

Biovia's known enemy is the crowded screen: too many buttons, too much jargon, a beginner's brain hanging before curiosity starts. This document is the defence. When a feature and tidiness conflict, tidiness wins and the feature hides behind a deliberate action.

Lively does not mean noisy. Colour, motion, and character come from the biology itself — beating heart, flowing blood, dividing cells — while chrome stays calm and minimal.

## Honesty labels

Every scientific or technical claim in Biovia carries one of these labels. Removing a label to make copy sound stronger is not allowed.

| Label | Meaning | Example |
|---|---|---|
| `[Verified fact]` | Consistent with a reputable biology source | The heart has four chambers |
| `[Simplification]` | True in outline, detail deliberately omitted | Cell membrane shown as a double wall |
| `[Illustrative]` | Shape aids understanding, not to scale | Organelles enlarged so they can be tapped |
| `[Estimate]` | Approximate number with uncertainty | Approximate number of cells in the body |
| `[Not medical advice]` | General education, never diagnosis or treatment | How a kidney filters blood |
| `[Planned]` | Not yet built or not yet tested | A mission mode in a future release |

## 1. Home screen

Three choices. This is the brand promise, not a layout preference.

- **Explore, Missions, Library:** three large cards, plain subtitles, nothing else
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Explore is visually dominant because free zoom is the core journey
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- No settings gear, store, news, profile, or notification bell on home
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Creator credit is a quiet line, with the full corner inside Library
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Language toggle is present but small; a utility, not a fourth choice
  - Performance check: measure this on the weak-system profile before calling it done.
- A screenshot test guards the three-choice rule against feature creep
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Canvas-first layout

The body is the screen; interface floats above it.

- 3D canvas fills the viewport at every zoom level
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Panels float, are dismissible, and never stack more than two deep
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Breadcrumb, scale chip, and back control occupy fixed, predictable corners
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Panels shrink to a handle rather than covering the subject on small screens
  - Performance check: measure this on the weak-system profile before calling it done.
- Text panels never cover the part they describe when avoidable
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Layout works from small phones to classroom projectors `[Planned]` range
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Visual language

Friendly lab, not hospital, not arcade.

- Warm, clear colours per body system, consistent across zoom levels
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Soft shapes and generous spacing; sharp clinical grids are avoided
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Biology provides the spectacle:** motion, flow, and structure in the scene
  - Performance check: measure this on the weak-system profile before calling it done.
- Chrome uses neutral surfaces so coloured structures stay the heroes
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Icons always pair with text labels; icon-only controls are forbidden for beginners
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Dark and light themes both keep structure colours distinguishable
  - Check: a first-time user can find this without being told a technical term first.

## 4. Typography and language

Readable Persian and English at small sizes on weak displays.

- A font with excellent Persian glyphs is a release requirement, not polish
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Plain name large, scientific name smaller, honesty label visible but calm
  - Performance check: measure this on the weak-system profile before calling it done.
- Line length in panels stays short; walls of text split behind 'show more'
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Numbers and units follow the active language, including Persian digit choice
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- RTL mirroring is designed per component, not flipped blindly
  - Check: a first-time user can find this without being told a technical term first.
- Minimum touch target and text sizes follow docs/06 accessibility guidance
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Info panels

One entity, one story, layered depth.

- **Panel order:** plain name, one-sentence job, path line, scale, label, 'show more'
  - Performance check: measure this on the weak-system profile before calling it done.
- Scientific term appears with pronunciation help where feasible `[Planned]`
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Relations ('works with', 'made of') are tappable chips that move the zoom
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Sources sit behind a small 'where does this come from?' affordance
  - Check: a first-time user can find this without being told a technical term first.
- Medical boundary line appears where content could be misread as advice
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Panels close with an obvious control and by tapping the canvas
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Motion

Motion explains; decoration waits its turn.

- Zoom, layer peeling, and flow animation carry meaning and stay
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Idle motion is subtle, pausable, and off under reduced-motion settings
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- No bouncing badges, confetti storms, or attention traps for beginners
  - Check: a first-time user can find this without being told a technical term first.
- Mission success feedback is warm and brief, then returns control
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Transitions are consistent in duration and direction across levels
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Weak-quality tiers cut decorative motion before meaningful motion
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Onboarding

First success in minutes, tutorial only as needed.

- First launch goes straight to the three-choice home, no account wall
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- **Explore opens with one gentle prompt:** 'Tap an organ to zoom in'
  - Check: a first-time user can find this without being told a technical term first.
- Hints appear contextually, once, and never block the canvas
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- A first mission is suggested after free exploration, not forced before it
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Skipping every hint still leaves a fully usable lab
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Onboarding text is plain fa/en, tested with real beginners `[Planned]` testing
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. States: loading, empty, error

Every state has a next step in plain words.

- Loading shows what is being prepared and keeps the breadcrumb visible
  - Check: a first-time user can find this without being told a technical term first.
- Empty Library explains how discoveries get saved, with a button to Explore
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- WebGL failure shows the 2D fallback explanation, never a black canvas
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Missing content says 'not modelled yet' honestly instead of faking depth
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Errors never blame the user and never expose stack traces or jargon
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Offline state is normal, not an error, for core exploration `[Planned]`
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Settings without clutter

Settings live in Library and stay short.

- Language, quality tier, motion, sound, and text size are the core set
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Quality shows the current adaptive tier and allows a manual override
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- No settings that only a developer could understand reach the user
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Defaults favour beginners and weak hardware, not maximum spectacle
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Creator corner and honesty-label explainer sit beside settings in Library
  - Performance check: measure this on the weak-system profile before calling it done.
- Reset progress is present, guarded, and explains exactly what it removes
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. UX quality gates

Tidiness is tested, not asserted.

- **Screenshot set:** home, each zoom level, panels open, fa and en
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **Beginner test:** first cell reached unaided, timed, hesitations noted
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **Panel audit:** no screen shows more than one primary action
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **Jargon audit:** every scientific term is preceded by plain language
  - Performance check: measure this on the weak-system profile before calling it done.
- **RTL audit:** mirrored layout reviewed by a Persian reader, not just flipped
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Any gate failure blocks the stage until the interface simplifies
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Home screen specification

| Element | Content | Rule |
|---|---|---|
| Card 1 | Explore — zoom into the body | Largest, first in reading order |
| Card 2 | Missions — short guided goals | Shows next suggested mission |
| Card 3 | Library — discoveries, review, settings | Quiet badge only for review due |
| Footer line | Creator: Amin · @mozrd · @angosht0 | Small, tappable to creator corner |
| Language toggle | فارسی / English | Small utility, not a card |

## Panel anatomy

Plain name → one-sentence job → path (Body / Heart / …) → scale chip →
honesty label → relations chips → 'Show more' → source affordance.
Anything beyond this anatomy needs a decision-log entry.

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | Home screen | Explore, Missions, Library |
| 2 | Canvas-first layout | 3D canvas fills the viewport at every zoom level |
| 3 | Visual language | Warm, clear colours per body system, consistent across zoom levels |
| 4 | Typography and language | A font with excellent Persian glyphs is a release requirement, not polish |
| 5 | Info panels | Panel order |
| 6 | Motion | Zoom, layer peeling, and flow animation carry meaning and stay |
| 7 | Onboarding | First launch goes straight to the three-choice home, no account wall |
| 8 | States: loading, empty, error | Loading shows what is being prepared and keeps the breadcrumb visible |
| 9 | Settings without clutter | Language, quality tier, motion, sound, and text size are the core set |
| 10 | UX quality gates | Screenshot set |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] Explore, Missions, Library — Home screen
- [ ] Explore is visually dominant because free zoom is the core journey — Home screen
- [ ] No settings gear, store, news, profile, or notification bell on home — Home screen
- [ ] 3D canvas fills the viewport at every zoom level — Canvas-first layout
- [ ] Panels float, are dismissible, and never stack more than two deep — Canvas-first layout
- [ ] Breadcrumb, scale chip, and back control occupy fixed, predictable corners — Canvas-first layout
- [ ] Warm, clear colours per body system, consistent across zoom levels — Visual language
- [ ] Soft shapes and generous spacing; sharp clinical grids are avoided — Visual language
- [ ] Biology provides the spectacle — Visual language
- [ ] A font with excellent Persian glyphs is a release requirement, not polish — Typography and language
- [ ] Plain name large, scientific name smaller, honesty label visible but calm — Typography and language
- [ ] Line length in panels stays short; walls of text split behind 'show more' — Typography and language
- [ ] Panel order — Info panels
- [ ] Scientific term appears with pronunciation help where feasible `[Planned]` — Info panels
- [ ] Relations ('works with', 'made of') are tappable chips that move the zoom — Info panels
- [ ] Zoom, layer peeling, and flow animation carry meaning and stay — Motion
- [ ] Idle motion is subtle, pausable, and off under reduced-motion settings — Motion
- [ ] No bouncing badges, confetti storms, or attention traps for beginners — Motion
- [ ] First launch goes straight to the three-choice home, no account wall — Onboarding
- [ ] Explore opens with one gentle prompt — Onboarding
- [ ] Hints appear contextually, once, and never block the canvas — Onboarding
- [ ] Loading shows what is being prepared and keeps the breadcrumb visible — States: loading, empty, error
- [ ] Empty Library explains how discoveries get saved, with a button to Explore — States: loading, empty, error
- [ ] WebGL failure shows the 2D fallback explanation, never a black canvas — States: loading, empty, error
- [ ] Language, quality tier, motion, sound, and text size are the core set — Settings without clutter
- [ ] Quality shows the current adaptive tier and allows a manual override — Settings without clutter
- [ ] No settings that only a developer could understand reach the user — Settings without clutter
- [ ] Screenshot set — UX quality gates
- [ ] Beginner test — UX quality gates
- [ ] Panel audit — UX quality gates

## Risks and failure modes

| Risk | Warning sign | Response |
|---|---|---|
| Cluttered interface | A beginner hesitates or taps randomly | Remove choices; hide advanced tools until needed |
| Inaccurate science claim | A number or shape with no source | Add a label and source, or remove the claim |
| Slow on weak hardware | Frame rate drops during zoom | Lower adaptive quality and level of detail |
| Getting lost while zooming | User cannot say where they are | Breadcrumb trail and back button always visible |
| Incomplete translation | English text inside the Persian UI | Translation-key completeness test in CI |
| Oversized assets | Long first load | Compression, lazy loading, and a size budget |

## How to verify

1. Run the app on the weak-system profile, not only on the development machine.
2. Start from the home screen with at most three choices and reach a cell unaided.
3. Travel the full body-to-DNA path, checking breadcrumb and scale at every level.
4. Switch between Persian and English; no missing strings, no broken layout.
5. Spot-check three random science claims against their sources and labels.
6. Repeat the same journey by keyboard and with reduced motion enabled.
7. Record the result with screenshots and measured numbers in PROGRESS.md.

## Open questions

- Which organs are complete in version 1, and which are overview-only?
- Are 3D models sourced or procedural, and what is each model's licence?
- What exactly is the minimum target hardware, and on what device is it tested?
- Who is the reference science source per area, and how often is it reviewed?

---

Biovia is created by **Amin** — Telegram: [@mozrd](https://t.me/mozrd) · Rubika: @angosht0

This document is a planning specification `[Planned]`; wherever it describes a capability that is not built yet, do not treat it as existing fact.
