import { describe, expect, it } from 'vitest';
import { MOLECULAR_FACTS, validateMolecularFacts } from '@/content/molecular';
import { MISCONCEPTIONS } from '@/content/cells';
import { QUESTION_BANK } from '@/content/quizBank';

describe('molecular depth records', () => {
  it('validates bilingual sourced facts and marks ranged numbers as Estimate', () => {
    expect(() => validateMolecularFacts(MOLECULAR_FACTS)).not.toThrow();
    expect(MOLECULAR_FACTS.length).toBeGreaterThanOrEqual(5);
    for (const f of MOLECULAR_FACTS) {
      expect(f.statement.fa.length).toBeGreaterThan(5);
      expect(f.source.length).toBeGreaterThan(3);
      if (f.range) expect(f.label).toBe('Estimate');
    }
    expect(() =>
      validateMolecularFacts([...MOLECULAR_FACTS, { ...MOLECULAR_FACTS[0], id: 'dup-fact' }]),
    ).not.toThrow();
    expect(() =>
      validateMolecularFacts([
        ...MOLECULAR_FACTS,
        MOLECULAR_FACTS[0],
        MOLECULAR_FACTS[1],
        MOLECULAR_FACTS[2],
      ]),
    ).toThrow(/Duplicate/);
  });

  it('adds new misconception cards and derives quiz questions from them', () => {
    const ids = MISCONCEPTIONS.map((m) => m.id);
    for (const id of [
      'ribosome-membrane',
      'dna-direct-protein',
      'lysosome-energy',
      'mutation-always-harmful',
    ]) {
      expect(ids).toContain(id);
    }
    const misconceptionQuestions = QUESTION_BANK.filter((q) => q.id.startsWith('cell-myth-'));
    expect(misconceptionQuestions.length).toBeGreaterThanOrEqual(MISCONCEPTIONS.length);
  });
});
