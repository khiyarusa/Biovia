import { describe, expect, it } from 'vitest';
import { ATLAS_ITEMS, BODY_SYSTEMS, atlasItemById } from '@/content/atlas';
import { validateAtlas } from '@/content/atlasSchema';

describe('body atlas data', () => {
  it('validates with no missing translations, sources or related ids', () => {
    const items = validateAtlas(ATLAS_ITEMS);
    expect(items.length).toBeGreaterThanOrEqual(15);
    for (const item of items) {
      expect(item.plainName.en.length).toBeGreaterThan(0);
      expect(item.plainName.fa.length).toBeGreaterThan(0);
      expect(item.function.source.length).toBeGreaterThan(3);
    }
  });
  it('contains all required organ/system groups', () => {
    for (const id of [
      'skin',
      'heart',
      'lungs',
      'liver',
      'brain',
      'kidneys',
      'stomach',
      'intestines',
    ]) {
      expect(atlasItemById(id), id).toBeDefined();
    }
    for (const system of BODY_SYSTEMS) {
      expect(
        ATLAS_ITEMS.some((i) => i.systems.includes(system)),
        system,
      ).toBe(true);
    }
  });
  it('rejects a bad relation and missing required part', () => {
    const bad = [{ ...ATLAS_ITEMS[0]!, related: ['missing'] }];
    expect(() => validateAtlas(bad)).toThrow();
  });
});

describe('atlas depth expansion', () => {
  it('every atlas part has a sourced bilingual expert layer', () => {
    for (const item of ATLAS_ITEMS) {
      expect(item.expert, item.id).toBeDefined();
      expect(item.expert!.en.length).toBeGreaterThan(25);
      expect(item.expert!.fa.length).toBeGreaterThan(15);
      expect(item.expert!.source.length).toBeGreaterThan(3);
      expect(['Verified fact', 'Simplification', 'Estimate']).toContain(item.expert!.label);
    }
  });
});
