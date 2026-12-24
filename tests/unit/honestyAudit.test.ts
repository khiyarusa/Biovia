import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GLOSSARY } from '@/content/glossary';
import { validateGlossary } from '@/content/glossarySchema';
import { TISSUES } from '@/content/tissues';
import { MOLECULAR_FACTS } from '@/content/molecular';
import { ATLAS_ITEMS } from '@/content/atlas';
import { QUESTION_BANK } from '@/content/quizBank';
import { MISSIONS } from '@/content/missions';

describe('v2 honesty audit guardrails', () => {
  it('ships no shipped-surface placeholder copy', () => {
    for (const lang of ['en', 'fa']) {
      const json = readFileSync(`src/i18n/${lang}.json`, 'utf8').toLowerCase();
      expect(json).not.toContain('coming soon');
      expect(json).not.toContain('lorem ipsum');
      expect(json).not.toContain('tbd');
    }
  });

  it('keeps all audit-scoped records sourced and bilingual', () => {
    expect(() => validateGlossary(GLOSSARY)).not.toThrow();
    const ids = new Set(GLOSSARY.map((g) => g.id));
    for (const id of [
      'codominance',
      'action-potential',
      'antibiotic-resistance',
      'carrying-capacity',
      'common-ancestor',
      'chlorophyll',
      'pollination',
    ])
      expect(ids).toContain(id);
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(51);
    for (const item of [...ATLAS_ITEMS, ...TISSUES])
      expect(item.function.source.length).toBeGreaterThan(3);
    for (const fact of MOLECULAR_FACTS) expect(fact.source.length).toBeGreaterThan(3);
  });

  it('backs quiz and mission counts with real records', () => {
    expect(QUESTION_BANK.length).toBeGreaterThanOrEqual(300);
    expect(new Set(QUESTION_BANK.map((q) => q.id)).size).toBe(QUESTION_BANK.length);
    expect(MISSIONS.length).toBeGreaterThanOrEqual(30);
    for (const q of QUESTION_BANK) expect(q.explanation.en.length).toBeGreaterThan(5);
  });
});
