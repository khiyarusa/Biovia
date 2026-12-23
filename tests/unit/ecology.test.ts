import { describe, expect, it } from 'vitest';
import { SPECIES } from '@/content/ecology';
import { energyPyramid, logisticStep, predatorPreyStep, validateFoodWeb } from '@/sim/ecology';

describe('ecology sims', () => {
  it('species library has producers, herbivores, predators, decomposers across habitats', () => {
    expect(SPECIES.some((s) => s.role === 'producer')).toBe(true);
    expect(SPECIES.some((s) => s.role === 'decomposer')).toBe(true);
    expect(SPECIES.some((s) => s.habitats.includes('desert'))).toBe(true);
    expect(SPECIES.some((s) => s.habitats.includes('pond'))).toBe(true);
  });
  it('food web validation requires a producer and energy pyramid applies 10% rule', () => {
    expect(validateFoodWeb(['rabbit', 'fox'], [100, 10]).valid).toBe(false);
    expect(validateFoodWeb(['grass', 'rabbit'], [1000, 100]).valid).toBe(true);
    expect(energyPyramid(1000, 3)).toEqual([1000, 100, 10]);
  });
  it('logistic growth approaches carrying capacity', () => {
    let p = 10;
    for (let i = 0; i < 200; i++) p = logisticStep(p, 0.4, 100, 0.1);
    expect(p).toBeGreaterThan(90);
    expect(p).toBeLessThanOrEqual(100);
  });
  it('predator-prey steps stay bounded and respond', () => {
    let s = { prey: 40, predator: 8 };
    for (let i = 0; i < 50; i++)
      s = predatorPreyStep(s, 0.05, {
        preyGrowth: 0.8,
        predation: 0.03,
        predatorDeath: 0.4,
        conversion: 0.015,
      });
    expect(s.prey).toBeGreaterThanOrEqual(0);
    expect(s.predator).toBeGreaterThanOrEqual(0);
  });
});
