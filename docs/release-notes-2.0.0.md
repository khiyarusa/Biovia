# Biovia 2.0.0 — Release notes

Date: 2026-12-24 (version 2.0.0 single-source across package/Cargo/Tauri; published at https://github.com/khiyarusa/Biovia/releases/tag/v2.0.0 in Stage 69).

## Verified in this release
- Stages 40–69 of the v2 combined huge update: design system 2.0, spacious shell, animated UI, graphics engine tiers, procedural PBR materials, cinematic lighting, post-processing chain, GPU-instanced particles, body/organ/tissue/cell/organelle/DNA scale refreshes, micro/plants/ecology/evolution/physiology graphics refresh.
- Spacious canvas-dominant explore (≥75% viewport desktop & mobile), floating panels, mobile bottom sheets, exactly three home choices.
- Biology depth: 18/18 atlas parts with expert layers, 5 tissue scenes, 6 molecular facts with ranged `[Estimate]` numbers, 8 cell misconception cards, 51 glossary terms, 319 quiz questions, 30 missions; full FA/EN parity (996+ keys) and RTL.
- Guided first journey home → body → heart → cell → DNA in EN and FA (timed E2E < 120 s), keyboard-only path, 3D scene text alternative, 2D WebGL fallback.
- Accessibility: contrast ratios ≥ 6.0 light/dark, axe zero-critical across routes, reduced motion, high contrast, larger text, colorblind-safe palette, Persian numerals.
- Runtime lightness: lazy route chunks, idle+intent prefetch (never from home), quality tiers potato–ultra, auto-degrade governor, hidden/off-screen pause, disposal on exit, battery-saver tier step, perf gate in CI (entry ≤145 KB gzip, DCL/heap/draw-call/triangle budgets) and visual-QA artifact job.
- Weak-profile measurements (Chromium headless SwiftShader software WebGL + 4× CPU throttle): body high ~0.7–0.9 fps, body potato ~7–8 fps (14,540 tris / 26 draws); entry JS ~113 KB gzip, lazy ~478 KB across 31 chunks.

## Simplified or illustrative (honest labels)
- 3D body/organs use procedural primitives with illustrative scale and anatomy, not a licensed medical atlas.
- Skin SSS is a warm rim-shell approximation; reflections use an env probe, not SSR/ray tracing; refraction is material transmission, not a screen-space pass.
- SVG/DOM labs (tissue, cell, organelle, DNA, micro, plants, ecology, evolution, physiology, genetics) are animated illustrations, not 3D PBR; zoom between scales is a cinematic section transition, not a continuous 3D morph.
- Toy simulations remain labelled teaching models; no diagnosis, treatment or medical advice.

## Known limits / owner-only items
- Real-GPU and physical-device FPS not measured (software WebGL container lower bound only).
- Independent human biology review remains open (sources cited in data).
- Human screen-reader pass (NVDA/VoiceOver) not performed.
- Visual QA diff is manifest-based human review, not pixel-threshold regression.
- Desktop Tauri installers are built **unsigned** on GitHub Actions runners (NSIS `.exe`, MSI, DMG arm64, AppImage, deb) because no signing certificates are supplied; Windows/macOS may show unsigned warnings. Clean-VM install/upgrade runs on physical OSes were not performed here.
- Installer names, sizes and SHA-256 checksums are recorded in `docs/release-checksums-2.0.0.txt` and attached as `SHA256SUMS` on the published GitHub Release; verified locally 9/9 with `sha256sum -c`.

## Release artifacts
- Web: `biovia-web-2.0.0.zip` (production `dist/` with service worker + `RELEASE_NOTES.md`).
- Desktop unsigned: `Biovia_2.0.0_x64-setup.exe` (NSIS), `Biovia_2.0.0_x64_en-US.msi`, `Biovia_2.0.0_aarch64.dmg`, `Biovia_2.0.0_amd64.AppImage`, `Biovia_2.0.0_amd64.deb`.
- Checksums: `SHA256SUMS` attached to Release v2.0.0 (rebuilt from tag `v2.0.0` workflow run 51547086566; verified locally 9/9 with `sha256sum -c`), copy committed at `docs/release-checksums-2.0.0.txt`. Each desktop artifact includes an `UNSIGNED-<platform>.txt` note.

## Release page screenshots
- `docs/screenshots/release-2.0/` — home, body body-scale, organ, tissue, cell, DNA, mobile and FA examples.

## فارسی (خلاصه)
نسخهٔ ۲٫۰٫۰ به‌روزرسانی بزرگ گرافیکی بیوویا است (بدون گیم‌پلی): مواد PBR رویه‌ای، نورپردازی سینمایی، پس‌پردازش، ذرات GPU، صحنه‌های زنده در همهٔ مقیاس‌ها، رابط جادار با شیت‌های موبایل، سفر راهنمای تازه‌کار، عمق زیستی بیشتر با منابع و برچسب صداقت، فارسی/انگلیسی کامل و دسترس‌پذیری آزموده‌شده. شبیه‌سازها و شکل‌های سه‌بعدی تصویری/ساده‌شده و برچسب‌خورده‌اند. FPS روی GPU واقعی، بازبینی انسانی علوم، آزمون صفحه‌خوان انسانی و نصب‌کننده‌های دسکتاپ (بدون امضا مگر با گواهی) محدودیت‌های صادقانهٔ ثبت‌شده‌اند.

Created by **Amin** — Telegram [@mozrd](https://t.me/mozrd) · Rubika @angosht0.
