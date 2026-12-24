# Stage 49 — Body Scale

## Stage evidence

| Field | Content |
|---|---|
| Stage | 49 — Skin SSS approximation, anatomy layers with smooth transitions, living idle |
| What changed | `materials.ts`: `skinSubsurfaceMaterial` additive warm rim-shell approximation of skin scattering (high/ultra only, skipped on weak tiers). `bodyModel.ts`: layer state (`skin`/`muscular`/`skeleton`/`organs`/`all`) in `BodyViewState`, per-part `targetOpacity` with frame-rate-independent opacity easing, torso/head/limb skin fade + skin SSS shells, breathing chest scale, head bob, arm sway, subtle group posture sway; reduced-motion holds the pose. `Explore3D.tsx`: layer chip control inside the More panel (progressive disclosure), FA/EN layer keys added; `SceneEngine.pick` ignores faded-out parts. |
| Screenshots | `docs/screenshots/stage-49/` — home en dark / fa light, body high en, body ultra en, body high fa light, body potato fa, body-layers-muscle en |
| Tests | Full unit suite 38 files / 212 passed (scene 20); lint, typecheck, format, build, check:bundle pass; E2E in CI |
| Performance | Weak profile Chromium headless SwiftShader WebGL + 4x CPU: high 0.8 fps (57,572 tris / 102 draws), potato 6.5 fps (14,540 tris / 25 draws). DCL 929 ms high / 146 ms potato. Entry 111.6 KB gzip, lazy 461.1 KB gzip |
| Science added | None new; layer names and organ content reuse existing sourced atlas records with their labels |
| Not tested | Real-GPU SSS look; screenshot action for the layer click logged a Playwright timeout after the click but the PNG was captured |
| Blockers | None |

## Honesty notes

- Skin SSS is a **convincing approximation** (`[Simplification]`): an additive
  warm fresnel rim shell, not a real diffusion/profile subsurface shader.
  It is skipped on potato/low/medium tiers to protect budgets.
- Anatomy geometry remains procedural primitives (`[Illustrative]`, not to
  scale); layer transitions fade opacity smoothly rather than morphing meshes.
- Living idle (breathing, posture, arm sway) is a stylised motion cue, stopped
  under reduced motion.
