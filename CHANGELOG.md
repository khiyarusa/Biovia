# Changelog — Biovia

All notable changes are recorded here. Versioning follows PROGRESS.md stages.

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
