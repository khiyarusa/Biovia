# Stage 64 — Animation Everywhere

## Stage evidence

| Field | Content |
|---|---|
| Stage | 64 — Cinematic scale-change transitions, living idle in every lab, loading animation, surface motion audit |
| What changed | `ExplorePage.tsx`: section content remounts keyed by section; `styles.css`: shared `scaleInJourney` transform/opacity entry animation for lab mains, lively loading overlay pulse, genetics ambient backdrop, reduced-motion stop; `AmbientLife.tsx`: added genetics palette and wired `GeneticsLab.tsx` (last lab without ambient life) into the v2 scene shell. Stage 64 evidence captures a 3-frame zoom sequence (body → transitioning cell → settled cell) plus DNA step in FA. |
| Screenshots | `docs/screenshots/stage-64/` — home en/fa, body high en / potato fa, zoom frame 1 body en, frame 2 mid en, frame 3 settled en, DNA frame fa |
| Tests | Full unit suite 45 files / 233 passed; lint, typecheck, format, validate, build, check:bundle, check:perf pass; E2E in CI incl. visual-qa job |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.9 fps (57,572 tris / 104 draws), potato 6.8 fps (14,540 tris / 26 draws), DCL 146/161 ms. Transitions are transform/opacity-only and add no draw calls/triangles; entry 113.5 KB, lazy 477.3 KB gzip |
| Science added | None |
| Not tested | Real-GPU transition frame pacing; frame-sequence artifact is 3 stills from separate loads, not a video recording |
| Blockers | None |

## Surface-by-surface motion audit (vs Stage 43 inventory)

| Surface | Living idle / micro-interaction | Reduced motion |
|---|---|---|
| Home | aurora orb drift, ring spin, card rise-in | stopped |
| Body 3D | breathing, posture, heartbeat, organ FX, blood cells/motes, light shafts, grain | calm motion holds shader clock static |
| Tissue lab | contraction, nerve pulses, shimmer, flow, ambient layer | stopped |
| Cell lab | lipid shimmer, cytoplasm drift, cytoskeleton dash, transport gates, organelle anims | stopped |
| DNA lab | helix shimmer, transcription bubble, ribosome/tRNA, fold glow | JS tx fast-path + CSS stop |
| Organelle | nucleus pores/chromatin, cristae glow, vesicle traffic, digest/build cues | stopped |
| Micro / plants / ecology / evolution / genetics | ambient tier particles + scene fog; sun rays; tree pulses | stopped |
| Physiology | heart flow, neuron pulse, digestion journey, immune pulse, ambient layer | JS guards + CSS stop |
| Buttons / panels / dialogs | Stage 43 micro-interactions retained (transform/opacity first) | stopped |
| Loading states | progress bar + skeleton + lively pulse overlay | stopped |

## Honesty notes

- Continuous zoom between 3D scales is still section-switched with a cinematic
  transition cue, not a single continuous 3D morph; this is the existing
  architecture and is labelled honestly rather than claimed as a 3D morph.
- Weak tiers keep smoothness by density/tier reduction (particles, post FX),
  not by changing the CSS frame timing.
