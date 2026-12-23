import { QUALITY_PRESETS, type QualityTier } from '@/features/quality/quality';

export interface PerfBudget {
  initialJsKb: number;
  lazyChunkKb: number;
  maxTriangles: number;
  maxDrawCalls: number;
  targetFps: number;
}

/**
 * Release budgets per mode. Enforced by check-bundle (bundle sizes) and the
 * Playwright perf test (scene diagnostics vs 3D budgets). FPS proxy uses the
 * adaptive governor: slow synthetic frame times must step the tier down.
 */
export const PERF_BUDGETS: Record<'home' | 'explore3d' | 'labs', PerfBudget> = {
  home: { initialJsKb: 120, lazyChunkKb: 1500, maxTriangles: 0, maxDrawCalls: 0, targetFps: 60 },
  explore3d: {
    initialJsKb: 145,
    lazyChunkKb: 1500,
    maxTriangles: 250000,
    maxDrawCalls: 500,
    targetFps: 30,
  },
  labs: { initialJsKb: 145, lazyChunkKb: 1500, maxTriangles: 0, maxDrawCalls: 0, targetFps: 30 },
};

/**
 * v2 per-tier budgets (docs/budgets-v2.md). These become CI gates in Stage 63.
 * Frame ms is the target frame-time ceiling; startup is DOMContentLoaded on the
 * named weak profile. Texture budget is procedural map memory per scene.
 */
export interface TierBudget {
  frameMs: number;
  targetFps: number;
  drawCalls: number;
  triangles: number;
  textureMb: number;
  heapMb: number;
  startupMs: number;
}

export const V2_TIER_BUDGETS: Record<QualityTier, TierBudget> = {
  potato: {
    frameMs: 33.3,
    targetFps: 30,
    drawCalls: 70,
    triangles: 70000,
    textureMb: 8,
    heapMb: 96,
    startupMs: 2500,
  },
  low: {
    frameMs: 22.2,
    targetFps: 45,
    drawCalls: 100,
    triangles: 120000,
    textureMb: 16,
    heapMb: 128,
    startupMs: 2200,
  },
  medium: {
    frameMs: 16.7,
    targetFps: 60,
    drawCalls: 140,
    triangles: 200000,
    textureMb: 32,
    heapMb: 160,
    startupMs: 1800,
  },
  high: {
    frameMs: 16.7,
    targetFps: 60,
    drawCalls: 180,
    triangles: 300000,
    textureMb: 64,
    heapMb: 200,
    startupMs: 1500,
  },
  ultra: {
    frameMs: 16.7,
    targetFps: 60,
    drawCalls: 220,
    triangles: 400000,
    textureMb: 96,
    heapMb: 256,
    startupMs: 1500,
  },
};

export function budgetFor(tier: QualityTier): PerfBudget {
  const preset = QUALITY_PRESETS[tier];
  return {
    ...PERF_BUDGETS.explore3d,
    targetFps: preset.targetFps,
    maxDrawCalls: Math.round(preset.maxInstances / 5) + 60,
    maxTriangles: Math.round(preset.maxInstances * 250),
  };
}

/** Synthetic frame-time proxy: classify a frame time against tier budget. */
export function frameTimeVerdict(tier: QualityTier, avgFrameMs: number): 'ok' | 'slow' | 'fast' {
  const budget = 1000 / QUALITY_PRESETS[tier].targetFps;
  if (avgFrameMs > budget * 1.25) return 'slow';
  if (avgFrameMs < budget * 0.8) return 'fast';
  return 'ok';
}
