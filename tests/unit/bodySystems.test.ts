import { describe, expect, it } from 'vitest';
import {
  absorptionFraction,
  antibodyMatches,
  co2Response,
  enzymeActivity,
  immunePhaseAt,
  minuteVentilation,
} from '@/sim/bodySystems';

describe('digestion, breathing and immune toy models', () => {
  it('pepsin prefers acidic pH and amylase near neutral', () => {
    expect(enzymeActivity('pepsin', 2, 37)).toBeGreaterThan(0.9);
    expect(enzymeActivity('pepsin', 7, 37)).toBeLessThan(0.2);
    expect(enzymeActivity('amylase', 7, 37)).toBeGreaterThan(0.9);
    expect(enzymeActivity('amylase', 2, 37)).toBeLessThan(0.2);
    expect(enzymeActivity('pepsin', 2, 55)).toBeLessThan(0.5);
  });
  it('absorption saturates and ventilation follows rate × tidal volume', () => {
    expect(absorptionFraction(2)).toBeGreaterThan(absorptionFraction(1));
    expect(absorptionFraction(2)).toBeLessThanOrEqual(92);
    expect(minuteVentilation(12, 500)).toBeCloseTo(6);
  });
  it('faster breathing lowers CO2 proxy but stays bounded', () => {
    expect(co2Response(30)).toBeLessThan(co2Response(10));
    expect(co2Response(30)).toBeGreaterThanOrEqual(25);
    expect(co2Response(4)).toBeLessThanOrEqual(46);
  });
  it('antibody matching and immune phases follow timeline', () => {
    expect(antibodyMatches('triangle', 'triangle')).toBe(true);
    expect(antibodyMatches('circle', 'triangle')).toBe(false);
    expect(immunePhaseAt(0)).toBe('innate');
    expect(immunePhaseAt(5)).toBe('adaptive');
    expect(immunePhaseAt(21)).toBe('memory');
  });
});
