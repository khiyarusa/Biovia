import { clamp, mulberry32 } from '@/lib/rng';
import type { Habitat, Species } from '@/content/ecology';

export function validateFoodWeb(
  web: string[],
  points: number[],
): { valid: boolean; error?: string; pyramid: number[] } {
  if (web.length === 0 || points.length !== web.length)
    return { valid: false, error: 'empty', pyramid: [] };
  const species = web.map((id) => id);
  if (
    !species.some(
      (id) => id.startsWith('producer:') || ['grass', 'oak', 'cactus', 'algae'].includes(id),
    )
  )
    return { valid: false, error: 'no-producer', pyramid: [] };
  const pyramid = [points[0] ?? 0];
  for (let i = 1; i < points.length; i++) pyramid.push((pyramid[i - 1] ?? 0) * 0.1);
  return { valid: true, pyramid };
}

export function energyPyramid(baseEnergy: number, levels = 4): number[] {
  const out: number[] = [];
  let e = clamp(baseEnergy, 0, 1_000_000);
  for (let i = 0; i < levels; i++) {
    out.push(Number(e.toFixed(2)));
    e *= 0.1;
  }
  return out;
}

export function logisticStep(pop: number, r: number, carryingCapacity: number, dt = 0.1): number {
  const p = clamp(pop, 0, carryingCapacity * 3);
  const k = Math.max(1, carryingCapacity);
  return Number(clamp(p + r * p * (1 - p / k) * dt, 0, k * 2).toFixed(2));
}

export interface PredatorPreyState {
  prey: number;
  predator: number;
}
export function predatorPreyStep(
  state: PredatorPreyState,
  dt: number,
  params: { preyGrowth: number; predation: number; predatorDeath: number; conversion: number },
): PredatorPreyState {
  const prey = clamp(state.prey, 0, 5000);
  const predator = clamp(state.predator, 0, 1000);
  const dPrey = params.preyGrowth * prey - params.predation * prey * predator;
  const dPred =
    params.conversion * params.predation * prey * predator - params.predatorDeath * predator;
  return {
    prey: Number(clamp(prey + dPrey * dt, 0.1, 5000).toFixed(2)),
    predator: Number(clamp(predator + dPred * dt, 0.1, 1000).toFixed(2)),
  };
}

export function speciesForHabitat(habitat: Habitat, all: Species[]): Species[] {
  return all.filter((s) => s.habitats.includes(habitat));
}

export function invasiveEvent(
  state: PredatorPreyState,
  seed = 1,
): { state: PredatorPreyState; note: string } {
  const rng = mulberry32(seed);
  const boost = 1 + rng() * 0.6;
  return {
    state: {
      prey: Number((state.prey * boost).toFixed(2)),
      predator: Number((state.predator * (0.8 + rng() * 0.3)).toFixed(2)),
    },
    note: 'invasive-competitor',
  };
}

export interface ClimateInputs {
  temperature: number;
  rainfall: number;
  co2: number;
}
export interface ClimateResult {
  producerGrowth: number;
  drought: boolean;
  flood: boolean;
  labelKey: string;
}
export function simulateClimate(inputs: ClimateInputs): ClimateResult {
  const t = clamp(inputs.temperature, -10, 50);
  const rain = clamp(inputs.rainfall, 0, 100);
  const co2 = clamp(inputs.co2, 300, 1000);
  const tempFactor = Math.exp(-((t - 22) ** 2) / (2 * 12 ** 2));
  const rainFactor = Math.exp(-((rain - 55) ** 2) / (2 * 25 ** 2));
  const co2Factor = 0.7 + ((co2 - 300) / 700) * 0.5;
  return {
    producerGrowth: Number((tempFactor * rainFactor * co2Factor * 100).toFixed(1)),
    drought: rain < 20,
    flood: rain > 85,
    labelKey: rain < 20 ? 'climate.drought' : rain > 85 ? 'climate.flood' : 'climate.normal',
  };
}

export function shannonIndex(proportions: number[]): number {
  const valid = proportions.filter((p) => p > 0);
  const total = valid.reduce((s, p) => s + p, 0);
  if (total <= 0) return 0;
  const h = -valid.reduce((sum, p) => {
    const q = p / total;
    return sum + q * Math.log(q);
  }, 0);
  return Number(h.toFixed(3));
}

export function ecosystemHealth(producerGrowth: number, diversity: number): number {
  return Math.round(clamp(producerGrowth * 0.5 + Math.min(1, diversity / 2) * 50, 0, 100));
}
