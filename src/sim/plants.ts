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

export interface PollinationInputs {
  flowers: number; // 0..10
  bees: number; // 0..10
  covered: boolean;
}

export interface PollinationResult {
  pollinated: number;
  seeds: number;
}

/** Toy bee-pollination model: covered flowers or no bees set no animal-borne seed. */
export function pollinationOutcome(input: PollinationInputs): PollinationResult {
  const flowers = Math.max(0, Math.round(clamp(input.flowers, 0, 10)));
  const bees = Math.max(0, Math.round(clamp(input.bees, 0, 10)));
  if (input.covered || bees === 0) return { pollinated: 0, seeds: 0 };
  const visits = Math.min(flowers, bees * 2);
  const pollinated = Math.min(flowers, visits);
  return { pollinated, seeds: pollinated * 3 };
}

export interface SeasonInputs {
  dayHours: number; // 0..24
  tempC: number; // -20..40
}

export interface SeasonResult {
  season: 'winter' | 'spring' | 'summer' | 'autumn';
  growth: number; // 0..1
  flowering: boolean;
  leafDrop: boolean;
}

/** Four-season toy model driven by day length and temperature. */
export function seasonState(input: SeasonInputs): SeasonResult {
  const day = clamp(input.dayHours, 0, 24);
  const temp = clamp(input.tempC, -20, 40);
  const growth = clamp(((day - 4) / 14) * 0.55 + ((temp + 5) / 35) * 0.55, 0, 1);
  const flowering = day >= 12 && temp >= 12;
  const season: SeasonResult['season'] =
    temp < 5
      ? 'winter'
      : day >= 14 && temp >= 18
        ? 'summer'
        : day < 11 && temp < 16
          ? 'autumn'
          : 'spring';
  const leafDrop = season === 'winter' || season === 'autumn';
  return {
    season,
    growth: Number(growth.toFixed(3)),
    flowering,
    leafDrop,
  };
}

export interface PlantLod {
  maxBees: number;
  showFlowerLabels: boolean;
  maxLeaves: number;
}

export function plantLod(tier: 'ultra' | 'high' | 'medium' | 'low' | 'potato'): PlantLod {
  if (tier === 'potato') return { maxBees: 1, showFlowerLabels: false, maxLeaves: 3 };
  if (tier === 'low') return { maxBees: 3, showFlowerLabels: false, maxLeaves: 4 };
  if (tier === 'medium') return { maxBees: 5, showFlowerLabels: true, maxLeaves: 5 };
  return { maxBees: 8, showFlowerLabels: true, maxLeaves: 6 };
}
