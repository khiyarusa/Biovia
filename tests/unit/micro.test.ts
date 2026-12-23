import { describe, expect, it } from 'vitest';
import {
  BACTERIA_SHAPES,
  BACTERIA_STRUCTURES,
  GROWTH_EXAMPLES,
  VIRUS_CELL_COMPARE,
  VIRUS_CYCLE,
} from '@/content/micro';
import { validateMicroData } from '@/content/microSchema';
import {
  doubleCount,
  logisticGrowthCurve,
  nextVirusStep,
  resistanceStep,
  runAntibioticCourse,
} from '@/sim/micro';

describe('microbiology sims', () => {
  it('binary fission doubling matches hand calculation', () => {
    // 100 cells doubling every 20 min for 60 min = 100 * 2^3 = 800.
    expect(doubleCount(100, 20, 60)).toBe(800);
  });

  it('logistic growth rises then saturates at carrying capacity', () => {
    const curve = logisticGrowthCurve({
      initial: 1,
      capacity: 1000,
      doublingMinutes: 30,
      hours: 24,
      steps: 60,
    });
    expect(curve[0]!.count).toBeCloseTo(1, 0);
    expect(curve.at(-1)!.count).toBeGreaterThan(900);
    expect(curve.at(-1)!.count).toBeLessThanOrEqual(1000);
    expect(curve[30]!.count).toBeGreaterThan(curve[10]!.count);
  });

  it('resistance rises under antibiotic selection and falls without the drug', () => {
    let withDrug = { sensitive: 0.95, resistant: 0.05 };
    let withoutDrug = { sensitive: 0.95, resistant: 0.05 };
    for (let i = 0; i < 8; i++) {
      withDrug = resistanceStep(withDrug, { dose: 0.8, adherence: 0.8 });
      withoutDrug = resistanceStep(withoutDrug, { dose: 0, adherence: 0 });
    }
    const frac = (s: { sensitive: number; resistant: number }) =>
      s.resistant / (s.sensitive + s.resistant);
    expect(frac(withDrug)).toBeGreaterThan(0.05);
    expect(frac(withoutDrug)).toBeLessThan(0.05);
    for (const state of [withDrug, withoutDrug]) {
      expect(state.sensitive).toBeGreaterThanOrEqual(0);
      expect(state.resistant).toBeGreaterThanOrEqual(0);
      expect(state.sensitive + state.resistant).toBeLessThanOrEqual(1.0001);
    }
  });

  it('antibiotic course is deterministic and adherence lowers the burden index', () => {
    const full = runAntibioticCourse({ dose: 0.7, adherence: 1 }, 10, 4);
    const partial = runAntibioticCourse({ dose: 0.7, adherence: 0.2 }, 10, 4);
    expect(full).toEqual(runAntibioticCourse({ dose: 0.7, adherence: 1 }, 10, 4));
    expect(full.at(-1)!.total).toBeLessThan(partial.at(-1)!.total);
    expect(full.at(-1)!.resistantFraction).toBeGreaterThanOrEqual(0);
    expect(full.at(-1)!.resistantFraction).toBeLessThanOrEqual(1);
  });

  it('virus cycle order is attach, enter, replicate, assemble, release', () => {
    expect(VIRUS_CYCLE.map((s) => s.id)).toEqual([
      'attach',
      'enter',
      'replicate',
      'assemble',
      'release',
    ]);
    let step = 0;
    for (let i = 0; i < 8; i++) step = nextVirusStep(step, VIRUS_CYCLE.length);
    expect(step).toBe(VIRUS_CYCLE.length - 1);
  });
});

describe('microbiology content', () => {
  it('validates shapes, structures, growth examples, cycle and compare rows', () => {
    const parsed = validateMicroData({
      shapes: BACTERIA_SHAPES,
      structures: BACTERIA_STRUCTURES,
      growth: GROWTH_EXAMPLES,
      cycle: VIRUS_CYCLE,
      compare: VIRUS_CELL_COMPARE,
    });
    expect(parsed.shapes).toHaveLength(4);
    expect(parsed.cycle).toHaveLength(5);
    expect(parsed.compare.length).toBeGreaterThanOrEqual(3);
  });

  it('rejects out-of-order cycle, duplicate shapes and reversed doubling ranges', () => {
    expect(() =>
      validateMicroData({
        shapes: BACTERIA_SHAPES,
        structures: BACTERIA_STRUCTURES,
        growth: GROWTH_EXAMPLES,
        cycle: [...VIRUS_CYCLE].reverse(),
        compare: VIRUS_CELL_COMPARE,
      }),
    ).toThrow(/attach/);
    expect(() =>
      validateMicroData({
        shapes: [BACTERIA_SHAPES[0]!, BACTERIA_SHAPES[0]!],
        structures: BACTERIA_STRUCTURES,
        growth: GROWTH_EXAMPLES,
        cycle: VIRUS_CYCLE,
        compare: VIRUS_CELL_COMPARE,
      }),
    ).toThrow(/Duplicate bacteria shape/);
    expect(() =>
      validateMicroData({
        shapes: BACTERIA_SHAPES,
        structures: BACTERIA_STRUCTURES,
        growth: [{ ...GROWTH_EXAMPLES[0]!, doublingMin: { min: 60, max: 10, unit: 'min' } }],
        cycle: VIRUS_CYCLE,
        compare: VIRUS_CELL_COMPARE,
      }),
    ).toThrow(/reversed doubling/);
  });
});

describe('fungi, microbiome and adaptive density', () => {
  it('hyphae grow deterministically, stay bounded and respect the tier cap', async () => {
    const { growHyphae, initialHyphae, microLod } = await import('@/sim/micro');
    const a = growHyphae(initialHyphae(), 12, 5, 60);
    const b = growHyphae(initialHyphae(), 12, 5, 60);
    expect(a).toEqual(b);
    expect(a.length).toBeGreaterThan(1);
    expect(a.length).toBeLessThanOrEqual(60);
    expect(microLod('potato').maxHyphaeSegments).toBeLessThan(microLod('ultra').maxHyphaeSegments);
    for (const s of a) {
      expect(s.x2).toBeGreaterThanOrEqual(4);
      expect(s.x2).toBeLessThanOrEqual(296);
      expect(s.y2).toBeGreaterThanOrEqual(4);
      expect(s.y2).toBeLessThanOrEqual(196);
    }
  });

  it('decomposition lowers matter and clamps at zero', async () => {
    const { decomposeStep } = await import('@/sim/micro');
    let m = 100;
    for (let i = 0; i < 40; i++) m = decomposeStep(m, 1);
    expect(m).toBe(0);
    expect(decomposeStep(100, 0)).toBeLessThan(100);
  });

  it('microbiome outcome responds to fibre, antibiotics and diversity within bounds', async () => {
    const { microbiomeOutcome } = await import('@/sim/micro');
    const good = microbiomeOutcome({ fiber: 90, antibiotics: 0, diversity: 90 });
    const poor = microbiomeOutcome({ fiber: 5, antibiotics: 90, diversity: 10 });
    expect(good.goodShare).toBeGreaterThan(poor.goodShare);
    expect(good.diversityScore).toBeGreaterThan(poor.diversityScore);
    expect(good.state).toBe('balanced');
    expect(poor.state).toBe('disturbed');
    for (const o of [good, poor]) {
      expect(o.goodShare).toBeGreaterThanOrEqual(0);
      expect(o.goodShare).toBeLessThanOrEqual(1);
      expect(o.diversityScore).toBeGreaterThanOrEqual(0);
      expect(o.diversityScore).toBeLessThanOrEqual(1);
    }
  });

  it('fungus lifecycle validates in order and rejects bad order', async () => {
    const { FUNGUS_LIFECYCLE } = await import('@/content/micro');
    const { validateMicroData } = await import('@/content/microSchema');
    const base = {
      shapes: BACTERIA_SHAPES,
      structures: BACTERIA_STRUCTURES,
      growth: GROWTH_EXAMPLES,
      cycle: VIRUS_CYCLE,
      compare: VIRUS_CELL_COMPARE,
    };
    expect(
      validateMicroData({ ...base, lifecycle: FUNGUS_LIFECYCLE }).lifecycle.map((s) => s.id),
    ).toEqual(['spore', 'hypha', 'mycelium', 'fruiting', 'spores']);
    expect(() =>
      validateMicroData({ ...base, lifecycle: [...FUNGUS_LIFECYCLE].reverse() }),
    ).toThrow(/life cycle/i);
  });
});
