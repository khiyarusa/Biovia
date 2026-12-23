import { describe, expect, it } from 'vitest';
import {
  CODON_KEYS,
  INTRON_RANGE,
  applyMutation,
  classifyMutation,
  codonToAminoAcid,
  complementStrand,
  foldChain,
  isValidPair,
  makeDefaultDna,
  rnaFromDnaBase,
  setTemplateBase,
  spliceIntrons,
  transcribe,
  translate,
  type DnaBase,
} from '@/sim/dna';

describe('DNA pairing and transcription', () => {
  it('enforces A-T and C-G pairing', () => {
    expect(isValidPair('A', 'T')).toBe(true);
    expect(isValidPair('A', 'G')).toBe(false);
    expect(isValidPair('C', 'G')).toBe(true);
    expect(complementStrand(['A', 'T', 'C', 'G'])).toEqual(['T', 'A', 'G', 'C']);
  });
  it('rejects an invalid manual template base when auto-fill is off', () => {
    const coding: DnaBase[] = ['A', 'T', 'C', 'G'];
    const template = complementStrand(coding);
    const res = setTemplateBase(coding, template, 0, 'G');
    expect(res.error).toContain('A pairs with T');
    expect(res.template).toEqual(template);
    expect(setTemplateBase(coding, template, 0, 'T').error).toBeNull();
  });
  it('transcribes T to U and splices the simplified intron when enabled', () => {
    expect(rnaFromDnaBase('T')).toBe('U');
    expect(rnaFromDnaBase('A')).toBe('A');
    const dna = makeDefaultDna();
    const unspliced = transcribe(dna, false).join('');
    expect(unspliced).toBe('AUGGCCUAUUAA');
    const spliced = spliceIntrons(dna);
    expect(spliced.length).toBe(dna.length - (INTRON_RANGE[1] - INTRON_RANGE[0]));
    expect(transcribe(dna, true).join('')).toBe('AUGUAUUAA');
  });
});

describe('translation and codon table', () => {
  it('has all 64 codons and correct stop codons', () => {
    expect(CODON_KEYS).toHaveLength(64);
    expect(codonToAminoAcid('AUG')?.abbr).toBe('Met');
    expect(codonToAminoAcid('UAA')?.abbr).toBe('Stop');
    expect(codonToAminoAcid('UAG')?.abbr).toBe('Stop');
    expect(codonToAminoAcid('UGA')?.abbr).toBe('Stop');
    expect(codonToAminoAcid('UGG')?.abbr).toBe('Trp');
  });
  it('translates mRNA to an amino-acid chain and stops at a stop codon', () => {
    const res = translate(['A', 'U', 'G', 'G', 'C', 'C', 'U', 'A', 'U', 'U', 'A', 'A']);
    expect(res.aminoAcids.map((a) => a.abbr)).toEqual(['Met', 'Ala', 'Tyr']);
    expect(res.stoppedAtStop).toBe(true);
    expect(res.trailingBases).toBe(0);
  });
});

describe('mutation classification', () => {
  const dna = makeDefaultDna();
  it('classifies a silent substitution (GCC -> GCT, both Ala)', () => {
    const res = classifyMutation(dna, 'substitution', 5, 'T');
    expect(res.effect).toBe('silent');
  });
  it('classifies a nonsense substitution (TAT -> TAA stop)', () => {
    const res = classifyMutation(dna, 'substitution', 8, 'A', false);
    expect(res.effect).toBe('nonsense');
  });
  it('classifies a missense substitution', () => {
    const res = classifyMutation(dna, 'substitution', 6, 'C', false);
    expect(res.effect).toBe('missense');
    expect(res.mutantProtein).not.toBe(res.referenceProtein);
  });
  it('classifies insertion and deletion as frameshift', () => {
    expect(classifyMutation(dna, 'insertion', 4, 'A').effect).toBe('frameshift');
    expect(classifyMutation(dna, 'deletion', 4).effect).toBe('frameshift');
    expect(applyMutation(dna, 'deletion', 0).length).toBe(dna.length - 1);
  });
});

describe('protein fold toy', () => {
  it('folds deterministically and clusters hydrophobic residues closer to the core', () => {
    const chain = translate([
      'A',
      'U',
      'G',
      'U',
      'U',
      'U',
      'C',
      'G',
      'A',
      'U',
      'U',
      'C',
      'C',
      'C',
      'G',
      'G',
      'G',
      'U',
      'U',
      'U',
      'U',
      'A',
      'A',
    ]).aminoAcids;
    const a = foldChain(chain);
    const b = foldChain(chain);
    expect(a).toEqual(b);
    const hydro = a.filter((p) => p.hydrophobic);
    const philic = a.filter((p) => !p.hydrophobic);
    if (hydro.length && philic.length) {
      const avg = (pts: typeof a) => pts.reduce((s, p) => s + Math.hypot(p.x, p.y), 0) / pts.length;
      expect(avg(hydro)).toBeLessThan(avg(philic));
    }
  });
  it('returns no points for an empty chain', () => {
    expect(foldChain([])).toEqual([]);
  });
});
