import { describe, expect, it } from 'vitest';
import {
  QUALITY_PRESETS,
  evaluateGovernor,
  nextHigherTier,
  nextLowerTier,
  pickInitialTier,
  postFlagsFor,
  type QualityTier,
} from '@/features/quality/quality';
import { V2_TIER_BUDGETS } from '@/features/quality/budgets';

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
  it('post effects follow the tier ladder', () => {
    expect(postFlagsFor('ultra')).toEqual({ bloom: true, fxaa: true, vignette: true });
    expect(postFlagsFor('medium')).toEqual({ bloom: false, fxaa: true, vignette: true });
    expect(postFlagsFor('potato')).toEqual({ bloom: false, fxaa: false, vignette: false });
  });
  it('governor downgrades fast on slow frames and upgrades slowly', () => {
    const slow = evaluateGovernor('high', 40, 0);
    expect(slow).toEqual({ tier: 'medium', goodWindows: 0 });
    expect(evaluateGovernor('medium', 10, 28).tier).toBe('medium');
    expect(evaluateGovernor('medium', 10, 29)).toEqual({ tier: 'high', goodWindows: 0 });
  });
  it('v2 tier budgets exist for every tier and tighten on weak tiers', () => {
    const order: QualityTier[] = ['potato', 'low', 'medium', 'high', 'ultra'];
    for (const tier of order) {
      expect(V2_TIER_BUDGETS[tier].frameMs).toBeCloseTo(1000 / QUALITY_PRESETS[tier].targetFps, 0);
      expect(V2_TIER_BUDGETS[tier].startupMs).toBeGreaterThan(0);
    }
    for (let i = 1; i < order.length; i++) {
      const prev = V2_TIER_BUDGETS[order[i - 1]!];
      const cur = V2_TIER_BUDGETS[order[i]!];
      expect(cur.triangles).toBeGreaterThanOrEqual(prev.triangles);
      expect(cur.drawCalls).toBeGreaterThanOrEqual(prev.drawCalls);
      expect(cur.textureMb).toBeGreaterThanOrEqual(prev.textureMb);
      expect(cur.heapMb).toBeGreaterThanOrEqual(prev.heapMb);
    }
  });
});
