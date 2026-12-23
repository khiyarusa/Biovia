import { clamp } from '@/lib/rng';

export interface SynapseInputs {
  excitatory: number; // 0..10
  inhibitory: number; // 0..10
  caffeineLevel: number; // 0..1 educational only
}

export interface SynapseResult {
  net: number;
  firingRate: number; // relative Hz toy
  vesiclesReleased: number; // 0..10
  blocked: boolean;
}

export function simulateSynapse(inputs: SynapseInputs): SynapseResult {
  const exc = clamp(inputs.excitatory, 0, 10);
  const inh = clamp(inputs.inhibitory, 0, 10);
  const caf = clamp(inputs.caffeineLevel, 0, 1);
  // Caffeine is an adenosine-receptor antagonist; toy model: reduces inhibitory brake modestly.
  const effectiveInh = inh * (1 - caf * 0.35);
  const net = exc - effectiveInh;
  const firingRate = Number((clamp((net + 2) * 3, 0, 40) + caf * 2).toFixed(1));
  const vesiclesReleased = Math.round(clamp(net, 0, 10));
  return { net: Number(net.toFixed(2)), firingRate, vesiclesReleased, blocked: net <= -4 };
}

export function actionPotentialPosition(progress: number, velocity = 1): number {
  return clamp(progress * velocity, 0, 1);
}

export function myelinEffect(myelinated: boolean, distance: number): number {
  // Saltatory conduction is faster; toy factor only.
  const base = distance / 1.0;
  return myelinated ? base * 0.25 : base;
}
