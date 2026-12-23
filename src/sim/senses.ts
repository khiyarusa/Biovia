import { clamp } from '@/lib/rng';

export interface ReflexStep {
  id: string;
  labelKey: string;
  ms: number;
}
export const REFLEX_STEPS: ReflexStep[] = [
  { id: 'tap', labelKey: 'reflex.tap', ms: 2 },
  { id: 'sensory', labelKey: 'reflex.sensory', ms: 12 },
  { id: 'cord', labelKey: 'reflex.cord', ms: 6 },
  { id: 'motor', labelKey: 'reflex.motor', ms: 12 },
  { id: 'muscle', labelKey: 'reflex.muscle', ms: 18 },
];

export function reflexTotalMs(steps: ReflexStep[] = REFLEX_STEPS): number {
  return steps.reduce((s, x) => s + x.ms, 0);
}

export function reflexStepAt(
  elapsedMs: number,
  steps: ReflexStep[] = REFLEX_STEPS,
): { index: number; done: boolean; cumulative: number } {
  let acc = 0;
  for (let i = 0; i < steps.length; i++) {
    acc += steps[i]!.ms;
    if (elapsedMs < acc) return { index: i, done: false, cumulative: acc };
  }
  return { index: steps.length - 1, done: true, cumulative: acc };
}

export function eyeFocus(distanceMeters: number): {
  requiredPower: number;
  lensCurvature: number;
  blur: number;
} {
  const d = clamp(distanceMeters, 0.25, 20);
  const requiredPower = 1 / d;
  const lensCurvature = clamp(requiredPower * 0.65, 0, 1);
  const blur = Number(Math.abs(lensCurvature - requiredPower * 0.65).toFixed(4));
  return {
    requiredPower: Number(requiredPower.toFixed(3)),
    lensCurvature: Number(lensCurvature.toFixed(3)),
    blur: blur > 0 ? 0 : 1,
  };
}

export function simulateEye(
  distanceMeters: number,
  accommodation: number,
): { focusError: number; stateKey: string } {
  const d = clamp(distanceMeters, 0.25, 20);
  const needed = clamp(1 / d, 0, 1);
  const error = Number(Math.abs(clamp(accommodation, 0, 1) - needed).toFixed(3));
  return {
    focusError: error,
    stateKey: error < 0.08 ? 'eye.focused' : error < 0.35 ? 'eye.soft' : 'eye.blurred',
  };
}

/** Tonotopy: high frequencies at the base, low frequencies toward the apex. */
export function pitchToBasilarPosition(freqHz: number): number {
  const f = clamp(freqHz, 20, 20000);
  return Number((Math.log10(f / 20) / Math.log10(20000 / 20)).toFixed(3));
}

export function frequencyBand(freqHz: number): string {
  if (freqHz < 250) return 'low';
  if (freqHz < 2000) return 'mid';
  return 'high';
}
