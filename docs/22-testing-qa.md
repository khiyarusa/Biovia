# 22 — Testing & QA

## 1. Purpose

Biovia is a simulation, a teaching tool, and a children's product.
Each identity brings failure modes: wrong biology, confusing lessons,
lost worlds, inaccessible UI, and performance collapse on weak school
hardware. This document defines the test strategy that catches each
class before learners do.

Rule zero, from hard experience: **a stage is done only with evidence**
— pushed commit, green CI, and test output. "It works on my machine"
and agent self-reports are not evidence.

## 2. Test pyramid and ownership

| Layer | Share | Runs | Owner |
|---|---|---|---|
| Unit (pure logic) | ~60% | Every commit, seconds | Feature author |
| Simulation invariants & property tests | ~15% | Every commit | Sim author |
| Integration (files, packs, export) | ~10% | Every commit | Feature author |
| End-to-end UI flows | ~10% | Every PR | Feature author |
| Visual / a11y / perf | ~5% | PR + nightly | QA rotation |
| Manual playtest & exploratory | — | Per mission/release | Content + QA |

Coverage targets: ≥85% lines on simulation and data code, ≥70% overall.
Coverage is a floor for attention, not a goal; a covered line with no
assertion is decoration. Mutation testing runs monthly on the sim core.

## 3. Unit tests

- Pure functions first: genetics inheritance, trait expression, energy
  budgets, goal predicates, statistics, i18n formatting, file migration.
- Deterministic RNG with fixed seeds in every test; no `Date.now()` or
  ambient randomness in logic under test (injected clocks/RNG).
- Boundary cases mandatory: zero population, cap reached, empty file,
  maximum values, negative inputs rejected with typed errors.
- Persian/English string formatting fixtures: plurals, digits, bidi,
  Jalali dates (doc 21 §12).

## 4. Simulation correctness

The simulation is the product's truth claim; it gets the deepest tests.

### 4.1 Invariants (asserted every tick in test builds)

1. No entity has negative health/energy/age; no NaN/Infinity anywhere.
2. Population counts equal entity registry counts per species.
3. Births − deaths = Δpopulation per interval (doc 19 §13).
4. Energy is conserved within documented losses; no free energy from
   reproduction, predation, or decay loops.
5. Entities stay inside world bounds; habitat constraints hold
   (fish in water) or a documented exception event fires.
6. Trait values stay within species ranges unless mutation event logged.

### 4.2 Property-based tests

Randomised worlds (seeded, reproducible) run headlessly for simulated
months asserting invariants, no crashes, no runaway population beyond
caps, and eventual stability or explained collapse. Shrinking enabled;
failing seeds become regression fixtures permanently.

### 4.3 Golden / scenario tests

Authored scenarios with expected outcomes in ranges, not exact counts
(exactness is for determinism tests): "foxes introduced → rabbits
decline within 20 days in ≥90% of 50 seeds". These encode the biology
claims missions rely on (doc 18) and fail loudly if tuning breaks them.

### 4.4 Determinism tests

Same world + seed + event log → identical state hash at day 10/30,
across Windows/macOS/Linux CI runners and across CPU architectures we
ship. Floating-point discipline: fixed timestep, ordered iteration,
no platform-dependent math in sim core, or documented tolerance with
hash on quantised state.

## 5. Content tests

Per doc 20 §7, in CI on every content change:

- Schema, references, reciprocity, missing languages, asset budgets.
- Every mission's documented solution paths succeed headlessly within
  time budget; goal predicates are neither trivially true at start
  nor unsatisfiable.
- Every species can survive in at least one bundled world (no species
  that instantly dies everywhere — a classic authoring bug).
- Glossary coverage for every concept tag; reading-level lint warnings
  reported, failures only on missing content.

## 6. File, pack, and migration tests

- Round-trip: save → load → save is byte-stable except timestamps;
  state hash identical.
- Migration: fixture worlds from every shipped format version load,
  migrate, and preserve entities/rules/journal (doc 17 §15).
- Corruption: truncated, bit-flipped, wrong-checksum, oversized, and
  hostile files (zip bombs, path traversal, script payloads) are
  rejected safely with friendly errors (doc 24). Fuzz the importer.
- Export validation: CSV/JSON schema checks, PDF renders with Persian
  shaping, PNG dimensions/scale correct (doc 19 §10).
- Pack verification: tampered pack refused; missing pack degrades
  gracefully with explanation.

## 7. End-to-end UI tests

Critical journeys, automated on the real app shell:

1. First run: language pick (fa and en) → home → first mission → goal.
2. Sandbox: template → place 3 species → play → inspect → undo →
   save → reopen → state matches.
3. Data: run → chart → compare A/B → export CSV → validate file.
4. Recovery: kill app mid-edit → relaunch → restore offer → restore.
5. Settings: language switch mid-mission preserves state; Calm Mode;
   text scale 200% without layout breakage (assertions + screenshots).

E2E tests use stable test IDs, seeded worlds, and fake clocks; flaky
tests are quarantined within 24 h with an owner and a fix-or-delete
deadline — a flaky suite teaches the team to ignore red.

## 8. Visual regression

- Screenshot suite: home, palette, inspector, mission stages, charts,
  settings — fa/en × light/dark × narrow/wide. Reviewed diffs, small
  tolerance for font rendering, zero tolerance for overlap/clipping.
- Canvas scenes: fixed-seed worlds rendered headlessly; compare with
  perceptual tolerance. Art changes update baselines via reviewed PR.
- Colour-vision simulation variants of chart/palette screens (doc 21).

## 9. Accessibility tests

Automated: axe-core (or equivalent) on every screen in E2E; contrast
token checks; focus-order snapshots; keyboard-only journey scripts.
Manual per release: NVDA, VoiceOver, Orca smoke (doc 21 §10);
200% scale pass; reduced-motion verification. A11y blockers block
release like crashes (doc 21 §11).

## 10. Performance tests

Reference weak machine profile (also emulated in CI throttling):
2 CPU cores, integrated GPU, 4 GB RAM, spinning-disk-class I/O.

| Scenario | Budget |
|---|---|
| Cold start to home | ≤ 3 s |
| Open 2,000-entity world | ≤ 2 s to interactive |
| Frame p95 at 1×, 2,000 entities | ≤ 33 ms (doc 17 §13) |
| Fast-forward 30 days headless | ≤ 20 s, cancellable |
| Memory, typical session | ≤ 600 MB |
| Installer / app size | ≤ 250 MB installed |

Perf tests run nightly on real low-end hardware where possible and on
throttled CI otherwise; regressions >10% on key metrics fail the
nightly and file an issue automatically. Adaptive quality must engage
before frame budget breaks — test asserts quality tier drops, not fps.

## 11. Compatibility matrix

| Platform | Versions | Notes |
|---|---|---|
| Windows | 10, 11 (x64) | Primary school/home target |
| macOS | Last 3 majors (arm64 + x64) | Notarised builds (doc 23) |
| Linux | Ubuntu LTS + Fedora current | AppImage + deb/rpm if feasible |
| Web (if shipped) | Evergreen Chrome/Edge/Firefox/Safari | Same content, reduced caps |

Each release: install/upgrade/uninstall test per platform, including
upgrade with existing worlds/profiles preserved, and offline launch
with network disabled.

## 12. Manual QA and playtesting

- Exploratory charters per release (30–60 min, themed: "break the
  pond", "lose my world", "confuse the mission").
- Mission playtests with target-age learners (doc 18 §14): observed,
  noted, consent from guardians/schools, no recording without consent.
- Teacher pilot: at least one classroom or homeschool group per major
  release before general availability.
- Bug reports from the app: user-initiated, shows exactly what will be
  sent, works as an exported file when offline (doc 24).

## 13. Defect management

Severities: S1 data loss/crash/security/child-safety (stop the line),
S2 core flow broken or wrong biology taught, S3 workaround exists,
S4 cosmetic. S1/S2 block release. Every fixed S1/S2 gets a regression
test. Known-issues list ships in release notes honestly.

## 14. Test data and fixtures

- Fixture worlds/species/missions live in `tests/fixtures/`, small,
  seeded, documented; no fixture depends on production content counts.
- No real child data in tests, ever. Synthetic profiles only.
- Fixture files from old app versions are kept forever for migration.

## 15. CI integration

Summary; pipeline detail in doc 23. PR gate: unit + invariants +
content validation + E2E critical journeys + a11y automated + visual
diff review. Nightly: property tests long runs, perf, compatibility
install tests, mutation testing (monthly). A red gate means stop and
fix; merging on red requires written exception from the release owner
and is recorded in the PR.

## 16. Acceptance criteria for a release

1. All PR gates green on the release commit; nightly green within 24 h.
2. No open S1/S2; S3 list reviewed and published as known issues.
3. Determinism, migration, and corruption suites pass on all OSes.
4. Perf budgets met on reference profile; size budget met.
5. Manual a11y smoke + keyboard journeys signed off in fa and en.
6. Playtest evidence attached for every new/changed mission.

## 17. Test environments and data safety

- CI runners are ephemeral; tests never touch production services —
  there are none in v1, and tests assert that (network-off test).
- Test artefacts (screenshots, logs) contain only synthetic data.
- Playtest data: notes are anonymised before entering the repo;
  consent forms stay with the project owner, not in git.
- Devices: at least one real low-end Windows laptop and one older
  Mac in the QA pool; emulators supplement, never replace, real
  hardware for performance and installer tests.

## 18. Regression discipline

- Every S1/S2 fix ships with a test that fails before and passes after;
  the PR links both runs.
- Regression suites are cumulative: tests are deleted only when the
  feature is deleted, with the deletion justified in the PR.
- Golden/scenario tests that start failing after tuning changes are
  investigated as biology questions first, test questions second —
  adjusting the expected range requires reviewer agreement that the
  new behaviour is more correct, recorded in the commit message.

## 19. QA sign-off checklist (per release)

- [ ] PR gates green on release commit; nightly green ≤24 h old
- [ ] Determinism, migration, corruption suites pass on all OSes
- [ ] Install / upgrade / uninstall verified per platform
- [ ] Keyboard-only journeys in fa and en
- [ ] Screen-reader smoke (NVDA, VoiceOver, Orca)
- [ ] 200% text scale, dark/high-contrast, Calm Mode passes
- [ ] Perf budgets on reference profile; size budget met
- [ ] New/changed missions have playtest evidence attached
- [ ] Known issues list reviewed and ready to publish
- [ ] Privacy network-off test passes in default configuration

## 20. Entry/exit criteria per stage

- Entry: feature complete behind flag or in branch, unit tests written
  with the code, content fixtures available, test IDs added.
- Exit: gates in §15 green, exploratory charter run for user-facing
  changes, defects triaged, evidence linked in the PR/stage report.
- A stage that exits with known S3 defects lists them explicitly;
  silent carry-over is treated as a reporting defect (doc 25 R8).
