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

export interface HyphaSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  depth: number;
}

/** Deterministic hyphae branching growth, bounded by maxSegments. */
export function growHyphae(
  segments: HyphaSegment[],
  steps: number,
  seed = 1,
  maxSegments = 120,
): HyphaSegment[] {
  const rng = mulberry32(seed);
  const next = [...segments];
  const count = Math.max(0, Math.round(clamp(steps, 0, 200)));
  for (let i = 0; i < count && next.length < maxSegments; i++) {
    const parent = next[Math.floor(rng() * next.length)] ?? next[0];
    if (!parent) break;
    const angle = (rng() - 0.5) * 1.6 + (parent.x2 > parent.x1 ? 0.2 : -0.2);
    const length = 10 + rng() * 14;
    const x2 = clamp(parent.x2 + Math.cos(angle) * length, 4, 296);
    const y2 = clamp(parent.y2 + Math.sin(angle) * length, 4, 196);
    next.push({ x1: parent.x2, y1: parent.y2, x2, y2, depth: parent.depth + 1 });
  }
  return next.slice(0, maxSegments);
}

export function initialHyphae(): HyphaSegment[] {
  return [{ x1: 150, y1: 100, x2: 165, y2: 92, depth: 0 }];
}

export function decomposeStep(matter: number, fungalActivity = 0.5): number {
  const m = clamp(matter, 0, 100);
  const a = clamp(fungalActivity, 0, 1);
  const next = m * (1 - 0.08 - a * 0.12);
  return Number(clamp(next < 0.5 ? 0 : next, 0, 100).toFixed(2));
}

export interface MicrobiomeInputs {
  fiber: number; // 0..100
  antibiotics: number; // 0..100
  diversity: number; // 0..100
}

export interface MicrobiomeOutcome {
  goodShare: number; // 0..1
  diversityScore: number; // 0..1
  state: 'balanced' | 'disturbed';
}

/** Toy gut community balance: bounded 0..1, no randomness. */
export function microbiomeOutcome(inputs: MicrobiomeInputs): MicrobiomeOutcome {
  const fiber = clamp(inputs.fiber, 0, 100);
  const antibiotics = clamp(inputs.antibiotics, 0, 100);
  const diversity = clamp(inputs.diversity, 0, 100);
  const goodShare = clamp(
    0.25 + fiber * 0.005 + diversity * 0.003 - antibiotics * 0.005,
    0.05,
    0.95,
  );
  const diversityScore = clamp(
    (diversity / 100) * (1 - antibiotics * 0.006) + (fiber / 100) * 0.2,
    0,
    1,
  );
  return {
    goodShare: Number(goodShare.toFixed(3)),
    diversityScore: Number(diversityScore.toFixed(3)),
    state: diversityScore >= 0.45 && goodShare >= 0.4 ? 'balanced' : 'disturbed',
  };
}

export interface MicroLod {
  maxHyphaeSegments: number;
  showRoleCards: boolean;
}

export function microLod(tier: 'ultra' | 'high' | 'medium' | 'low' | 'potato'): MicroLod {
  if (tier === 'potato') return { maxHyphaeSegments: 24, showRoleCards: false };
  if (tier === 'low') return { maxHyphaeSegments: 48, showRoleCards: false };
  if (tier === 'medium') return { maxHyphaeSegments: 80, showRoleCards: true };
  return { maxHyphaeSegments: 120, showRoleCards: true };
}
