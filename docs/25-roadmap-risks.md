# 25 — Roadmap & Risks

## 1. Purpose

This document sequences Biovia's development, states what is explicitly
not being built, and registers the risks that could sink the project —
with mitigations and honest kill/pivot criteria. It is a planning
instrument, not marketing: dates are expressed as stages and evidence
gates, because a stage is done when its evidence exists (pushed
commit, green CI, playtest notes), not when a calendar says so.

## 2. Product thesis (recap)

A Scratch-cute, offline biology laboratory where children build living
worlds, run honest simulations, and learn by predicting, observing,
and explaining — in Persian and English, on weak hardware, with no
account, no ads, and no required AI. Simplicity is the feature;
depth is layered underneath (docs 17–21).

## 3. Stage roadmap

Stages are sequential for the core team; content authoring (doc 20)
runs in parallel from Stage 2 onward. Each stage lists its exit gate.

### Stage 0 — Foundations
Repo, CI skeleton (doc 23), app shell decision, design tokens,
i18n/RTL scaffolding (doc 21), simulation core skeleton with
determinism harness (doc 22 §4.4).
**Gate:** hello-world app builds signed-unsigned on 3 OSes in CI;
fa/en toggle with RTL mirror demonstrated; empty sim ticks deterministically.

### Stage 1 — Simulation core
Entities, environment grids, food web, reproduction, death causes,
event log, series recording (doc 19 §3), entity caps and spatial hash.
**Gate:** invariant + property tests green; golden scenario (fox/rabbit)
passes; 2,000 entities within frame budget headlessly.

### Stage 2 — Sandbox Builder MVP
Palette, placement, inspector, time controls, undo, save/load
`.biovia`, templates (doc 17). First 12 species, 3 template worlds.
**Gate:** 5 beginners per language complete the doc 17 §19 test;
file round-trip and corruption suites green.

### Stage 3 — Missions engine + first strand
Mission runtime (doc 18 §4), hints ladder, goal predicates, mastery
model, Food Webs strand complete (8–12 missions, playtested).
**Gate:** playtest evidence per mission; median completion 5–12 min;
teacher set export/import works offline.

### Stage 4 — Data & graphs
Data view, charts, annotations, A/B comparison, CSV/PNG/PDF export
(doc 19). Journal and reports.
**Gate:** doc 19 §14 criteria; chart-reading usability test passed.

### Stage 5 — Remaining strands & content scale-up
Habitats, Body & Cells, Inheritance, Change Over Time, Living Things;
60 missions total; species library to v1 target; gallery worlds.
**Gate:** content validation clean; biology + language review records
complete; true counts reported (doc 20 §12).

### Stage 6 — Hardening
Accessibility audit (doc 21 §13), performance on reference weak
hardware, compatibility matrix, security review and hostile-file
suite (doc 24), signing/notarisation in place (doc 23 §5).
**Gate:** doc 22 §16 release criteria all met on release candidate.

### Stage 7 — v1.0 release
Signed artefacts, fa/en release notes, classroom pilot completed,
known issues published, update channel live (opt-in).
**Gate:** release owner approval per doc 23 §7; 72 h monitoring clean
of S1 defects.

### Post-v1 (prioritised backlog, not promises)
1. Behaviour blocks expansion and genetics depth (trait editor).
2. More species/biomes (desert, ocean shore, mountains) as content packs.
3. Teacher printable packs and projector-mode refinements.
4. Additional languages, gated on review capacity (doc 21 §14).
5. Web version if performance and file handling prove out.
6. Community world/mission sharing — only with moderation and
   child-safety design first (doc 24 §3); file exchange until then.

## 4. Explicit non-goals

- No accounts, cloud sync, social features, chat, or leaderboards.
- No required AI, chatbot tutor, or generated content shipped as authored.
- No 3D world, no game engine ambitions, no monetisation in v1.
- No curriculum certification claims; alignment tags are guidance.
- No platform exclusivity; weak Windows laptops are a primary target.

Saying no here protects the yeses above. Reopening a non-goal requires
updating this document with the reason and the privacy/safety design.

## 5. Milestone evidence table

| Milestone | Evidence required |
|---|---|
| Sim core done | CI link: invariants, property, golden, determinism green |
| Builder done | Usability notes (5+5 beginners) + CI green |
| Strand done | Playtest notes per mission + content validation clean |
| Data done | Export fixtures validated + chart usability result |
| RC ready | Doc 22 §16 checklist signed, signed artefacts linked |
| v1.0 shipped | Release page with checksums, SBOM, fa/en notes |

Progress reporting follows this table. Percentages without evidence
are not reported; "almost done" is not a status.

## 6. Risk register

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Simulation teaches wrong biology | Medium | High | Biology review, golden tests, public simplifications (docs 20, 22) |
| R2 | UI too crowded; beginners freeze | High | High | 3-choice home, layered panels, beginner gate per stage (doc 17) |
| R3 | Content volume stalls launch | High | Medium | Strand-by-strand release; sandbox valuable alone |
| R4 | Performance fails on school hardware | Medium | High | Caps, adaptive quality, weak-machine budgets from Stage 1 |
| R5 | fa/en quality drift | Medium | High | Dual first-class writing, glossary, separate playtests |
| R6 | Signing certificates unavailable/delayed | Medium | Medium | Start procurement at Stage 0; unsigned = preview only (doc 23) |
| R7 | Scope creep (multiplayer, 3D, AI tutor) | High | High | Non-goals §4; reopening requires doc change + safety design |
| R8 | Agent/team claims done without evidence | Medium | High | Evidence table §5; CI + playtest links or it isn't done |
| R9 | Child-safety/privacy incident | Low | Critical | No-data architecture (doc 24); legal review before online features |
| R10 | Dependency/framework abandonment | Medium | Medium | Minimal deps, first-party sim/charts, lockfiles, SBOM |
| R11 | Determinism breaks across OSes | Medium | Medium | Fixed timestep, ordered iteration, cross-OS CI tests |
| R12 | Teacher adoption friction (install, IT) | Medium | Medium | Portable ZIP, offline, printable cards, no accounts |
| R13 | Translation of science terms disputed | Medium | Low | Glossary authority with named reviewers (doc 20 §10) |
| R14 | Burnout from volume targets | Medium | High | Quality gates over counts; ship less, better |
| R15 | File-format break strands user worlds | Low | High | Migration fixtures forever; tombstones (doc 17 §15) |

## 7. Top risks in depth

### R2 — Complexity creep (the known killer)
Sibling projects repeatedly shipped powerful but overwhelming UIs that
needed simplification versions. Biovia's defence is structural:
beginner gate at every stage, panel control limits, advanced layers
collapsed by default, and a standing rule that a feature which cannot
be explained in one plain sentence in both languages is not ready.
**Trigger:** beginner test failure → feature moves behind disclosure
or is cut before the stage gate passes. No exceptions for sunk cost.

### R1 — Wrong biology
A beautiful simulation that teaches falsehoods is worse than no app.
Defences: sourced parameters, independent review, misconception-aware
mission design, simplifications disclosed in-product, and golden tests
encoding the claims missions depend on. **Trigger:** reviewer finds a
material error post-release → S2 defect, content fix in next patch,
correction noted in release notes.

### R8 — False completion
Autonomous building agents and tired humans both overclaim. Defence:
the evidence table, CI as arbiter, supervision that checks the actual
session/repo rather than summaries, and stage gates that require
artefacts a third party can open. **Trigger:** claim without link →
treated as not done, politely and automatically.

## 8. Dependencies and external items

| Item | Needed by | Owner |
|---|---|---|
| Windows code-signing certificate | Stage 6 | Project owner |
| Apple Developer account | Stage 6 | Project owner |
| Biology reviewer(s) fa + en | Stage 3 | Project owner / team |
| Playtest access (children, consent) | Stage 2 | Project owner |
| Classroom pilot partner | Stage 7 | Project owner |
| Font/art licences verified | Stage 2 | Team |

External items are tracked with dates requested vs received; a stage
blocked on an external item reports the blocker plainly instead of
working around it silently (e.g. shipping unsigned as "release").

## 9. Pivot and kill criteria

Honest stopping rules, agreed in advance:

- **Pivot to sandbox-only** if mission playtests repeatedly fail the
  beginner gate after two redesign rounds: ship the builder + data as
  the product, missions as optional extras.
- **Pivot platform** if the chosen shell cannot meet weak-hardware
  budgets after Stage 2 profiling: change shell before content scale-up.
- **Pause** if biology/language review capacity disappears: content
  without review does not ship; engineering may continue.
- **Kill** if the beginner test cannot be passed by any design the
  team can build, or if child-safety/privacy requirements cannot be
  met for the intended distribution. A killed project with honest
  notes beats a shipped product that harms trust.

## 10. Decision log

Major decisions are appended here with date and rationale (shell
choice, format version bumps, non-goal reopenings). Superseded
decisions stay visible; history is not rewritten.

| Date | Decision | Rationale |
|---|---|---|
| — | fa + en first-class, RTL from day one | Audience; retrofit is failure-prone |
| — | Local-first, no accounts/telemetry | Child safety, offline schools |
| — | File-based sharing only in v1 | No moderation surface |
| — | Evidence-gated stages | Prevents false completion |

## 11. Acceptance criteria for this roadmap

1. Every stage has an evidence gate a third party can verify.
2. Non-goals and kill criteria are explicit before building starts.
3. Top risks have owners, mitigations, and triggers.
4. External dependencies are named with the stage that needs them.
5. The roadmap is reviewed at each stage gate and updated in the open.

## 12. Resourcing assumptions

- Small core team; content authoring/review is the bottleneck, not code.
- Building agents may implement stages under supervision, but stage
  gates require human-verifiable evidence (§5) and human biology,
  language, and playtest review. Agents do not review their own work
  into "done".
- Budget priorities in order: reviewers and playtesting, signing
  certificates/accounts, low-end test hardware, then everything else.
  Cutting review to fund features is explicitly out of bounds (R1/R5).

## 13. Communication cadence

- Per stage gate: short public/internal report — evidence links, true
  content counts, known issues, next stage, blockers.
- Per release: fa/en notes per doc 23 §13.
- Blockers (certificates, reviewers, pilot access) are reported when
  they occur, not at the gate they end up delaying.
- No roadmap dates are promised externally until the stage before
  them has passed its gate; enthusiasm is not a schedule.

## 14. Success measures (v1, 6 months post-release)

| Measure | Target signal |
|---|---|
| Beginner first-mission completion unaided | ≥80% in follow-up playtests |
| Crash-free sessions (local, opt-in reports only) | No S1 pattern unaddressed |
| Classroom pilots completing a strand | ≥3 groups, qualitative reports |
| fa/en parity | Zero missing strings; equal mission counts |
| Weak-hardware performance | Budgets held on reference profile |
| Trust | Zero privacy/security incidents; honest known-issues |

Vanity metrics (downloads alone, time-in-app pressure) are not success
measures for a children's learning tool and are not optimised for.

## 15. Review of this roadmap

This document is reviewed at every stage gate: risks re-scored,
mitigations checked against reality, decision log appended, and any
stage whose gate evidence is weaker than §5 requires is sent back
rather than waved through. Roadmap changes are normal; silent drift
between the roadmap and the work is the failure mode being prevented.

## 16. What "done" means for v1

v1 is done when a beginner in either language, on a weak laptop,
offline, can build a living world, complete the first strand of
missions unaided, see their data as an honest graph, export a report,
and close the app knowing their world is saved on their device —
with signed installers, published known issues, and evidence links
for every claim in this paragraph. Anything less is a preview, and
will be labelled as one.
