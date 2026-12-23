export type DnaBase = 'A' | 'T' | 'C' | 'G';
export type RnaBase = 'A' | 'U' | 'C' | 'G';
export const DNA_BASES: DnaBase[] = ['A', 'T', 'C', 'G'];
export const INTRON_RANGE: [number, number] = [3, 6];

export function dnaComplement(base: DnaBase): DnaBase {
  return base === 'A' ? 'T' : base === 'T' ? 'A' : base === 'C' ? 'G' : 'C';
}

export function rnaFromDnaBase(base: DnaBase): RnaBase {
  return base === 'T' ? 'U' : base;
}

export function complementStrand(seq: DnaBase[]): DnaBase[] {
  return seq.map(dnaComplement);
}

export function isValidPair(coding: DnaBase, template: DnaBase): boolean {
  return dnaComplement(coding) === template;
}

export function cycleBase(base: DnaBase): DnaBase {
  const i = DNA_BASES.indexOf(base);
  return DNA_BASES[(i + 1) % DNA_BASES.length] as DnaBase;
}

export function setCodingBase(seq: DnaBase[], index: number, base: DnaBase): DnaBase[] {
  if (index < 0 || index >= seq.length) return seq;
  return seq.map((b, i) => (i === index ? base : b));
}

/** Enforce pairing when complement auto-fill is off: reject a change that would create a mismatch. */
export function setTemplateBase(
  coding: DnaBase[],
  template: DnaBase[],
  index: number,
  base: DnaBase,
): { template: DnaBase[]; error: string | null } {
  const target = coding[index];
  if (!target) return { template, error: null };
  if (!isValidPair(target, base)) {
    return { template, error: `${target} pairs with ${dnaComplement(target)}, not ${base}` };
  }
  return { template: template.map((b, i) => (i === index ? base : b)), error: null };
}

export function spliceIntrons(seq: DnaBase[]): DnaBase[] {
  const [start, end] = INTRON_RANGE;
  return seq.filter((_, i) => i < start || i >= end);
}

/** Transcribe coding DNA (T -> U); optionally remove the simplified intron region. */
export function transcribe(dna: DnaBase[], splice = true): RnaBase[] {
  const source = splice ? spliceIntrons(dna) : dna;
  return source.map(rnaFromDnaBase);
}

export interface AminoAcid {
  abbr: string;
  name: string;
  fa: string;
  hydrophobic: boolean;
}

const AA: Record<string, AminoAcid> = {
  A: { abbr: 'Ala', name: 'Alanine', fa: 'آلانین', hydrophobic: true },
  R: { abbr: 'Arg', name: 'Arginine', fa: 'آرژینین', hydrophobic: false },
  N: { abbr: 'Asn', name: 'Asparagine', fa: 'آسپاراژین', hydrophobic: false },
  D: { abbr: 'Asp', name: 'Aspartic acid', fa: 'آسپارتیک اسید', hydrophobic: false },
  C: { abbr: 'Cys', name: 'Cysteine', fa: 'سیستئین', hydrophobic: false },
  Q: { abbr: 'Gln', name: 'Glutamine', fa: 'گلوتامین', hydrophobic: false },
  E: { abbr: 'Glu', name: 'Glutamic acid', fa: 'گلوتامیک اسید', hydrophobic: false },
  G: { abbr: 'Gly', name: 'Glycine', fa: 'گلیسین', hydrophobic: false },
  H: { abbr: 'His', name: 'Histidine', fa: 'هیستیدین', hydrophobic: false },
  I: { abbr: 'Ile', name: 'Isoleucine', fa: 'ایزولوسین', hydrophobic: true },
  L: { abbr: 'Leu', name: 'Leucine', fa: 'لوسین', hydrophobic: true },
  K: { abbr: 'Lys', name: 'Lysine', fa: 'لیزین', hydrophobic: false },
  M: { abbr: 'Met', name: 'Methionine', fa: 'متیونین', hydrophobic: true },
  F: { abbr: 'Phe', name: 'Phenylalanine', fa: 'فنیل‌آلانین', hydrophobic: true },
  P: { abbr: 'Pro', name: 'Proline', fa: 'پرولین', hydrophobic: true },
  S: { abbr: 'Ser', name: 'Serine', fa: 'سرین', hydrophobic: false },
  T: { abbr: 'Thr', name: 'Threonine', fa: 'ترئونین', hydrophobic: false },
  W: { abbr: 'Trp', name: 'Tryptophan', fa: 'تریپتوفان', hydrophobic: true },
  Y: { abbr: 'Tyr', name: 'Tyrosine', fa: 'تیروزین', hydrophobic: true },
  V: { abbr: 'Val', name: 'Valine', fa: 'والین', hydrophobic: true },
};
export const STOP: AminoAcid = { abbr: 'Stop', name: 'Stop', fa: 'پایان', hydrophobic: false };

const CODON_AA: Record<string, keyof typeof AA | 'Stop'> = {
  UUU: 'F',
  UUC: 'F',
  UUA: 'L',
  UUG: 'L',
  CUU: 'L',
  CUC: 'L',
  CUA: 'L',
  CUG: 'L',
  AUU: 'I',
  AUC: 'I',
  AUA: 'I',
  AUG: 'M',
  GUU: 'V',
  GUC: 'V',
  GUA: 'V',
  GUG: 'V',
  UCU: 'S',
  UCC: 'S',
  UCA: 'S',
  UCG: 'S',
  CCU: 'P',
  CCC: 'P',
  CCA: 'P',
  CCG: 'P',
  ACU: 'T',
  ACC: 'T',
  ACA: 'T',
  ACG: 'T',
  GCU: 'A',
  GCC: 'A',
  GCA: 'A',
  GCG: 'A',
  UAU: 'Y',
  UAC: 'Y',
  UAA: 'Stop',
  UAG: 'Stop',
  CAU: 'H',
  CAC: 'H',
  CAA: 'Q',
  CAG: 'Q',
  AAU: 'N',
  AAC: 'N',
  AAA: 'K',
  AAG: 'K',
  GAU: 'D',
  GAC: 'D',
  GAA: 'E',
  GAG: 'E',
  UGU: 'C',
  UGC: 'C',
  UGA: 'Stop',
  UGG: 'W',
  CGU: 'R',
  CGC: 'R',
  CGA: 'R',
  CGG: 'R',
  AGU: 'S',
  AGC: 'S',
  AGA: 'R',
  AGG: 'R',
  GGU: 'G',
  GGC: 'G',
  GGA: 'G',
  GGG: 'G',
};

export function codonToAminoAcid(codon: string): AminoAcid | null {
  const key = codon.toUpperCase().replace(/T/g, 'U');
  const aa = CODON_AA[key];
  if (!aa) return null;
  return aa === 'Stop' ? STOP : (AA[aa] ?? null);
}

export const CODON_KEYS = Object.keys(CODON_AA);

export interface TranslationResult {
  aminoAcids: AminoAcid[];
  codons: string[];
  stoppedAtStop: boolean;
  trailingBases: number;
}

export function translate(mrna: RnaBase[]): TranslationResult {
  const codons: string[] = [];
  const aminoAcids: AminoAcid[] = [];
  let stoppedAtStop = false;
  for (let i = 0; i + 2 < mrna.length; i += 3) {
    const codon = mrna.slice(i, i + 3).join('');
    const aa = codonToAminoAcid(codon);
    if (!aa) continue;
    codons.push(codon);
    if (aa.abbr === 'Stop') {
      stoppedAtStop = true;
      break;
    }
    aminoAcids.push(aa);
  }
  return { aminoAcids, codons, stoppedAtStop, trailingBases: mrna.length % 3 };
}

export type MutationType = 'substitution' | 'insertion' | 'deletion';
export type MutationEffect = 'silent' | 'missense' | 'nonsense' | 'frameshift';

export interface MutationResult {
  dna: DnaBase[];
  effect: MutationEffect;
  referenceProtein: string;
  mutantProtein: string;
  descriptionKey: string;
}

export function applyMutation(
  dna: DnaBase[],
  type: MutationType,
  position: number,
  base: DnaBase = 'A',
): DnaBase[] {
  const pos = Math.max(0, Math.min(dna.length, position));
  if (type === 'substitution') return dna.map((b, i) => (i === pos ? base : b));
  if (type === 'insertion') return [...dna.slice(0, pos), base, ...dna.slice(pos)];
  return [...dna.slice(0, pos), ...dna.slice(pos + 1)];
}

export function classifyMutation(
  dna: DnaBase[],
  type: MutationType,
  position: number,
  base: DnaBase = 'A',
  splice = true,
): MutationResult {
  const referenceProtein = translate(transcribe(dna, splice))
    .aminoAcids.map((a) => a.abbr)
    .join('-');
  const mutated = applyMutation(dna, type, position, base);
  const mutantProtein = translate(transcribe(mutated, splice))
    .aminoAcids.map((a) => a.abbr)
    .join('-');
  let effect: MutationEffect;
  if (type !== 'substitution') {
    effect = 'frameshift';
  } else if (referenceProtein === mutantProtein) {
    effect = 'silent';
  } else {
    const mutantAa = translate(transcribe(mutated, splice)).aminoAcids;
    const refAa = translate(transcribe(dna, splice)).aminoAcids;
    const refStop = translate(transcribe(dna, splice)).stoppedAtStop;
    const mutantStop = translate(transcribe(mutated, splice)).stoppedAtStop;
    effect = (!refStop && mutantStop) || mutantAa.length < refAa.length ? 'nonsense' : 'missense';
  }
  return {
    dna: mutated,
    effect,
    referenceProtein,
    mutantProtein,
    descriptionKey: `mutation.${effect}`,
  };
}

export interface FoldPoint {
  x: number;
  y: number;
  abbr: string;
  hydrophobic: boolean;
}

/** Stylised 2D protein-fold toy: hydrophobic residues pull toward the core, hydrophilic ones sit outward. */
export function foldChain(chain: AminoAcid[]): FoldPoint[] {
  const n = chain.length;
  if (n === 0) return [];
  const points: FoldPoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const aa = chain[i] as AminoAcid;
    const t = (i + 1) / n;
    const radius = aa.hydrophobic ? 18 + 22 * t * 0.55 : 62 + 16 * t;
    const angle = i * goldenAngle + t * 1.4;
    points.push({
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      abbr: aa.abbr,
      hydrophobic: aa.hydrophobic,
    });
  }
  // light deterministic relaxation to cluster hydrophobic points and spread hydrophilic points
  for (let iter = 0; iter < 24; iter++) {
    for (let i = 0; i < n; i++) {
      const a = points[i] as FoldPoint;
      for (let j = i + 1; j < n; j++) {
        const b = points[j] as FoldPoint;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.max(1, Math.hypot(dx, dy));
        const bothHydro = a.hydrophobic && b.hydrophobic;
        const desired = bothHydro ? 18 : 34;
        const push = ((d - desired) / d) * 0.06;
        if (push !== 0) {
          a.x += dx * push;
          a.y += dy * push;
          b.x -= dx * push;
          b.y -= dy * push;
        }
      }
      const r = Math.hypot(a.x, a.y);
      const target = a.hydrophobic ? 30 : 78;
      a.x += (a.x / (r || 1)) * (target - r) * 0.04;
      a.y += (a.y / (r || 1)) * (target - r) * 0.04;
    }
  }
  return points.map((p) => ({ ...p, x: Number(p.x.toFixed(2)), y: Number(p.y.toFixed(2)) }));
}

export function makeDefaultDna(): DnaBase[] {
  return 'ATGGCCTATTAA'.split('') as DnaBase[];
}
