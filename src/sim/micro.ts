import { clamp, mulberry32 } from '@/lib/rng';

/** Logistic growth for binary fission (no randomness). */
export function logisticGrowthCurve(params: {
  initial: number;
  capacity: number;
  doublingMinutes: number;
  hours: number;
  steps?: number;
}): { hour: number; count: number }[] {
  const initial = clamp(params.initial, 1, 1e9);
  const capacity = clamp(params.capacity, initial, 1e12);
  const doubling = clamp(params.doublingMinutes, 1, 10000);
  const r = Math.LN2 / (doubling / 60);
  const steps = Math.max(1, Math.round(clamp(params.steps ?? 48, 1, 400)));
  const hours = clamp(params.hours, 0.1, 100);
  const out: { hour: number; count: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * hours;
    const count = capacity / (1 + ((capacity - initial) / initial) * Math.exp(-r * t));
    out.push({ hour: Number(t.toFixed(2)), count: Number(Math.max(1, count).toFixed(2)) });
  }
  return out;
}

export function doubleCount(initial: number, doublingTimeMinutes: number, minutes: number): number {
  const n = clamp(initial, 0, 1e9);
  const d = clamp(doublingTimeMinutes, 1, 100000);
  const m = clamp(minutes, 0, 1e6);
  return Number((n * 2 ** (m / d)).toFixed(2));
}

export interface ResistanceState {
  sensitive: number;
  resistant: number;
}

export interface ResistanceInputs {
  dose: number; // 0..1
  adherence: number; // 0..1 (share of prescribed doses taken)
  fitnessCost?: number; // resistant cost without drug
}

/**
 * One day of a toy bacterial population under antibiotic selection.
 * Fractions stay bounded 0..1. Without the drug the resistant strain pays a
 * fitness cost; with the drug, sensitive cells die and resistant cells rise.
 */
export function resistanceStep(
  state: ResistanceState,
  inputs: ResistanceInputs,
  rng: () => number = mulberry32(1),
): ResistanceState {
  const dose = clamp(inputs.dose, 0, 1);
  const adherence = clamp(inputs.adherence, 0, 1);
  const cost = clamp(inputs.fitnessCost ?? 0.08, 0, 0.5);
  const total = clamp(state.sensitive + state.resistant, 0, 1);
  const room = 1 - total;
  const growth = 1 + 0.35 * (0.3 + room);
  const drugKillSensitive = dose * (0.35 + 0.55 * adherence);
  const drugKillResistant = dose * adherence * 0.08;
  const mutation = 0.0005 * state.sensitive;
  let s = state.sensitive * (1 - clamp(drugKillSensitive, 0, 1)) * growth - mutation;
  let r =
    (state.resistant * (1 - clamp(drugKillResistant, 0, 1)) * growth * (1 - cost * (1 - dose)) +
      mutation) *
    (0.98 + rng() * 0.04);
  s = Math.max(0, s);
  r = Math.max(0, r);
  const sum = s + r;
  if (sum > 1) {
    s /= sum;
    r /= sum;
  }
  return {
    sensitive: Number(s.toFixed(5)),
    resistant: Number(r.toFixed(5)),
  };
}

export function runAntibioticCourse(
  inputs: ResistanceInputs,
  days = 10,
  seed = 1,
): { day: number; resistantFraction: number; total: number }[] {
  const rng = mulberry32(seed);
  let state: ResistanceState = { sensitive: 0.95, resistant: 0.05 };
  const out: { day: number; resistantFraction: number; total: number }[] = [];
  const d = Math.max(1, Math.round(clamp(days, 1, 60)));
  for (let day = 1; day <= d; day++) {
    state = resistanceStep(state, inputs, rng);
    const total = state.sensitive + state.resistant;
    out.push({
      day,
      resistantFraction: total > 0 ? Number((state.resistant / total).toFixed(4)) : 0,
      total: Number(total.toFixed(4)),
    });
  }
  return out;
}

export function nextVirusStep(current: number, total: number): number {
  return Math.min(Math.max(0, total - 1), Math.max(0, current + 1));
}

export function prevVirusStep(current: number): number {
  return Math.max(0, current - 1);
}
