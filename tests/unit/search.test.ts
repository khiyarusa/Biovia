import { describe, expect, it } from 'vitest';
import { GLOSSARY } from '@/content/glossary';
import { validateGlossary } from '@/content/glossarySchema';
import { buildSearchIndex, normalizeSearch, searchContent } from '@/sim/search';

describe('glossary and content validation', () => {
  it('ships at least 30 hand-authored FA/EN glossary terms with examples and sources', () => {
    const terms = validateGlossary(GLOSSARY);
    expect(terms.length).toBeGreaterThanOrEqual(30);
    for (const t of terms) {
      expect(t.term.fa.trim()).not.toBe('');
      expect(t.definition.en.trim()).not.toBe('');
      expect(t.example.fa.trim()).not.toBe('');
      expect(t.source.length).toBeGreaterThan(3);
    }
  });

  it('rejects duplicate ids and incomplete entries', () => {
    expect(() => validateGlossary([...GLOSSARY, GLOSSARY[0]])).toThrow(/Duplicate/);
    expect(() => validateGlossary([{ ...GLOSSARY[0], definition: { en: '', fa: 'x' } }])).toThrow();
    expect(() => validateGlossary(GLOSSARY.slice(0, 3))).toThrow(/at least 20/);
  });
});

describe('global search', () => {
  const index = buildSearchIndex();

  it('normalises Persian variants and finds قلب in both languages', () => {
    expect(normalizeSearch('قلب')).toBe('قلب');
    const results = searchContent('قلب', index);
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]!.type).toBe('part');
    expect(searchContent('heart', index).length).toBeGreaterThan(0);
    expect(
      searchContent('DNA', index).some((r) => r.type === 'organelle' || r.type === 'term'),
    ).toBe(true);
  });

  it('supports fuzzy typo tolerance and ranks exact title first', () => {
    const fuzzy = searchContent('mitocondria', index);
    expect(fuzzy.some((r) => r.id === 'organelle-mitochondria')).toBe(true);
    const exact = searchContent('heart', index);
    expect(exact[0]!.title.en.toLowerCase()).toBe('heart');
  });

  it('returns empty for blank queries and trans-lingual finds for missions/species', () => {
    expect(searchContent('', index)).toEqual([]);
    expect(searchContent('rabbit', index).some((r) => r.type === 'species')).toBe(true);
    expect(searchContent('خرگوش', index).some((r) => r.type === 'species')).toBe(true);
    expect(searchContent('Find the heart', index).some((r) => r.type === 'mission')).toBe(true);
  });
});
