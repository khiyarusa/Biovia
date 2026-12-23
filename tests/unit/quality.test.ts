import { describe, expect, it } from 'vitest';
import {
  QUALITY_PRESETS,
  evaluateGovernor,
  nextHigherTier,
  nextLowerTier,
  pickInitialTier,
} from '@/features/quality/quality';

describe('adaptive quality tiers', () => {
  it('defines all five tiers with capped pixel ratios', () => {
    for (const preset of Object.values(QUALITY_PRESETS))
      expect(preset.pixelRatioCap).toBeLessThanOrEqual(2);
  });
  it('potato uses fewer instances than ultra', () => {
    expect(QUALITY_PRESETS.potato.maxInstances).toBeLessThan(QUALITY_PRESETS.ultra.maxInstances);
  });
  it('lower quality means worse performance in the ladder', () => {
    expect(nextLowerTier('high')).toBe('medium');
    expect(nextLowerTier('potato')).toBe('potato');
    expect(nextHigherTier('ultra')).toBe('ultra');
  });
  it('picks conservative tiers for weak devices and reduced motion', () => {
    expect(pickInitialTier({ deviceMemory: 2 })).toBe('potato');
    expect(pickInitialTier({ prefersReducedMotion: true })).toBe('low');
    expect(pickInitialTier({ deviceMemory: 8, hardwareConcurrency: 8 })).toBe('high');
  });
  it('governor downgrades fast on slow frames and upgrades slowly', () => {
    const slow = evaluateGovernor('high', 40, 0);
    expect(slow).toEqual({ tier: 'medium', goodWindows: 0 });
    expect(evaluateGovernor('medium', 10, 28).tier).toBe('medium');
    expect(evaluateGovernor('medium', 10, 29)).toEqual({ tier: 'high', goodWindows: 0 });
  });
});
