export const QUALITY_TIERS = ['ultra', 'high', 'medium', 'low', 'potato'] as const;
export type QualityTier = (typeof QUALITY_TIERS)[number];

export interface QualitySettings {
  tier: QualityTier;
  pixelRatioCap: number;
  maxInstances: number;
  antialias: boolean;
  shadows: boolean;
  bloom: boolean;
  fxaa: boolean;
  vignette: boolean;
  textureSize: number;
  labelDensity: number;
  targetFps: number;
}

export const QUALITY_PRESETS: Record<QualityTier, QualitySettings> = {
  ultra: {
    tier: 'ultra',
    pixelRatioCap: 2,
    maxInstances: 4000,
    antialias: true,
    shadows: true,
    bloom: true,
    fxaa: true,
    vignette: true,
    textureSize: 2048,
    labelDensity: 1,
    targetFps: 60,
  },
  high: {
    tier: 'high',
    pixelRatioCap: 2,
    maxInstances: 2500,
    antialias: true,
    shadows: true,
    bloom: true,
    fxaa: true,
    vignette: true,
    textureSize: 1024,
    labelDensity: 0.9,
    targetFps: 60,
  },
  medium: {
    tier: 'medium',
    pixelRatioCap: 1.5,
    maxInstances: 1500,
    antialias: true,
    shadows: false,
    bloom: false,
    fxaa: true,
    vignette: true,
    textureSize: 512,
    labelDensity: 0.75,
    targetFps: 60,
  },
  low: {
    tier: 'low',
    pixelRatioCap: 1.25,
    maxInstances: 800,
    antialias: false,
    shadows: false,
    bloom: false,
    fxaa: false,
    vignette: false,
    textureSize: 256,
    labelDensity: 0.5,
    targetFps: 45,
  },
  potato: {
    tier: 'potato',
    pixelRatioCap: 1,
    maxInstances: 300,
    antialias: false,
    shadows: false,
    bloom: false,
    fxaa: false,
    vignette: false,
    textureSize: 128,
    labelDensity: 0.3,
    targetFps: 30,
  },
};

export function nextLowerTier(tier: QualityTier): QualityTier {
  const i = QUALITY_TIERS.indexOf(tier);
  return QUALITY_TIERS[Math.min(QUALITY_TIERS.length - 1, i + 1)] ?? 'potato';
}

export function nextHigherTier(tier: QualityTier): QualityTier {
  const i = QUALITY_TIERS.indexOf(tier);
  return QUALITY_TIERS[Math.max(0, i - 1)] ?? 'ultra';
}

export function pickInitialTier(opts: {
  prefersReducedMotion?: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
}): QualityTier {
  if (opts.prefersReducedMotion) return 'low';
  if ((opts.deviceMemory ?? 8) <= 2) return 'potato';
  if ((opts.hardwareConcurrency ?? 8) <= 2) return 'low';
  if ((opts.deviceMemory ?? 8) <= 4) return 'medium';
  if ((opts.hardwareConcurrency ?? 8) <= 4) return 'medium';
  return 'high';
}

/** Simple hysteresis governor: downgrade fast, upgrade slowly. */
export function evaluateGovernor(
  tier: QualityTier,
  avgFrameMs: number,
  goodWindows: number,
): { tier: QualityTier; goodWindows: number } {
  const preset = QUALITY_PRESETS[tier];
  const budget = 1000 / preset.targetFps;
  if (avgFrameMs > budget * 1.25) return { tier: nextLowerTier(tier), goodWindows: 0 };
  if (avgFrameMs < budget * 0.8) {
    const next = goodWindows + 1;
    if (next >= 30) return { tier: nextHigherTier(tier), goodWindows: 0 };
    return { tier, goodWindows: next };
  }
  return { tier, goodWindows: 0 };
}

export interface PostFlags {
  bloom: boolean;
  fxaa: boolean;
  vignette: boolean;
}

export function postFlagsFor(tier: QualityTier): PostFlags {
  const p = QUALITY_PRESETS[tier];
  return { bloom: p.bloom, fxaa: p.fxaa, vignette: p.vignette };
}
