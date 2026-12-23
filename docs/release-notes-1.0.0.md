# Biovia 1.0.0 release notes — 2026-12-23

## Verified in this release
- 40 stages (00–39) built with unit/E2E/visual evidence, stage reports and green CI on each stage commit.
- Bilingual Persian/English UI with CI key parity, RTL screenshots and content schema validation for every dataset.
- Continuous body → organ → tissue → cell → organelle → DNA/protein journey plus Genetics, Physiology, Ecology, Evolution, Microbiology and Plant labs; Missions with 30 curated missions; Quizzes (315-question bank), SM-2-lite flashcards, 33-term glossary, global fuzzy search, Free Lab/Gallery/presets/share cards, Creator corner, Help, offline service worker shell and migration framework.
- Accessibility: keyboard paths, focus outlines, ARIA live regions, axe zero-critical on 10 routes, reduced motion, high contrast, larger text, colorblind-safe palette, AA contrast tokens.
- Performance gates: entry JS ≤120 KB gzip, 3D chunk ≤180 KB gzip, CSS ≤25 KB gzip, 3D diagnostics inside triangle/draw-call budget (see PROGRESS.md for measured numbers).

## Simplified or illustrative
- Simulation models (natural selection, drift, speciation, photosynthesis, stomata, seasons, antibiotic resistance, microbiome, ecosystems, SRS scheduling) are labelled teaching toys, not research predictions.
- 3D body atlas uses procedural geometry and illustrative scale; not a medical atlas.

## Known limits / blockers
- **Desktop installers not built in this environment:** Tauri bundle config is ready for NSIS/MSI (Windows), DMG (macOS), AppImage+deb (Linux) with icons and metadata/version 1.0.0, but the container has no Rust/Cargo toolchain and no signing certificates. Any future desktop builds are unsigned unless certificates are supplied; Windows/macOS may show unsigned warnings.
- Real low-end hardware FPS could not be measured (SwiftShader software WebGL container lower bound only).
- Human science review is still open; sources are cited in data files.
- Full install matrix on clean VMs and real upgrade testing remain manual follow-ups.

## Release artifact (this release)
- `biovia-web-1.0.0.zip` — production web build (`dist/`) including service worker; `SHA256SUMS` lists checksums.
- Desktop installers are intentionally absent from this release (see known limits).

## فارسی (خلاصه)
نسخهٔ ۱٫۰٫۰ نخستین نسخهٔ کامل بیوویا است: سفر پیوستهٔ بدن تا DNA، آزمایشگاه‌های تکامل/میکروب/گیاه، مأموریت‌ها، آزمون‌ها، کارت‌های مرور، واژه‌نامه، جست‌وجو، آزمایشگاه آزاد، راهنما، پوستهٔ آفلاین و گزینه‌های دسترس‌پذیری. شبیه‌سازها اسباب‌بازی آموزشی برچسب‌خورده‌اند و محتوای پزشکی شخصی ندارد. بسته‌های دسکتاپ در این محیط ساخته یا امضا نشده‌اند (نبود Rust/گواهی)؛ بستهٔ وب با جمع کنترلی SHA256 منتشر شده است. بازبینی انسانی علوم و اندازه‌گیری FPS روی سخت‌افزار واقعی ضعیف هنوز باز است.
