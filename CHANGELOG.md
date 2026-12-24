# Changelog — Biovia

All notable changes are recorded here. Versioning follows PROGRESS.md stages.

## [2.0.0] — 2026-12-24

### Added

- Stages 40–69 v2 combined huge update: design system 2.0, spacious canvas-dominant shell, animated UI with reduced motion, adaptive quality tiers (potato–ultra), procedural PBR materials, cinematic lighting, optional post-processing chain, GPU-instanced particles, living body/organ/tissue/cell/organelle/DNA visuals, refreshed micro/plants/ecology/evolution/physiology labs.
- Deeper hand-authored biology (18/18 atlas expert layers, 5 tissue scenes, molecular facts with ranged estimates, expanded glossary/quiz bank, misconception cards) hidden behind progressive disclosure.
- Beginner first journey (home → body → heart → cell → DNA in FA/EN), touch pinch zoom and mobile bottom sheets, full FA/EN parity and accessibility hardening.
- Release workflow `.github/workflows/release.yml`: web bundle and unsigned Tauri desktop bundles built on GitHub Actions runners with combined SHA256SUMS artifact; tag pushes publish the release.

### Changed

- Version raised to 2.0.0 single-source across package.json, package-lock.json, Cargo.toml and tauri.conf.json.
- In-app Help release notes show 2.0.0 (docs/release-notes-2.0.0.md); docs/guides/FAQ/troubleshooting updated FA/EN.

### Known limits

- Desktop bundles are unsigned unless signing certificates are supplied; real-GPU/device FPS, human screen-reader pass and independent biology review remain open gaps.

## [1.0.0] — 2026-12-23

### Added

- Stages 00–39: foundations, design system, zoom state, WebGL body atlas with adaptive quality and 2D fallback, cell/DNA/genetics/physiology/ecology/evolution/micro/plant labs.
- Missions engine with 3 paths, 30 missions, hints, XP, badges and parent/teacher printable summary.
- Library: 315-question quiz bank with quick/topic/exam modes, SM-2-lite flashcards, 33-term glossary, Free Lab with presets/gallery/share cards, Creator corner (Amin, @mozrd, @angosht0), Help, Settings.
- FA/EN parity, content validators, fuzzy global search, offline service worker shell (`biovia-shell-v1`), versioned data migration framework.
- Accessibility and weak-system options: focus styles, reduce motion, high contrast, larger text, colorblind-safe palette, per-mode perf budgets and 3D diagnostics.

### Changed

- Version raised to 1.0.0 single-source across package.json, Cargo.toml and tauri.conf.json.
- Library page lazy-loaded to keep initial JS under the 120 KB gzip budget; GlobalSearch lazy-loaded.

### Known limits

- Desktop Tauri bundles (NSIS/MSI/DMG/AppImage/deb) configured but not built/signed here (no Rust toolchain/certs); web bundle shipped with checksums.
- Science review and real low-end hardware FPS remain open.
