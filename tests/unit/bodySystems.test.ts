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

describe('endocrine glucose feedback and homeostasis', () => {
  it('meal raises glucose then insulin brings it down', async () => {
    const { stepGlucose } = await import('@/sim/bodySystems');
    let s = { glucose: 90, insulin: 10 };
    s = stepGlucose(s, 40, 3);
    expect(s.glucose).toBeGreaterThan(90);
    let high = s;
    for (let i = 0; i < 12; i++) high = stepGlucose(high, 0, 3);
    expect(high.glucose).toBeLessThan(s.glucose);
    expect(high.insulin).toBeGreaterThanOrEqual(0);
  });
  it('homeostasis responses label low/ok/high states', async () => {
    const { homeostasisResponses } = await import('@/sim/bodySystems');
    expect(homeostasisResponses(35, 60, 30)).toEqual({
      tempKey: 'homeo.tempLow',
      glucoseKey: 'homeo.glucoseLow',
      waterKey: 'homeo.waterLow',
    });
    expect(homeostasisResponses(37, 95, 60)).toEqual({
      tempKey: 'homeo.tempOk',
      glucoseKey: 'homeo.glucoseOk',
      waterKey: 'homeo.waterOk',
    });
    expect(homeostasisResponses(39.5, 180, 90)).toEqual({
      tempKey: 'homeo.tempHigh',
      glucoseKey: 'homeo.glucoseHigh',
      waterKey: 'homeo.waterHigh',
    });
  });
});
