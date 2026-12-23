# 24 — Security & Privacy

## 1. Purpose and stance

Biovia is used by children, on family and school computers, often
offline. The safest data is data never collected. This document sets
the security and privacy architecture: local-first, no accounts, no
telemetry, no ads, no third-party trackers — and treats imported
world files as untrusted input.

Privacy is a feature we can prove: the app works fully with the
network cable unplugged. Any future online feature requires a new
design, explicit consent, and an update to this document *before*
implementation.

## 2. Data inventory (complete)

| Data | Where | Leaves device? |
|---|---|---|
| Worlds, snapshots, journals, notes | Local files / app data | Only if user exports/shares the file |
| Local profiles (nickname, avatar choice) | Local app data | No |
| Mission progress, mastery, hints used | Local app data | Only via user-initiated export |
| Settings (language, calm mode, scale) | Local app data | No |
| Crash logs | Local, user-viewable | Only if user sends them |
| Update check (if enabled) | Version request to update server | Version + OS only, opt-in |
| Author nickname in exported world | Inside the file user shares | User's choice, strippable |

There is no other data. No analytics SDK, no advertising ID, no
fingerprinting, no cloud sync, no account system in v1. If a future
feature needs data not in this table, this table changes first, in a
reviewed PR, with the consent design attached.

## 3. Child safety principles

- No chat, no comments, no user-to-user contact, no public profiles.
- No external links from child-facing surfaces except a parent/teacher
  section behind a simple adult gate (e.g. hold-and-answer), and even
  there, links are to project-controlled pages only.
- No purchases, no ads, no loot mechanics, no dark patterns, no
  streak pressure (doc 18 §8).
- Shared worlds are files exchanged through channels families/schools
  already control; Biovia provides no discovery or messaging layer.
- Content is reviewed for age-appropriateness (doc 20); Calm Mode
  (doc 18 §12) is always available.
- Design references: COPPA and GDPR-K principles applied globally as
  a floor, regardless of where a given user lives. Legal review is
  required before any online feature or any distribution change that
  affects children's data.

## 4. Threat model

Assets: user's worlds and journals (integrity/availability), the
device (no code execution from content), signing keys and release
pipeline (supply chain), and trust (no surprise data collection).

| Threat | Example | Mitigation |
|---|---|---|
| Malicious world file | Zip bomb, path traversal, script payload | §5 import sandbox |
| Tampered content pack | Modified species/mission data | Hash verification, refuse on mismatch |
| Tampered update | MITM / compromised mirror | Signed updates, verify before install (doc 23) |
| Supply-chain compromise | Malicious dependency, CI secret leak | Lockfiles, audit, least-privilege CI (doc 23 §10–11) |
| Privacy leak via export | Nickname/notes in shared file | Export preview + strip options (doc 17 §16) |
| Local snooping | Shared family computer | Multiple local profiles; honest note that profiles are convenience, not security |
| Resource exhaustion | 5,000-entity world on weak laptop | Caps, adaptive quality, cancellable fast-forward |

Out of scope: protecting against an attacker with full device control;
nation-state adversaries. We do not claim protections we don't provide.

## 5. Import safety (worlds, packs, class sets)

Every imported file is untrusted, including from teachers and friends:

1. Size limits before decompression (world ≤25 MB, doc 17 §13);
   decompression caps per entry and total (zip-bomb defence).
2. Archive entries: no absolute paths, no `..` traversal, no symlinks,
   allow-listed entry names and extensions only.
3. Schema validation of all JSON/YAML; unknown fields preserved but
   never executed; unknown entity types become placeholders.
4. No executable content: no scripts, no HTML, no macros, no external
   references (URLs in content are inert text, never fetched).
5. Behaviour blocks (doc 17 §9) are a closed, declarative block set
   interpreted by the simulation; they cannot access files, network,
   or OS APIs by construction.
6. Images decoded with size/dimension caps in a sandboxed decoder;
   metadata (EXIF) stripped on import and export.
7. Checksums verified where present; mismatch = friendly refusal with
   explanation, never partial silent load.
8. Fuzzing of all parsers in CI (doc 22 §6); parser crashes are S1.

QR-code class sets (doc 18 §10) decode to the same validated schema
with stricter size limits; a QR code can select missions, never inject
code or settings beyond the class-set schema.

## 6. Application security

- Least privilege: the app requests no admin rights, no microphone,
  no camera, no contacts, no location. File access via OS pickers or
  the app's own data directory.
- If the shell is Electron/Tauri-class: context isolation on, node
  integration off in renderer, strict CSP, no remote code, navigation
  locked to bundled pages, external links via OS browser from the
  adult section only.
- Auto-update and any network call use TLS with certificate
  verification; no custom crypto anywhere — platform libraries only.
- Local data at rest relies on OS account protection; we say so
  plainly instead of inventing weak in-app encryption. Optional
  profile PIN is a convenience lock, labelled as such, never marketed
  as security.
- Secure deletion: deleting a world/profile removes files and recovery
  slots; exports the user already shared are outside our control and
  the UI says so honestly.

## 7. Network behaviour (complete list)

In v1 the app makes network requests only for:

1. Opt-in update check/download (doc 23 §8) — off by default for
   child profiles; sends app version and OS, nothing else; server
   logs minimised and retention documented by the operator.
2. Nothing else. No telemetry, no crash reporting service, no font or
   asset CDN, no licence phone-home.

A network monitor test in QA verifies zero outbound connections in
default configuration (doc 22). The About screen states this in plain
fa/en language a parent can verify.

## 8. Privacy UX

- First run: one short screen, fa/en, "Your worlds stay on this
  device. No account. No ads." with a link to the full policy for adults.
- Export/share always previews contents and offers stripping
  (nickname, notes, journal) before the file is created.
- Delete controls are easy to find: delete world, delete profile,
  delete all data (with export-first offer). No retention dark patterns.
- Privacy policy: plain-language fa + en, versioned in the repo,
  changes announced in release notes; policy describes the table in
  §2 exactly — if they ever disagree, that's an S1 defect.

## 9. Supply-chain and release security

Per doc 23: signed artefacts, checksums, SBOM, provenance, pinned
dependencies, audited licences, least-privilege CI tokens, secrets in
CI secret storage only, fork PRs without secrets. Signing-key
compromise playbook: revoke, rotate, re-sign, publish notice in fa/en,
postmortem. Dependency compromise playbook: pin back, audit exposure,
patch release.

## 10. Vulnerability handling

- Security contact published in the repo (`SECURITY.md`) and About.
- Reports acknowledged within 72 h; S1 (code execution, data loss,
  child-safety) triaged immediately, patch expedited per doc 23 §9.
- Coordinated disclosure: fix first, credit reporters who wish it,
  no legal threats against good-faith research.
- Security fixes are never paywalled or bundled behind feature updates.

## 11. Compliance notes

- COPPA / GDPR-K / local equivalents: v1 collects no personal data,
  which is the strongest compliance posture; legal review still
  required before launch in each distribution channel and before any
  online feature.
- Accessibility compliance (WCAG) is specified in doc 21.
- Content licensing compliance in doc 20 §8; dependency licences in
  doc 23 §11.

## 12. Acceptance criteria

1. Default install makes zero network connections (verified by test).
2. Hostile-file suite (zip bomb, traversal, script payload, oversized,
   corrupt) rejected safely; fuzzers run clean in CI.
3. Export preview accurately lists file contents; stripping works.
4. Tampered pack/update refused with friendly explanation.
5. Delete-all removes worlds, profiles, recovery data verifiably.
6. Privacy policy (fa/en) matches §2 inventory exactly at release.

## 13. Open questions

- Optional encrypted backup/export with user-held passphrase: only if
  usability for families is proven; weak passphrase UX can cause data
  loss worse than the threat.
- School-managed deployment (MSI, managed settings): desirable; must
  not introduce student-data collection by the back door.

## 14. Secure development practices

- Threat-model review for any feature touching files, network, or
  user-generated content; the review notes land in the PR.
- Code review checklist includes: input validation, path handling,
  no secret logging, no new network calls without doc update,
  dependency licence/security check.
- Static analysis and dependency auditing in CI (doc 23 §11);
  findings triaged with dates, S1 findings block release.
- Fuzz targets maintained for every parser (world, pack, class set,
  CSV import if added); fuzz corpus grows with every crash found.
- Developers never test with real child data; synthetic fixtures only
  (doc 22 §14).

## 15. Incident response

1. Confirm and scope: what data, which versions, which platforms.
2. Contain: pull artefacts/update channel if distribution is the vector.
3. Fix and verify: patch + regression/hostile-file tests.
4. Communicate: plain-language fa/en notice — what happened, what it
   means for families/schools, what to do — published where downloads
   live and in release notes. No minimising, no blame-shifting.
5. Postmortem in the repo within two weeks: cause, timeline, fixes,
   and which document/checklist changed so it cannot recur silently.

Because v1 collects no user data, most incidents are integrity
(tampered artefacts) rather than breach scenarios; the playbook covers
both, and the no-data architecture keeps the blast radius small.

## 16. Privacy/security review gates

- New network call, new data field, new third-party dependency with
  network access, or new sharing surface → mandatory update to §2/§7
  and security review before merge.
- Release gate: network-off test, hostile-file suite, export-preview
  accuracy, and privacy-policy-to-inventory match (doc 22 §19).
- Annual review of this document against the shipped product; drift
  between document and reality is treated as a defect, not paperwork.

## 17. Data retention summary

Local data is retained until the user deletes it; there is no server
copy to expire. Recovery/autosave slots rotate automatically (doc 17
§14) and are removed with their world/profile. Update-server logs, if
the update feature is enabled by the user, are retained by the
operator for the minimum period needed for abuse prevention and the
period is stated in the privacy policy. Backups are the user's files,
under the user's control, by design.

## 18. Transparency commitments

- The About screen states, in plain fa/en: no account, no ads, no
  telemetry, worlds stay on this device, and how to verify (offline use).
- Release notes call out any privacy/security-relevant change first,
  before feature highlights.
- If a future version ever changes the data inventory (§2), the app
  itself explains the change before the new behaviour activates and
  offers to keep the old behaviour where feasible.
- Security advisories, when needed, are published in fa and en with
  the same prominence as release announcements.

## 19. Reviewer checklist (security/privacy)

- [ ] Data inventory (§2) still complete and accurate
- [ ] Network list (§7) still complete; network-off test green
- [ ] Import validation covers every new file type or field
- [ ] Export preview matches actual file contents
- [ ] No new secret, token, or signing material in repo or logs
- [ ] Child-safety surfaces unchanged or re-reviewed
- [ ] Privacy policy fa/en matches shipped behaviour
