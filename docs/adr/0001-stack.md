# ADR 0001 — Stack choice

Date: 2026-12-23
Status: accepted

## Decision
Vite + React 18 + strict TypeScript for the UI, Three.js for the 3D renderer (lazy-loaded from stage 04), Zustand + versioned local storage for persisted settings/progress, Vitest for unit tests, Playwright for E2E/visual checks, and a Tauri 2 shell scaffold in `apps/desktop`.

## Why
- Fast static build and simple Playwright screenshots.
- No backend, no account, no connected AI required for core exploration.
- Three.js is mature on WebGL2 and can fall back to a 2D explanation when WebGL is missing.
- Tauri keeps desktop packaging possible without changing the web app.

## Rejected alternatives
- Next.js SSR: unnecessary server surface for an offline-first lab.
- Babylon.js: heavier engine for the modest procedural scenes here.
- Electron: larger bundle and memory footprint on weak systems.

## Size notes
- React + Vite baseline is compressed and checked by `scripts/check-bundle.mjs`.
- Three.js is loaded only on the Explore screen (route-level code split) from stage 04.
