import { describe, expect, it } from 'vitest';
import { PLANT_STAGES, PLANT_FACTS } from '@/content/plants';
import { validatePlantData } from '@/content/plantsSchema';
import { nextGrowthStage, photosynthesis, stomataState, tropismBend } from '@/sim/plants';

describe('plant sims', () => {
  it('photosynthesis switches the limiting factor with the lowest resource', () => {
    expect(photosynthesis({ light: 5, co2: 90, water: 90 }).limitingFactor).toBe('light');
    expect(photosynthesis({ light: 90, co2: 5, water: 90 }).limitingFactor).toBe('co2');
    expect(photosynthesis({ light: 90, co2: 90, water: 5 }).limitingFactor).toBe('water');
  });

  it('darkness gives negative net oxygen (net respiration)', () => {
    const dark = photosynthesis({ light: 0, co2: 80, water: 80 });
    expect(dark.net).toBeLessThan(0);
    expect(dark.o2).toBe(0);
  });

  it('stomata open with light and water and close when dry or dark', () => {
    const open = stomataState({ light: 100, water: 100, co2: 10 });
    const closed = stomataState({ light: 0, water: 0, co2: 100 });
    expect(open.state).toBe('open');
    expect(closed.state).toBe('closed');
    expect(open.transpiration).toBeGreaterThan(closed.transpiration);
    expect(closed.openness).toBeGreaterThanOrEqual(0);
    expect(open.openness).toBeLessThanOrEqual(1);
  });

  it('growth stages progress in order and stop at seeds; tropism bend is bounded', () => {
    expect(nextGrowthStage(0)).toBe(1);
    expect(nextGrowthStage(2)).toBe(3);
    expect(nextGrowthStage(3)).toBe(3);
    expect(tropismBend(-1, true)).toBeLessThan(0);
    expect(tropismBend(1, true)).toBeGreaterThan(0);
    expect(Math.abs(tropismBend(1, true))).toBeLessThanOrEqual(30);
  });
});

describe('plant content', () => {
  it('validates stages and facts and rejects bad stage order', () => {
    const parsed = validatePlantData({ stages: PLANT_STAGES, facts: PLANT_FACTS });
    expect(parsed.stages.map((s) => s.id)).toEqual(['seed', 'sprout', 'flower', 'seeds']);
    expect(() =>
      validatePlantData({ stages: [...PLANT_STAGES].reverse(), facts: PLANT_FACTS }),
    ).toThrow(/must be seed/);
    expect(() =>
      validatePlantData({ stages: PLANT_STAGES, facts: [PLANT_FACTS[0]!, PLANT_FACTS[0]!] }),
    ).toThrow(/Duplicate/);
  });
});
