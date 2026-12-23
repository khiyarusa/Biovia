# 23 — CI, Build & Release

## 1. Purpose

Biovia ships as installable apps for Windows, macOS, and Linux from a
single codebase, built and verified by CI — never hand-built on a
developer's machine and uploaded. This document defines the pipeline,
versioning, signing, update mechanism, and release process.

Non-negotiables:

- Every release artefact is built by CI from a tagged commit.
- A stage/version is "done" only with pushed commit + green CI +
  artefact evidence. Claims without links do not count.
- Heavy builds run on CI, not on weak developer/agent machines.
- Secrets (signing keys, tokens) live in CI secret storage only —
  never in the repo, docs, chat, or build logs (doc 24).

## 2. Repository and branching

- Single monorepo: app, simulation core, content, docs, tools.
- `main` is always releasable; short-lived feature branches; pull
  requests with review; no direct pushes to `main` except documented
  emergency fixes with retroactive PR.
- Conventional commit messages (`feat:`, `fix:`, `content:`, `docs:`)
  to drive changelog generation; content commits name strand/mission.
- Large binaries (art sources) via Git LFS or external asset storage
  with hashes in repo; clone stays usable on slow connections.

## 3. CI pipeline stages

```
PR opened
  ├─ lint + typecheck + format
  ├─ unit + invariants + content validation      (fast, <10 min)
  ├─ E2E critical journeys + a11y automated
  ├─ visual regression (fa/en × themes)
  └─ build smoke (all OSes, unsigned)
Merge to main
  ├─ full test suite + determinism cross-OS
  ├─ nightly: property long-runs, perf, install tests
  └─ preview build artefacts (unsigned, watermarked version)
Tag vX.Y.Z
  ├─ full suite on the tag
  ├─ signed builds per platform (§5)
  ├─ SBOM + checksums + provenance attestation
  └─ draft release → human approval → publish (§7)
```

Caching: dependency and compiler caches keyed by lockfiles; content
validation incremental by changed files but full on release tags.
Pipeline budget: PR feedback ≤15 min median; if it grows beyond,
split or parallelise — slow CI gets bypassed, and bypassed CI is worse
than no CI because it looks like safety.

## 4. Build matrix

| Platform | Artefacts | Arch |
|---|---|---|
| Windows 10/11 | NSIS installer + portable ZIP | x64 (arm64 if demand) |
| macOS | DMG + ZIP, notarised | arm64 + x64 (universal if size allows) |
| Linux | AppImage + .deb (+ .rpm if feasible) | x64 |
| Web (optional) | Static bundle | — |

One version number across platforms for a release. Platform-specific
hotfixes increment patch and note the platform scope in release notes.
Builds are reproducible where the toolchain allows: pinned
dependencies (lockfiles committed), pinned CI images, timestamps
normalised; reproducibility gaps are documented, not hidden.

## 5. Signing and trust

- **Windows:** Authenticode signing with an OV/EV certificate held by
  the project owner; CI accesses it via secret store/HSM-backed
  service. Unsigned Windows builds trigger SmartScreen warnings that
  destroy school adoption — signing is a release requirement, and its
  absence blocks a public release (internal previews may be unsigned
  and must say so in the filename).
- **macOS:** Developer ID signing + notarisation + stapling; hardened
  runtime; entitlements minimal and reviewed.
- **Linux:** checksums (SHA-256) published with the release; package
  signing where the format supports it.
- All artefacts: SHA-256 checksums file + SBOM (SPDX or CycloneDX) +
  build provenance attestation linking artefact → commit → workflow.
- Signing secrets are owner-held items. If they are unavailable, the
  release waits or ships explicitly as unsigned preview — the pipeline
  never silently skips signing and calls it a release.

## 6. Versioning

Semantic versioning for the app: `MAJOR.MINOR.PATCH`.

- MAJOR: breaking world-format or content-ID changes (with migration).
- MINOR: new missions/species/features, backward compatible.
- PATCH: fixes only.
- Content pack versions tracked separately (doc 20 §9) and reported in
  About and release notes with true counts.
- Pre-releases: `v1.0.0-beta.1` etc.; beta channel opt-in only.
- World `formatVersion` (doc 17 §15) increments independently and is
  never reused.

## 7. Release process

1. **Freeze:** string freeze (doc 20 §10) and feature freeze 1 week
   before a minor/major release; only S1/S2 fixes after.
2. **Release candidate:** tagged RC built by CI, full QA per doc 22
   §16, classroom pilot for major releases.
3. **Approval:** named release owner approves the draft release after
   checking: green CI on tag, signed artefacts, checksums, changelog,
   known issues, content counts, privacy/security notes (doc 24).
4. **Publish:** GitHub Release (or project site) with artefacts,
   checksums, SBOM, release notes in fa + en, system requirements,
   upgrade notes, and known issues. Notes are written for teachers
   and parents first, developers second.
5. **Announce:** only through channels the project controls; no
   tracking pixels, no forced update prompts to children.
6. **Monitor:** first 72 h watch for S1 reports; hotfix path (§9)
   ready. Rollback = re-point download/update channel to previous
   version; user worlds remain compatible by migration design.

## 8. Updates

- In-app update check is **opt-in, off by default for child profiles**,
  and never blocks use. Schools manage updates their way; offline use
  is fully supported forever for an installed version.
- Update packages are signed and verified before install; failed
  verification deletes the package and explains plainly.
- Delta updates if the framework supports them safely; otherwise full
  installer. Update never deletes worlds, profiles, or journals;
  upgrade tests prove it (doc 22 §11).
- No silent background downloads on metered connections; size shown
  before download; resume supported where feasible.

## 9. Hotfixes and rollback

- Hotfix branch from the release tag, minimal fix + regression test,
  expedited but not skipped CI, patch version bump, same signing.
- If a release corrupts data or breaks a platform: pull artefacts,
  publish a plain-language notice in fa/en, ship fixed patch, and
  write a blameless postmortem in the repo. Trust is the product.

## 10. Environments and secrets

| Secret | Held by | Used where |
|---|---|---|
| Windows signing cert | Owner | CI secret store |
| Apple Developer ID / notarisation | Owner | CI secret store |
| Release publishing token | Owner | CI, least privilege |
| Update signing key | Owner | CI secret store |

Rules: least-privilege tokens, rotation on team change, no secrets in
logs (CI masking verified), fork PRs never receive secrets, and
dependency updates arrive as reviewed PRs (automated proposals OK,
automated merges of major versions not OK).

## 11. Dependency management

- Lockfiles committed; `npm audit`/equivalent in CI; S1 vulnerabilities
  block release, others triaged with dates.
- Minimal dependency philosophy: simulation, charts, and content
  pipeline prefer first-party code over heavy frameworks (docs 17, 19).
- Licence audit in CI: only licences compatible with the project's
  open-source licence; notices generated into the app About screen.

## 12. Artefact retention

- Release artefacts and checksums retained permanently.
- PR/nightly artefacts retained 14–30 days, then deleted.
- Build logs retained per CI policy; logs must never contain secrets
  or user data.

## 13. Release notes template

```markdown
# Biovia X.Y.Z — <date>
## What's new (fa + en, plain language)
## New content: missions/species by strand (true counts)
## Fixes
## Known issues
## Upgrade notes (world compatibility, settings)
## Downloads + SHA-256 checksums
## Privacy/security notes (what changed, what didn't)
```

## 14. Acceptance criteria

1. Tagged release builds green on all platforms with signed artefacts,
   checksums, SBOM, and provenance published.
2. Clean-machine install + upgrade-with-worlds test passes per platform.
3. Update verification rejects a tampered package in test.
4. PR pipeline median ≤15 min; nightly completes and reports.
5. Release notes in fa + en with true content counts and known issues.

## 15. Open questions

- App stores (Microsoft Store / Mac App Store): later, only if review
  and child-safety policies fit; direct download remains primary.
- Auto-update framework choice follows the app-shell decision; this
  document's requirements bind whichever framework is chosen.

## 16. Pipeline implementation notes

- Workflow files live in the repo (`.github/workflows/` or equivalent)
  and are reviewed like code; changes to release workflows require
  release-owner review.
- Jobs are split so fast feedback (lint, unit, content) finishes in
  minutes while E2E/visual/performance run in parallel matrices.
- Matrix strategy: OS × arch only where artefacts differ; test suites
  run on all OSes for determinism, UI E2E on the primary OS per PR
  and all OSes nightly.
- Caches are keyed by lockfile hashes; cache poisoning from fork PRs
  is prevented by never restoring privileged caches into release jobs.
- Third-party CI actions are pinned by commit SHA, reviewed on update,
  and listed in the SBOM of the build environment.

## 17. Release checklist (owner)

- [ ] Tag matches version in app, content packs, and changelog
- [ ] Full suite green on the tag; nightly green within 24 h
- [ ] Signed artefacts for every platform; notarisation stapled
- [ ] Checksums, SBOM, provenance published with the release
- [ ] Install/upgrade tests passed on clean machines
- [ ] Release notes fa + en: features, true content counts, fixes,
      known issues, upgrade notes, privacy/security notes
- [ ] Update channel points at the new version only after approval
- [ ] Previous version remains downloadable for rollback
- [ ] 72 h monitoring rota named

## 18. Metrics for the pipeline itself

Tracked monthly: PR feedback time, flaky-test count, nightly pass
rate, time from tag to published release, escaped S1/S2 defects per
release. The pipeline is a product for the team; if it is slow or
flaky, fixing it outranks feature work, because every other quality
claim in these documents depends on it being trusted.

## 19. Rollback rehearsal

Once per minor release cycle, the team rehearses rollback on the
preview channel: publish a dummy build, re-point the channel to the
previous version, verify clients offer the older build and user data
survives. A rollback path that has never been exercised is assumed
broken; the rehearsal result is recorded with the release notes draft.

## 20. Artefact naming

Artefacts are named `Biovia-<version>-<platform>-<arch>.<ext>` with
`-unsigned-preview` appended when signing was not applied, so no one
can mistake a preview for a release. Checksums and SBOM files carry
the same version prefix. Download pages list size, platform, and
minimum OS version next to every artefact in fa and en.
