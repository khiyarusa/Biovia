import { describe, expect, it } from 'vitest';
import { BLOOD_FRACTIONS, countRatioIntuition, cuffState, simulateBp } from '@/sim/blood';

describe('blood explorer and pressure toy', () => {
  it('fractions sum to 100 percent', () => {
    expect(BLOOD_FRACTIONS.reduce((s, f) => s + f.percent, 0)).toBe(100);
  });
  it('computes pulse pressure and mean arterial pressure safely', () => {
    const r = simulateBp({ systolic: 120, diastolic: 80 });
    expect(r.pulsePressure).toBe(40);
    expect(r.meanArterialPressure).toBeCloseTo(93.3, 1);
    expect(simulateBp({ systolic: 80, diastolic: 120 }).diastolic).toBeLessThanOrEqual(75);
  });
  it('cuff phases move with pressure', () => {
    expect(cuffState(140, 120, 80).phase).toBe('inflated');
    expect(cuffState(100, 120, 80).phase).toBe('reading');
    expect(cuffState(60, 120, 80).phase).toBe('deflated');
  });
  it('red cells vastly outnumber white cells', () => {
    expect(countRatioIntuition()).toBeGreaterThan(400);
  });
});
