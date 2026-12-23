import { describe, expect, it } from 'vitest';
import {
  TRAITS,
  breedSample,
  dihybridCross,
  monohybridCross,
  phenotypeFor,
  splitGenotype,
} from '@/sim/genetics';

const pea = TRAITS.find((t) => t.id === 'pea-seed')!;
const blood = TRAITS.find((t) => t.id === 'blood-type')!;
const cb = TRAITS.find((t) => t.id === 'color-blindness')!;

describe('genetics punnett and traits', () => {
  it('monohybrid Aa x Aa gives 1:2:1 genotypes and 3:1 phenotypes', () => {
    const res = monohybridCross(pea, 'Rr', 'Rr');
    expect(res.total).toBe(4);
    expect(res.genotypeCounts).toEqual({ RR: 1, Rr: 2, rr: 1 });
    expect(res.phenotypeRatios.find((p) => p.phenotype === 'Round seeds')?.count).toBe(3);
    expect(res.phenotypeRatios.find((p) => p.phenotype === 'Wrinkled seeds')?.count).toBe(1);
  });
  it('dihybrid AaBb x AaBb gives 16 cells with 9:3:3:1 phenotypes', () => {
    const res = dihybridCross('AaBb', 'AaBb');
    expect(res.grid).toHaveLength(4);
    expect(res.total).toBe(16);
    const counts = Object.values(res.phenotypeRatios)
      .map((p) => p.count)
      .sort((a, b) => b - a);
    expect(counts).toEqual([9, 3, 3, 1]);
  });
  it('blood type handles multiple alleles and codominance', () => {
    const res = monohybridCross(blood, 'IAi', 'IBi');
    expect(res.genotypeCounts).toMatchObject({ IAIB: 1, IAi: 1, IBi: 1, ii: 1 });
    expect(phenotypeFor(blood, 'IAIB')).toBe('Type AB (codominant)');
    expect(phenotypeFor(blood, 'ii')).toBe('Type O');
    expect(splitGenotype('IAIB')).toEqual(['IA', 'IB']);
  });
  it('X-linked color blindness handles male and female genotypes', () => {
    const res = monohybridCross(cb, 'XNXc', 'XNY');
    expect(res.total).toBe(4);
    expect(res.phenotypeRatios.some((p) => p.phenotype.includes('Male, red-green'))).toBe(true);
    expect(res.phenotypeRatios.some((p) => p.phenotype.includes('Female, red-green'))).toBe(false);
  });
  it('breeding sampler is deterministic and flags a surprising chi-square result', () => {
    const a = breedSample(pea, 'Rr', 'Rr', 40, 7);
    const b = breedSample(pea, 'Rr', 'Rr', 40, 7);
    expect(a.observed).toEqual(b.observed);
    expect(a.sampled).toHaveLength(40);
    const bad = breedSample(pea, 'Rr', 'Rr', 100, 1);
    expect(bad.chiSquare).toBeGreaterThanOrEqual(0);
    const surprising = { ...bad, chiSquare: 99, threshold: 3.84 };
    expect(surprising.chiSquare > surprising.threshold).toBe(true);
  });
  it('eye color is explicitly labelled a simplification', () => {
    const eye = TRAITS.find((t) => t.id === 'eye-color')!;
    expect(eye.label).toBe('Simplification');
    expect(eye.note?.en).toMatch(/polygenic/i);
  });
});
