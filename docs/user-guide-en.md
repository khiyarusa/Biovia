# Biovia 1.0.0–2.0 (in progress) — User guide (English)

Biovia is a local-first, bilingual biology lab. No account, server or internet is required after the first load.

## Home
Home has exactly three choices:
1. **Explore** — the continuous zoom from body to DNA plus Cell, DNA & protein, Genetics, Physiology, Ecology, Evolution, Micro and Plant labs.
2. **Missions** — three learning paths (Curious Kid 9–12, School 13–18, Deep Diver adult) with 30 missions, hint tiers, XP, badges and local resume.
3. **Library** — Quizzes, Flashcards, Glossary, Free Lab, Gallery, Creator corner, Help and Settings.

## Explore
- **Body atlas:** 3D body (WebGL2, optional WebGPU) with organ picking, layer filters, explode/fade/isolate/X-ray/slice, guided tours and a 2D fallback when WebGL is unavailable. A Performance panel shows triangles, draw calls, FPS and quality tier.
- **Cell / DNA / Genetics / Physiology / Ecology / Evolution / Micro / Plant labs:** interactive simulators, sourced cards, honesty labels and bilingual copy. Every lab exposes a keyboard/text mirror for pointer content.
- Switch Persian/English from the top bar; RTL mirrors layout automatically. Search in the top bar finds parts, organelles, species, glossary terms and missions in both languages with fuzzy typo tolerance.

## Missions
Open a path, pick a mission, complete its objectives (select part, run activity, answer check), reveal hints one tier at a time, and finish for XP and badges. Progress is stored locally; reset asks for confirmation. Parent & teacher view prints a local progress summary.

## Library
- **Quizzes:** Quick 5, Topic test (10) and Exam simulation (20, optional 10-min timer). Every answer shows an explanation and an Explore link.
- **Flashcards:** SM-2-lite spaced repetition with Again/Hard/Good/Easy ratings and due queue.
- **Glossary:** 33 hand-authored FA/EN terms with examples and sources.
- **Free Lab & Gallery:** spawn cells/organelles/organisms/parts, adjust scale/position/colour, save scenes, load presets, rename/delete, export PNG/JSON, generate share card image and FA/EN captions.
- **Creator corner:** credits Amin (Telegram @mozrd, Rubika @angosht0), honesty-label explainer, licences and version.
- **Help & Settings:** guide, FAQ, troubleshooting, release notes; theme, density, language, reduce motion, high contrast, larger text, colorblind-safe palette, Persian numerals and quality tier.

## Offline
The web service worker caches the app shell (`biovia-shell-v1`) after first load. Reloading offline serves the cached shell; your progress, scenes, quiz stats and settings remain on this device.

## Honesty labels
Every claim carries one of: Verified fact, Simplification, Illustrative, Estimate, Not medical advice, Planned. Simulators are teaching toys; nothing is medical advice.


## What's new in v2 (stages 40–69)

- **First journey:** a floating guide walks a beginner home → body → heart → cell → DNA; dismiss or finish it and it stays closed on this device.
- **Explore body:** layers (skin/muscle/skeleton/organs) and the body-system filter now live behind **More**; the default panel stays uncluttered. Advanced depth (organ expert paragraphs, "Tell me more") appears only when you tap a part.
- **Tissue lab:** new **Tissue lab** section with epithelium, muscle, nerve, blood and bone scenes.
- **Living cells and organelles:** six cell types (animal, plant, bacteria, neuron, muscle, red blood cell), animated membrane/cytoplasm/cytoskeleton, organelle detail animations and hidden "Numbers at this scale".
- **DNA & protein:** base legend, animated transcription bubble, ribosome/tRNA and folding glow; guided central-dogma path stays the same tabs.
- **Graphics & performance:** PBR procedural materials, cinematic lighting, optional post-processing toggle, GPU-instanced particles, auto quality tiers (potato–ultra) with auto-degrade, battery-saver tier reduction, and pause/dispose off-screen. If 3D is slow choose a lower tier or turn off Post-processing in Settings.
- **Languages & accessibility:** 3D scene text alternative, keyboard-only full journey, touch pinch zoom, mobile bottom sheets, larger text/high contrast/colorblind-safe/reduced-motion options.
