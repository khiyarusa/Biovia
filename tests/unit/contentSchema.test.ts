import { describe, expect, it } from 'vitest';
import { validateEntities } from '@/content/schema';

const base = {
  id: 'heart',
  level: 'organ',
  parent: null,
  plainName: { en: 'Heart', fa: 'قلب' },
  scientificName: 'Cor',
  function: {
    en: 'Pumps blood.',
    fa: 'خون را پمپ می‌کند.',
    label: 'Verified fact',
    source: 'OpenStax',
  },
};

describe('content schema validator', () => {
  it('accepts a valid entity', () => {
    expect(validateEntities([base])).toHaveLength(1);
  });
  it('rejects a missing Persian translation', () => {
    expect(() => validateEntities([{ ...base, plainName: { en: 'Heart', fa: '' } }])).toThrow();
  });
  it('rejects a missing honesty label', () => {
    expect(() =>
      validateEntities([{ ...base, function: { ...base.function, label: undefined } }]),
    ).toThrow();
  });
  it('rejects duplicate ids', () => {
    expect(() => validateEntities([base, base])).toThrow(/Duplicate/);
  });
  it('rejects a dangling parent', () => {
    expect(() => validateEntities([{ ...base, parent: 'missing' }])).toThrow(/missing parent/);
  });
  it('rejects a missing source', () => {
    expect(() =>
      validateEntities([{ ...base, function: { ...base.function, source: '' } }]),
    ).toThrow();
  });
});
