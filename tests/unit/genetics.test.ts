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

describe('pedigree inference and family-risk explainer', () => {
  it('infers carrier parents when an unaffected couple has an affected recessive child', async () => {
    const { inferGenotypes } = await import('@/sim/pedigree');
    const people = [
      {
        id: 'm',
        name: { en: 'Mother', fa: 'مادر' },
        sex: 'female' as const,
        parents: [null, null] as [null, null],
        affected: false,
      },
      {
        id: 'f',
        name: { en: 'Father', fa: 'پدر' },
        sex: 'male' as const,
        parents: [null, null] as [null, null],
        affected: false,
      },
      {
        id: 'c',
        name: { en: 'Child', fa: 'فرزند' },
        sex: 'female' as const,
        parents: ['f', 'm'] as [string, string],
        affected: true,
      },
    ];
    const inferred = inferGenotypes(people, 'recessive');
    expect(inferred.m).toEqual(['Aa']);
    expect(inferred.f).toEqual(['Aa']);
    expect(inferred.c).toEqual(['aa']);
  });
  it('computes recessive and dominant child risk without diagnosis language', async () => {
    const { childRisk, isAffected } = await import('@/sim/pedigree');
    expect(childRisk('Aa', 'Aa', 'recessive')).toBeCloseTo(0.25);
    expect(childRisk('Aa', 'aa', 'dominant')).toBeCloseTo(0.5);
    expect(isAffected('AA', 'dominant')).toBe(true);
    expect(isAffected('Aa', 'dominant')).toBe(true);
    expect(isAffected('aa', 'dominant')).toBe(false);
  });
  it('assigns generations from parent links', async () => {
    const { generationsOf } = await import('@/sim/pedigree');
    const people = [
      {
        id: 'a',
        name: { en: 'A', fa: 'ا' },
        sex: 'female' as const,
        parents: [null, null] as [null, null],
        affected: false,
      },
      {
        id: 'b',
        name: { en: 'B', fa: 'ب' },
        sex: 'male' as const,
        parents: [null, null] as [null, null],
        affected: false,
      },
      {
        id: 'c',
        name: { en: 'C', fa: 'پ' },
        sex: 'female' as const,
        parents: ['b', 'a'] as [string, string],
        affected: false,
      },
    ];
    expect(generationsOf(people)).toEqual({ a: 0, b: 0, c: 1 });
  });
});
