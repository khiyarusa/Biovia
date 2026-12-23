import { clamp } from '@/lib/rng';

export interface PhotosynthesisInputs {
  light: number; // 0..100
  co2: number; // 0..100
  water: number; // 0..100
}

export interface PhotosynthesisResult {
  gross: number; // 0..100
  net: number; // -20..100
  o2: number; // arbitrary teaching units 0..100
  glucose: number; // 0..100
  limitingFactor: 'light' | 'co2' | 'water';
  factors: { light: number; co2: number; water: number };
}

/**
 * Toy photosynthesis model: each resource follows a saturating response and
 * the lowest factor caps the rate (Blackman-style limiting factor). In
 * darkness respiration makes net oxygen negative.
 */
export function photosynthesis(input: PhotosynthesisInputs): PhotosynthesisResult {
  const light = clamp(input.light, 0, 100);
  const co2 = clamp(input.co2, 0, 100);
  const water = clamp(input.water, 0, 100);
  const factors = {
    light: light <= 0 ? 0 : light / (light + 25),
    co2: co2 / (co2 + 35),
    water: water / (water + 30),
  };
  const limitingKey = (['light', 'co2', 'water'] as const).reduce((min, key) =>
    factors[key] < factors[min] ? key : min,
  );
  const cap = factors[limitingKey];
  const gross = Number((100 * cap).toFixed(1));
  const respiration = 18;
  const net = Number(Math.max(-20, gross - respiration).toFixed(1));
  const o2 = Number(Math.max(0, net).toFixed(1));
  const glucose = Number((o2 / 6).toFixed(2));
  return { gross, net, o2, glucose, limitingFactor: limitingKey, factors };
}

export interface StomataInputs {
  light: number; // 0..100
  water: number; // 0..100
  co2: number; // 0..100
}

export interface StomataResult {
  openness: number; // 0..1
  transpiration: number; // 0..100
  state: 'open' | 'partial' | 'closed';
}

export function stomataState(input: StomataInputs): StomataResult {
  const light = clamp(input.light, 0, 100);
  const water = clamp(input.water, 0, 100);
  const co2 = clamp(input.co2, 0, 100);
  const openness = clamp((light / 100) * 0.55 + (water / 100) * 0.55 - (co2 / 100) * 0.25, 0, 1);
  const transpiration = Number((openness * 100).toFixed(1));
  const state = openness >= 0.6 ? 'open' : openness >= 0.25 ? 'partial' : 'closed';
  return { openness: Number(openness.toFixed(3)), transpiration, state };
}

export function nextGrowthStage(current: number): number {
  return Math.min(3, Math.max(0, Math.round(current)) + 1);
}

/** Bend angle in degrees for a tropism demo: light pulls shoot toward it. */
export function tropismBend(lightDirection: -1 | 0 | 1, gravity: boolean): number {
  const photo = lightDirection * 18;
  const gravi = gravity ? 6 : 0;
  return clamp(photo + gravi, -30, 30);
}
