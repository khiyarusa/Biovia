# 05 — Content and Honesty: Science You Can Trust

> How Biovia writes, sources, labels, and reviews its biology — so a beautiful 3D scene never quietly teaches something false.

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

Pretty rendering creates false authority: learners believe what looks real. This document is the counterweight. Every claim in Biovia is authored with a source and an honesty label, reviewed against references, and corrected in the open when wrong.

The building agent is an editor with sources, not an author inventing facts. Unsourced content is omitted, however nicely it would fill a panel.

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

## 1. The label system in content

Labels attach to claims, not to whole screens.

- **`[Verified fact]`:** consistent with reputable references, e.g. four heart chambers
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- **`[Simplification]`:** true in outline, detail omitted, e.g. membrane as a double wall
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- **`[Illustrative]`:** shape or size distorted for visibility, e.g. enlarged organelles
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- **`[Estimate]`:** approximate numbers as ranges, e.g. cell counts and sizes
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- **`[Not medical advice]`:** general education boundary where misreading is possible
  - Performance check: measure this on the weak-system profile before calling it done.
- **`[Planned]`:** content or features not yet built, never presented as present
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 2. Sourcing rules

A claim without a source is a draft, not content.

- **Each claim record stores its reference:** textbook, review, or authority page
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Prefer stable educational references over news, blogs, or model memory
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Numbers cite the range and its source, not a single dramatic figure
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Contested or fast-moving topics are labelled, simplified, or omitted
  - Performance check: measure this on the weak-system profile before calling it done.
- Source links are checked periodically; dead sources trigger re-review
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- The source is one tap from any claim via 'where does this come from?'
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## 3. Anatomy accuracy

Structure must be right where the eye learns it.

- Organ position, relative size, and connections follow reference anatomy
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Stylisation is allowed in surface finish, never in misleading structure
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Left-right orientation is correct and stated when the view mirrors
  - Performance check: measure this on the weak-system profile before calling it done.
- Layer order when peeling skin, muscle, and organs is anatomically sane
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Overview-only organs do not fake internal detail they do not model
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Anatomy simplifications are labelled at the point of display
  - Check: a first-time user can find this without being told a technical term first.

## 4. Cell and molecular accuracy

The invisible levels need the most label discipline.

- Organelle functions are stated in outline with `[Simplification]` where needed
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Relative organelle sizes are illustrative and labelled as such
  - Performance check: measure this on the weak-system profile before calling it done.
- DNA-to-protein steps are correct in sequence; regulation is deeper content
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Molecule shapes are schematic unless sourced from structural data
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- ATP, energy, and 'powerhouse' metaphors are flagged as metaphors
  - Check: a first-time user can find this without being told a technical term first.
- No quantum, consciousness, or miracle claims decorate molecular scenes
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.

## 5. Numbers and scale

Ranges, units, and uncertainty — or no number at all.

- Sizes are typical ranges with units, localised per language
  - Performance check: measure this on the weak-system profile before calling it done.
- Counts of cells, neurons, or alveoli are order-of-magnitude ranges `[Estimate]`
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Comparisons to familiar objects accompany abstract units
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- A number that cannot be sourced is replaced by a qualitative statement
  - Check: a first-time user can find this without being told a technical term first.
- Precision in the UI never exceeds precision in the source
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Scale distortions during zoom are announced, not hidden in animation
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.

## 6. Medical boundary

Education only, enforced in content and in features.

- No diagnosis, symptom interpretation, treatment, or dosage content
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Disease mentions, if any, are general mechanism education `[Not medical advice]`
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- No personal health data is collected, stored, or requested
  - Check: a first-time user can find this without being told a technical term first.
- Search answers from the biology model only, never from symptom queries
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Panels that could be misread carry the boundary line in plain language
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Any future health-adjacent feature needs creator approval and this doc revised
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.

## 7. Writing style

Plain first, precise always, warm without being cute about facts.

- One plain sentence answers 'what is it and what does it do?'
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.
- Scientific terms follow plain names and enter the glossary automatically
  - Check: a first-time user can find this without being told a technical term first.
- Metaphors are welcomed and labelled as metaphors where confusion is possible
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Sentences stay short enough for translation and for young readers
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- No fact is stated more strongly in a headline than in its claim record
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Persian and English are both authored to this standard, neither is a crib
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.

## 8. Persian terminology

Real terms, consistently used, respectfully chosen.

- Use established Persian biology terms where they exist and are understood
  - Check: a first-time user can find this without being told a technical term first.
- Pair Persian term with English/Latin term at first use in each panel
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- One concept, one Persian term across the app; variants go to the glossary
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Transliteration is a last resort and is marked as such in the glossary
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- A Persian-reading reviewer checks terminology, not only grammar
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Terminology decisions are logged so missions and review stay consistent
  - Performance check: measure this on the weak-system profile before calling it done.

## 9. Review workflow

Content passes gates like code does.

- **Authoring:** claim, label, source, fa and en text in one record
  - Boundary: if this cannot be shown honestly at this scale, label it instead of faking detail.
- Schema CI rejects missing labels, sources, or translations
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Spot audits re-check random claims against sources each stage
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- Stage 17 is a full content audit before any release
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Corrections update the record, the changelog, and affected missions
  - Performance check: measure this on the weak-system profile before calling it done.
- Reviewer identity or role is recorded with the audit result
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.

## 10. Corrections and trust

Being wrong occasionally is human; hiding it is a choice.

- A visible 'report an error' route reaches the creator `[Planned]` channel
  - Evidence: keep a screenshot or test note for this behaviour in the stage report.
- Confirmed errors are fixed in data first, then noted in release notes
  - Failure mode: when data or hardware is missing, degrade to a clear message, never a blank scene.
- The honesty-label explainer in Library teaches users to read labels
  - Accessibility check: the same information must be reachable by keyboard and by text, not colour alone.
- Marketing copy obeys the same labels as in-app content
  - Performance check: measure this on the weak-system profile before calling it done.
- Screenshots in stores or posts do not show unbuilt features as real
  - Language check: Persian and English strings must both be complete, with correct RTL/LTR layout.
- Trust metrics — corrections made, audits passed — belong in PROGRESS.md
  - Honesty check: mark whether this is verified fact, simplification, illustration, or estimate.

## Claim record example

| Field | Example |
|---|---|
| Entity | Mitochondrion |
| Claim (en) | Produces most of the cell's ATP, its main energy carrier |
| Claim (fa) | بیشتر ATP سلول، حامل اصلی انرژی آن، را تولید می‌کند |
| Label | `[Simplification]` |
| Source | Standard cell-biology textbook reference, recorded in data |
| Note | 'Powerhouse of the cell' may appear only as a labelled metaphor |

## Pre-release content audit

- [ ] Every claim has a label and a live source.
- [ ] Every number is a range or carries `[Estimate]`.
- [ ] Every distorted size carries `[Illustrative]` at display point.
- [ ] fa and en terminology reviewed by a Persian reader.
- [ ] No medical-advice content anywhere, including search results.

## Decision summary

| # | Area | Key decision |
|---|---|---|
| 1 | The label system in content | `[Verified fact]` |
| 2 | Sourcing rules | Each claim record stores its reference |
| 3 | Anatomy accuracy | Organ position, relative size, and connections follow reference anatomy |
| 4 | Cell and molecular accuracy | Organelle functions are stated in outline with `[Simplification]` where needed |
| 5 | Numbers and scale | Sizes are typical ranges with units, localised per language |
| 6 | Medical boundary | No diagnosis, symptom interpretation, treatment, or dosage content |
| 7 | Writing style | One plain sentence answers 'what is it and what does it do?' |
| 8 | Persian terminology | Use established Persian biology terms where they exist and are understood |
| 9 | Review workflow | Authoring |
| 10 | Corrections and trust | A visible 'report an error' route reaches the creator `[Planned]` channel |

## Acceptance checklist

Each item needs evidence — a screenshot, a test, or a measurement — not an assertion.

- [ ] `[Verified fact]` — The label system in content
- [ ] `[Simplification]` — The label system in content
- [ ] `[Illustrative]` — The label system in content
- [ ] Each claim record stores its reference — Sourcing rules
- [ ] Prefer stable educational references over news, blogs, or model memory — Sourcing rules
- [ ] Numbers cite the range and its source, not a single dramatic figure — Sourcing rules
- [ ] Organ position, relative size, and connections follow reference anatomy — Anatomy accuracy
- [ ] Stylisation is allowed in surface finish, never in misleading structure — Anatomy accuracy
- [ ] Left-right orientation is correct and stated when the view mirrors — Anatomy accuracy
- [ ] Organelle functions are stated in outline with `[Simplification]` where needed — Cell and molecular accuracy
- [ ] Relative organelle sizes are illustrative and labelled as such — Cell and molecular accuracy
- [ ] DNA-to-protein steps are correct in sequence; regulation is deeper content — Cell and molecular accuracy
- [ ] Sizes are typical ranges with units, localised per language — Numbers and scale
- [ ] Counts of cells, neurons, or alveoli are order-of-magnitude ranges `[Estimate]` — Numbers and scale
- [ ] Comparisons to familiar objects accompany abstract units — Numbers and scale
- [ ] No diagnosis, symptom interpretation, treatment, or dosage content — Medical boundary
- [ ] Disease mentions, if any, are general mechanism education `[Not medical advice]` — Medical boundary
- [ ] No personal health data is collected, stored, or requested — Medical boundary
- [ ] One plain sentence answers 'what is it and what does it do?' — Writing style
- [ ] Scientific terms follow plain names and enter the glossary automatically — Writing style
- [ ] Metaphors are welcomed and labelled as metaphors where confusion is possible — Writing style
- [ ] Use established Persian biology terms where they exist and are understood — Persian terminology
- [ ] Pair Persian term with English/Latin term at first use in each panel — Persian terminology
- [ ] One concept, one Persian term across the app; variants go to the glossary — Persian terminology
- [ ] Authoring — Review workflow
- [ ] Schema CI rejects missing labels, sources, or translations — Review workflow
- [ ] Spot audits re-check random claims against sources each stage — Review workflow
- [ ] A visible 'report an error' route reaches the creator `[Planned]` channel — Corrections and trust
- [ ] Confirmed errors are fixed in data first, then noted in release notes — Corrections and trust
- [ ] The honesty-label explainer in Library teaches users to read labels — Corrections and trust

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
