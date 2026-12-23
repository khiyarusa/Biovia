import { clamp, mulberry32 } from '@/lib/rng';
import { TREE_NODES, type TreeNode } from '@/content/evolution';

export type SelectionPressure = 'predator' | 'climate' | 'food';

export interface SelectionInputs {
  variation: number; // 0..1 phenotypic spread (illustrative)
  heritability: number; // 0..1 how much selection changes the allele frequency
  pressure: SelectionPressure;
  pressureStrength: number; // 0..1 selection coefficient
  populationSize?: number; // diploid individuals used for drift sampling
  mutationRate?: number; // 0..0.05 per generation
}

export interface GenerationSnapshot {
  generation: number;
  alleleFreq: number;
  traitMean: number;
  histogram: number[];
}

/** Sample a binomial count with 2N trials using the seeded generator. */
export function sampleBinomial(trials: number, p: number, rng: () => number): number {
  let count = 0;
  const prob = clamp(p, 0, 1);
  for (let i = 0; i < trials; i++) if (rng() < prob) count++;
  return count;
}

/** Trait mean 0..100 derived from allele frequency (illustrative linear map). */
export function traitMeanFor(alleleFreq: number): number {
  return Number((25 + clamp(alleleFreq, 0, 1) * 75).toFixed(1));
}

/** Distribution over 12 trait bins (0..100), normalised to sum 1. */
export function traitHistogram(mean: number, variation: number): number[] {
  const bins = 12;
  const sigma = 4 + clamp(variation, 0, 1) * 16;
  const raw = Array.from({ length: bins }, (_, i) => {
    const center = ((i + 0.5) / bins) * 100;
    return Math.exp(-0.5 * ((center - mean) / sigma) ** 2);
  });
  const total = raw.reduce((a, b) => a + b, 0) || 1;
  return raw.map((v) => Number((v / total).toFixed(4)));
}

/**
 * Diploid single-locus selection toy with directional selection favouring the
 * trait-increasing allele, mutation and binomial drift. All values bounded.
 */
export function runSelection(
  inputs: SelectionInputs,
  generations = 15,
  seed = 1,
): GenerationSnapshot[] {
  const rng = mulberry32(seed);
  const n = Math.max(2, Math.round(clamp(inputs.populationSize ?? 200, 2, 5000)));
  const mu = clamp(inputs.mutationRate ?? 0.001, 0, 0.05);
  const s = clamp(inputs.pressureStrength, 0, 1) * clamp(inputs.heritability, 0, 1);
  const variation = clamp(inputs.variation, 0, 1);
  const gens = Math.max(1, Math.round(clamp(generations, 1, 1000)));
  let p = 0.5;
  const out: GenerationSnapshot[] = [];
  for (let g = 1; g <= gens; g++) {
    // Directional selection on the favoured allele.
    const selected = (p * (1 + s)) / (1 + s * p);
    // Mutation pushes allele frequency slightly toward 0.5.
    const mutated = clamp(selected * (1 - mu) + (1 - selected) * mu, 0, 1);
    // Genetic drift: sample 2N alleles from the current frequency.
    const drawn = sampleBinomial(2 * n, mutated, rng) / (2 * n);
    p = clamp(drawn, 0, 1);
    const mean = traitMeanFor(p);
    out.push({
      generation: g,
      alleleFreq: Number(p.toFixed(4)),
      traitMean: mean,
      histogram: traitHistogram(mean, variation),
    });
  }
  return out;
}

export interface SpeciationState {
  alleleA: number;
  alleleB: number;
  isolation: number;
  steps: number;
}

export function initialSpeciation(): SpeciationState {
  return { alleleA: 0.5, alleleB: 0.5, isolation: 0, steps: 0 };
}

/**
 * Two-population divergence toy. Isolated populations drift apart under
 * opposite selection; migration (isolated = false) mixes them back together.
 */
export function speciationStep(state: SpeciationState, isolated: boolean): SpeciationState {
  let a = clamp(state.alleleA, 0, 1);
  let b = clamp(state.alleleB, 0, 1);
  let isolation = clamp(state.isolation, 0, 1);
  if (isolated) {
    a = clamp(a + 0.04 * (1 - a), 0, 1);
    b = clamp(b - 0.04 * b, 0, 1);
    isolation = clamp(isolation + 0.04 + 0.2 * Math.abs(a - b), 0, 1);
  } else {
    const mid = (a + b) / 2;
    a = a + (mid - a) * 0.15;
    b = b + (mid - b) * 0.15;
    isolation = clamp(isolation - 0.03, 0, 1);
  }
  return {
    alleleA: Number(a.toFixed(4)),
    alleleB: Number(b.toFixed(4)),
    isolation: Number(isolation.toFixed(3)),
    steps: state.steps + 1,
  };
}

/** Root-to-node chain (root first). Returns [] for unknown ids. */
function chainToRoot(id: string, nodes: TreeNode[]): string[] {
  const map = new Map(nodes.map((n) => [n.id, n]));
  if (!map.has(id)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  let cur: string | null = id;
  while (cur) {
    if (seen.has(cur)) break;
    seen.add(cur);
    out.push(cur);
    cur = map.get(cur)?.parent ?? null;
  }
  return out.reverse();
}

/** Shared ancestor path from root to the most recent common ancestor. */
export function commonAncestors(a: string, b: string, nodes: TreeNode[] = TREE_NODES): string[] {
  const ca = chainToRoot(a, nodes);
  const cb = chainToRoot(b, nodes);
  const common: string[] = [];
  for (let i = 0; i < Math.min(ca.length, cb.length); i++) {
    if (ca[i] === cb[i]) common.push(ca[i]!);
    else break;
  }
  return common;
}

/** Path from the most recent common ancestor down to a target node. */
export function pathFromAncestor(
  ancestor: string,
  target: string,
  nodes: TreeNode[] = TREE_NODES,
): string[] {
  const chain = chainToRoot(target, nodes);
  const idx = chain.indexOf(ancestor);
  return idx === -1 ? [] : chain.slice(idx);
}
