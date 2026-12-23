import { describe, expect, it } from 'vitest';
import { FOSSILS, MYTHS, TREE_NODES } from '@/content/evolution';
import { validateEvolutionData } from '@/content/evolutionSchema';
import {
  commonAncestors,
  initialSpeciation,
  runSelection,
  speciationStep,
  traitHistogram,
} from '@/sim/evolution';

describe('evolution sims', () => {
  it('selection increases the favoured allele and stays bounded', () => {
    const history = runSelection(
      { variation: 0.4, heritability: 0.8, pressure: 'predator', pressureStrength: 0.8 },
      20,
      3,
    );
    expect(history).toHaveLength(20);
    expect(history.at(-1)!.alleleFreq).toBeGreaterThan(history[0]!.alleleFreq);
    expect(history.at(-1)!.traitMean).toBeGreaterThan(history[0]!.traitMean);
    for (const h of history) {
      expect(h.alleleFreq).toBeGreaterThanOrEqual(0);
      expect(h.alleleFreq).toBeLessThanOrEqual(1);
      expect(h.traitMean).toBeGreaterThanOrEqual(0);
      expect(h.traitMean).toBeLessThanOrEqual(100);
    }
  });

  it('selection is deterministic for a given seed', () => {
    const inputs = {
      variation: 0.4,
      heritability: 0.8,
      pressure: 'food' as const,
      pressureStrength: 0.5,
    };
    expect(runSelection(inputs, 12, 9)).toEqual(runSelection(inputs, 12, 9));
  });

  it('genetic drift varies more in small populations than large ones', () => {
    const variance = (populationSize: number) => {
      const finals = Array.from(
        { length: 24 },
        (_, i) =>
          runSelection(
            {
              variation: 0.3,
              heritability: 1,
              pressure: 'climate',
              pressureStrength: 0,
              populationSize,
              mutationRate: 0,
            },
            25,
            i + 1,
          ).at(-1)!.alleleFreq,
      );
      const mean = finals.reduce((a, b) => a + b, 0) / finals.length;
      return finals.reduce((a, b) => a + (b - mean) ** 2, 0) / finals.length;
    };
    expect(variance(12)).toBeGreaterThan(variance(400));
  });

  it('histogram is normalised and shifts with the trait mean', () => {
    const hist = traitHistogram(80, 0.2);
    expect(hist).toHaveLength(12);
    expect(hist.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 2);
    expect(hist[9]!).toBeGreaterThan(hist[0]!);
  });

  it('speciation diverges when isolated and mixes when gene flow returns', () => {
    let s = initialSpeciation();
    for (let i = 0; i < 10; i++) s = speciationStep(s, true);
    expect(s.isolation).toBeGreaterThan(0.3);
    expect(s.alleleA).toBeGreaterThan(s.alleleB);
    const gapBefore = Math.abs(s.alleleA - s.alleleB);
    for (let i = 0; i < 15; i++) s = speciationStep(s, false);
    expect(Math.abs(s.alleleA - s.alleleB)).toBeLessThan(gapBefore);
    expect(s.isolation).toBeLessThan(1);
  });

  it('ancestor finder returns the shared path and handles unknowns', () => {
    expect(commonAncestors('animals', 'plants')).toContain('eukaryotes');
    expect(commonAncestors('animals', 'bacteria')).toEqual(['root']);
    expect(commonAncestors('humans', 'chimps')).toEqual([
      'root',
      'eukaryotes',
      'animals',
      'bilaterians',
      'fish',
      'tetrapods',
      'mammals',
      'primates',
    ]);
    expect(commonAncestors('missing', 'plants')).toEqual([]);
  });
});

describe('evolution content', () => {
  it('ships acyclic tree, transitional fossils and misconception cards', () => {
    const parsed = validateEvolutionData({ tree: TREE_NODES, fossils: FOSSILS, myths: MYTHS });
    expect(parsed.tree.length).toBeGreaterThanOrEqual(15);
    expect(parsed.fossils.some((f) => f.transitional)).toBe(true);
    expect(parsed.myths.length).toBeGreaterThanOrEqual(2);
  });

  it('rejects a cyclic tree, duplicate ids and missing parents', () => {
    const base = TREE_NODES.slice(0, 3);
    expect(() =>
      validateEvolutionData({
        tree: [
          { ...base[0]!, id: 'a', parent: 'b' },
          { ...base[1]!, id: 'b', parent: 'a' },
        ],
        fossils: FOSSILS,
        myths: MYTHS,
      }),
    ).toThrow(/cycle/i);
    expect(() =>
      validateEvolutionData({
        tree: [base[0]!, base[0]!],
        fossils: FOSSILS,
        myths: MYTHS,
      }),
    ).toThrow(/Duplicate/);
    expect(() =>
      validateEvolutionData({
        tree: [{ ...base[0]!, parent: 'ghost' }],
        fossils: FOSSILS,
        myths: MYTHS,
      }),
    ).toThrow(/missing parent/);
  });

  it('rejects duplicate fossils and reversed age ranges', () => {
    expect(() =>
      validateEvolutionData({
        tree: TREE_NODES,
        fossils: [FOSSILS[0]!, FOSSILS[0]!],
        myths: MYTHS,
      }),
    ).toThrow(/Duplicate/);
    expect(() =>
      validateEvolutionData({
        tree: TREE_NODES,
        fossils: [{ ...FOSSILS[0]!, ageRange: { min: 600, max: 400 } }],
        myths: MYTHS,
      }),
    ).toThrow(/reversed age range/);
  });
});

describe('evolution adaptive quality', () => {
  it('potato and low tiers thin histogram bars and labels, high tiers keep full detail', async () => {
    const { evolutionLod } = await import('@/features/evolution/lod');
    expect(evolutionLod('potato').histogramBars).toBe(6);
    expect(evolutionLod('potato').treeLabelMode).toBe('minimal');
    expect(evolutionLod('low').histogramBars).toBe(6);
    expect(evolutionLod('high')).toEqual({
      histogramBars: 12,
      treeLabelMode: 'full',
      timelineMarkers: 'full',
    });
  });
});
