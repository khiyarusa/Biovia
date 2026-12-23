import { describe, expect, it } from 'vitest';
import {
  frequencyBand,
  pitchToBasilarPosition,
  reflexStepAt,
  reflexTotalMs,
  simulateEye,
} from '@/sim/senses';

describe('reflex and senses toy models', () => {
  it('reflex timing progresses through steps and finishes', () => {
    expect(reflexTotalMs()).toBe(50);
    expect(reflexStepAt(0).index).toBe(0);
    expect(reflexStepAt(20).index).toBe(2);
    expect(reflexStepAt(99).done).toBe(true);
  });
  it('eye focus is perfect at matching accommodation and blurry otherwise', () => {
    expect(simulateEye(1, 1).focusError).toBe(0);
    expect(simulateEye(1, 0).stateKey).toBe('eye.blurred');
    expect(simulateEye(10, 0.1).stateKey).toBe('eye.focused');
  });
  it('high pitch maps toward the base and low pitch toward the apex', () => {
    expect(pitchToBasilarPosition(20000)).toBe(1);
    expect(pitchToBasilarPosition(20)).toBe(0);
    expect(pitchToBasilarPosition(12000)).toBeGreaterThan(pitchToBasilarPosition(300));
    expect(frequencyBand(100)).toBe('low');
    expect(frequencyBand(5000)).toBe('high');
  });
});
