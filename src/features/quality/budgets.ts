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
