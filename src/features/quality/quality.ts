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
  dof: boolean;
  grain: boolean;
  envMap: boolean;
  volumetric: boolean;
  maxParticles: number;
  shadowMapSize: number;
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
    dof: true,
    grain: true,
    envMap: true,
    volumetric: true,
    maxParticles: 320,
    shadowMapSize: 2048,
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
    dof: true,
    grain: true,
    envMap: true,
    volumetric: true,
    maxParticles: 220,
    shadowMapSize: 1024,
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
    dof: false,
    grain: false,
    envMap: true,
    volumetric: false,
    maxParticles: 120,
    shadowMapSize: 512,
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
    dof: false,
    grain: false,
    envMap: false,
    volumetric: false,
    maxParticles: 60,
    shadowMapSize: 256,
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
    dof: false,
    grain: false,
    envMap: false,
    volumetric: false,
    maxParticles: 30,
    shadowMapSize: 128,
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
