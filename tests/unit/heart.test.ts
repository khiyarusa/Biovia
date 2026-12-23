import { describe, expect, it } from 'vitest';
import {
  DEFAULT_HEART,
  ecgSample,
  effectiveHeartRate,
  exercisePreset,
  simulateHeart,
} from '@/sim/heart';

describe('heart and circulation toy model', () => {
  it('computes cardiac output from rate and stroke volume', () => {
    expect(
      simulateHeart({ ...DEFAULT_HEART, heartRate: 70, strokeVolume: 70 }).cardiacOutputLMin,
    ).toBeCloseTo(4.9);
  });
  it('exercise raises heart rate within bounds', () => {
    expect(effectiveHeartRate(0)).toBe(70);
    expect(effectiveHeartRate(1)).toBe(150);
    expect(effectiveHeartRate(5)).toBeLessThanOrEqual(190);
  });
  it('stenosis lowers flow and raises upstream pressure', () => {
    const normal = simulateHeart(DEFAULT_HEART);
    const narrow = simulateHeart({ ...DEFAULT_HEART, stenosis: 0.6 });
    expect(narrow.flowIndex).toBeLessThan(normal.flowIndex);
    expect(narrow.upstreamPressure).toBeGreaterThan(normal.upstreamPressure);
    expect(narrow.downstreamPressure).toBeLessThan(normal.downstreamPressure);
  });
  it('ECG sample is bounded and has a sharp QRS spike', () => {
    for (let i = 0; i <= 50; i++) expect(Math.abs(ecgSample(i / 50))).toBeLessThanOrEqual(1);
    expect(ecgSample(0.31)).toBeGreaterThan(0.8);
  });
  it('exercise preset stays in safe toy bounds', () => {
    const p = exercisePreset(0.5);
    expect(p.heartRate).toBeGreaterThan(70);
    expect(p.strokeVolume).toBeGreaterThan(70);
  });
});
