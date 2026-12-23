import { describe, expect, it } from 'vitest';
import en from '@/i18n/en.json';
import fa from '@/i18n/fa.json';

describe('i18n key parity', () => {
  it('has identical key sets in English and Persian', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(fa).sort());
  });
  it('has no empty values', () => {
    for (const [k, v] of Object.entries({ ...en, ...fa })) expect(v.trim(), k).not.toBe('');
  });
});
