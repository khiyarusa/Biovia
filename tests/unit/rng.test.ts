import { describe, expect, it } from 'vitest';
import { clamp, mulberry32, safeNumber } from '@/lib/rng';

describe('seeded rng and guards', () => {
  it('produces the same sequence for the same seed', () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it('stays within [0,1)', () => {
    const r = mulberry32(7);
    for (let i = 0; i < 100; i++) {
      const v = r();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
  it('clamps NaN and Infinity safely', () => {
    expect(clamp(Number.NaN, 0, 10)).toBe(0);
    expect(clamp(Number.POSITIVE_INFINITY, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
    expect(safeNumber(Number.NaN, 3)).toBe(3);
  });
});
