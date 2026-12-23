# 18 — Missions & Learning

## 1. Purpose

Missions turn Biovia from a toy into a teacher — without ever feeling
like homework. A mission is a small, story-shaped problem inside a real
simulated world: "The pond is turning green. Find out why, and fix it
without killing the frogs." The learner experiments, the simulation
responds honestly, and understanding is checked by what the world does,
not by multiple-choice guessing.

This document defines the mission format, the learning design, hint and
assessment systems, progression, teacher tools, and authoring rules.
Content production itself is specified in doc 20.

## 2. Learning principles

1. **Predict → Observe → Explain.** Every mission asks for a prediction
   before the first run, shows the outcome, then asks the learner to
   explain the gap. This cycle is the pedagogy; everything else is UI.
2. **One new idea per mission.** A mission introduces exactly one new
   concept (e.g., carrying capacity) and reuses at most two old ones.
3. **Failure is data.** A crashed ecosystem is a result to inspect, not
   a punishment. No lives, no timers by default, no score loss.
4. **Words after experience.** Scientific terms appear after the learner
   has seen the phenomenon: first "the pond ran out of room for
   rabbits", then the term *carrying capacity*, in both languages.
5. **Short loops.** Target 5–12 minutes per mission. A mission that
   needs 30 minutes is two missions.
6. **Transfer over recall.** Assessment uses a new situation ("Now the
   same thing in a forest…"), not repetition of the taught one.
7. **No AI tutor.** Hints and feedback are authored, deterministic, and
   work offline. The finished tool must not require connected AI.

## 3. Curriculum map

Six strands, each a chain of missions with soft prerequisites:

| Strand | Core question | Example concepts |
|---|---|---|
| A. Living Things | What makes something alive? | needs, growth, reproduction, cells |
| B. Food Webs | Who eats whom, and so what? | producers, consumers, decomposers, energy loss |
| C. Habitats | Why here and not there? | adaptation, niches, competition, shelter |
| D. Body & Cells | How does a body work? | organelles, organs, systems, microbes |
| E. Inheritance | Why do offspring differ? | traits, genes, mutation, selection |
| F. Change Over Time | How do populations change? | evolution, extinction, invasive species, climate |

Each strand: 8–12 missions in v1, ordered gentle → demanding, with
branching "explorer" side missions that are optional and clearly
labelled. Total v1 target: 60 missions, each hand-authored and
playtested (doc 20 forbids auto-generated mission counts).

Age bands are guidance, not gates: Sprout (7–10), Explorer (11–14),
Researcher (15+). A learner can open any mission; the app only
*recommends*. Locking content behind completion is forbidden except
where a mission mechanically requires a prior tool introduction, and
even then "Skip the intro, I know this" is always available.

## 4. Anatomy of a mission

```
1. Hook        — 2–3 sentence story + a striking world already alive
2. Predict     — one question, 3–4 tappable predictions (no wrong-answer sting)
3. Explore     — guided first action ("Tap a frog. What is it doing?")
4. Challenge   — the goal, stated as a world state, not a quiz answer
5. Experiment  — free play with tools unlocked for this mission
6. Check       — simulation evaluates the goal over time (see §7)
7. Explain     — learner picks/builds an explanation; term introduced
8. Transfer    — one small new situation applying the same idea
9. Reflect     — journal prompt, optional; badge + "Open in Sandbox"
```

Every stage is skippable except Check, and skipping never blocks
completion. Progress within a mission autosaves; leaving mid-mission
and returning resumes at the same stage with the world intact.

### 4.1 Goal types

Goals are machine-checkable world predicates, declared in content data:

| Type | Example |
|---|---|
| Population band | Keep rabbits between 20 and 60 for 5 days |
| Survival | At least 3 frogs alive after the drought |
| Diversity | 5+ species alive at once |
| Balance | No species extinct, algae below 40% cover |
| Discovery | Observe (select) a tadpole becoming a frog |
| Construction | Build a food chain of length 4 |
| Diagnosis | Identify the cause from 3 candidates after observing |
| Prediction accuracy | Predict the direction of change, then verify |

Goals must be *robust*: checked over a sustained window (not an
instant), tolerant of equivalent solutions, and impossible to satisfy
by deleting everything unless deletion is the lesson. Every goal ships
with at least two known solution paths found in playtesting.

## 5. Scaffolding and hints

Hints are a ladder, revealed one rung at a time, always learner-pulled
(never auto-popping during concentration, except a single gentle pulse
after 3 minutes of no progress, dismissible forever per mission):

1. **Nudge** — where to look: "Watch the algae for one full day."
2. **Question** — what to think: "What do algae need to grow?"
3. **Tool hint** — how: "Try the Oxygen lens on the pond."
4. **Partial solution** — one concrete step, leaving the rest.
5. **Show me** — animated ghost demonstration in a copy of the world;
   the learner's world is untouched, and they still perform the action.

Hint use is recorded for teachers (doc 19) but never reduces rewards.
Copy rule: hints ask and point; they do not scold, and they never say
"wrong". The word "hint" is used, not "help" — asking is normal science.

Worked-example support: early missions in each strand include a
"Watch a scientist try" 30-second scripted replay before the challenge,
with narration text. Later missions fade this support (fading principle).

## 6. Feedback language

Feedback is specific, causal, and kind:

- ✅ "The rabbits ate all the grass, then ran out of food. Fewer
  rabbits — or more grass — would change this."
- ❌ "Incorrect. Try again."
- ✅ "Your prediction said frog numbers would rise. They fell. The
  timeline shows the drought started on day 2 — want to look?"
- ❌ "You failed the mission."

Rules: name the mechanism, point to evidence in the world (timeline,
graph, entity), offer a next experiment. Persian and English copy are
written natively in each language, not translated word-for-word, and
reviewed by a teacher of that language (doc 20).

## 7. Assessment model

Assessment is embedded and low-stakes:

- **In-mission:** goal predicates (§4.1), prediction vs outcome,
  explanation selection with plausible distractors drawn from real
  misconceptions (documented per mission in content data).
- **Mastery per concept:** a concept is "growing" after first success,
  "confident" after success in a transfer task, "mastered" after
  success spaced ≥3 days later or in a sandbox challenge. This is a
  local model, visible to the learner as a garden/map, never a grade.
- **No percentages to children.** Learners see strands filling with
  life; teachers see the underlying concept table (doc 19).
- **Misconception tracking:** choosing a known-misconception distractor
  schedules a future mission variant that confronts it gently. Stored
  locally only (doc 24).

Quizzes exist only as "Field Quiz" mini-games (identify, sort, match)
inside strands, max 5 questions, immediate explanatory feedback, and
they never gate mission access.

## 8. Progression and rewards

- Rewards are *capabilities and creatures*, not points: finishing Food
  Webs B3 unlocks the dragonfly in Sandbox; finishing Inheritance
  unlocks trait editing. Unlocks are also obtainable via an "Unlock
  everything" setting for teachers and impatient explorers — learning
  design must not become a paywall of patience.
- Badges mark kinds of thinking: Careful Observer, Bold Experimenter,
  Ecosystem Doctor, Patient Scientist (used timeline branching).
- No streaks, no daily-login pressure, no leaderboards for children.
  A personal "field journal" (doc 17 §12) is the trophy case.
- Difficulty adapts by offering, not forcing: after two smooth
  completions, the next mission card suggests the harder variant.

## 9. Mission variants and replay

- Each mission has a seed; replaying with a different seed varies
  starting positions/counts within authored bounds, so memorised clicks
  don't solve it twice.
- "Remix this mission" opens its world in Sandbox (doc 17 §3).
- Challenge variants: constraints ("No adding predators", "Budget:
  50 Aura—" no; budget in *actions*: at most 10 placements) for
  returning learners. Constraints are opt-in and labelled.

## 10. Teacher mode

A PIN-free local toggle (it protects nothing sensitive; doc 24):

- Class sets: pick missions into a named set, export as a file or QR
  code for offline transfer to student devices.
- Concept map view: which missions teach/assess which concepts,
  aligned to a generic curriculum tag set (not one country's syllabus
  hard-coded; tags are content data).
- Per-learner local progress view on a shared device: multiple local
  profiles, each with its own journal and mastery garden.
- Printable mission cards (PDF): goal, materials (none), discussion
  questions, common misconceptions, answer notes for the teacher.
- "Projector mode": large text, high contrast, world fills screen,
  controls minimal — for whole-class prediction votes.

No cloud dashboard in v1. If schools later need sync, it requires a
separate privacy design (doc 24) and explicit consent flows.

## 11. Content data model (summary)

Full schema in doc 20. A mission is data, not code:

```yaml
id: foodwebs-b3-green-pond
strand: B
concept_new: eutrophication-intro
concepts_reused: [producers, oxygen]
age_band: explorer
world: worlds/green-pond.biovia   # seed included
hook: { en: "...", fa: "..." }
predict: { question: {...}, options: [...] }
goal:
  type: balance
  predicates: [...]
  sustain_days: 5
hints: [nudge, question, tool, partial, show_me]  # each {en, fa}
explain: { options: [...], misconceptions: [...] }
transfer: { world: ..., goal: ... }
unlocks: [species.dragonfly]
```

Validation (doc 20) rejects missions missing hints, explanations,
misconception notes, or either language.

## 12. Accessibility in missions

See doc 21 for the full spec. Mission-specific: no timed goals by
default (optional timer is a variant, never required); all story text
is available as read-aloud via platform TTS; prediction options are
large targets with icons; colour-coded goals always pair with labels;
a "calm mode" removes disaster events and death close-ups, replacing
them with "moved away" framing where the concept allows, with the
difference honestly noted to teachers.

## 13. Analytics (local only)

Recorded locally per profile: mission attempts, hint rungs used, time
per stage, prediction choices, goal outcomes. Purpose: teacher view
and learner reflection. No telemetry leaves the device in v1 (doc 24).
Export is a user-initiated file (doc 19).

## 14. Playtesting requirements

- Every mission: ≥5 target-age learners observed (think-aloud) before
  release; completion without adult help is the bar for Sprout band.
- Record: time to first meaningful action, hint rung reached, where
  learners got stuck, exact confusing words. Fix copy before mechanics.
- A mission is cut or reworked if >40% of testers need rung-4 hints.
- Persian and English versions are playtested separately; a joke or
  idiom that fails in one language is rewritten, not shipped.

## 15. Acceptance criteria

1. 60 missions across 6 strands, each with hook, prediction, goal,
   5-rung hints, explanation, and transfer, in fa + en.
2. Every goal has ≥2 documented solution paths verified in simulation.
3. Median completion 5–12 min in playtests; no mission requires a timer.
4. Mastery model updates correctly across spaced sessions (unit tests).
5. Teacher set export/import round-trips offline via file and QR.
6. Unlock-everything setting makes all sandbox content available.

## 16. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Missions feel like school | Story hooks, free experimentation, no grades |
| Learners brute-force goals | Sustained-window goals, prediction + explanation required |
| Content volume stalls | Strand-by-strand release; sandbox ships valuable alone |
| Misconceptions reinforced | Authored distractor review by biology teacher (doc 20) |
| Reading level too high | Plain-language pass, read-aloud, icon support |

## 17. Open questions

- Voice narration by humans vs platform TTS for hooks: TTS in v1,
  revisit with budget; never synthetic voice cloning of real people.
- Certificates for classroom completion: printable PDF only, no
  online verification, to avoid child-data collection.
