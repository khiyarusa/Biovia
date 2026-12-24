import { describe, expect, it } from 'vitest';
import { exposureFor, lightingFor } from '@/scene/lighting';
import { QUALITY_TIERS } from '@/features/quality/quality';

describe('cinematic lighting rig', () => {
  it('gives every tier a palette, fog, key/fill/rim and exposure', () => {
    for (const tier of QUALITY_TIERS) {
      const cfg = lightingFor(tier);
      expect(cfg.keyIntensity).toBeGreaterThan(0);
      expect(cfg.fillIntensity).toBeGreaterThan(0);
      expect(cfg.rimIntensity).toBeGreaterThan(0);
      expect(cfg.exposure).toBeGreaterThan(0.8);
      expect(cfg.fogDensity).toBeGreaterThan(0);
    }
  });
  it('enables shadows and shafts only on capable tiers', () => {
    expect(lightingFor('potato').shadows).toBe(false);
    expect(lightingFor('potato').shafts).toBe(false);
    expect(lightingFor('high').shadows).toBe(true);
    expect(lightingFor('ultra').shafts).toBe(true);
  });
  it('adapts exposure gently during zoom without blowing out', () => {
    const cfg = lightingFor('high');
    const near = exposureFor(cfg, 1.5);
    const far = exposureFor(cfg, 12);
    expect(near).toBeGreaterThanOrEqual(0.9 * cfg.exposure);
    expect(far).toBeLessThanOrEqual(1.15 * cfg.exposure);
    expect(near).not.toBe(Number.NaN);
  });
});
