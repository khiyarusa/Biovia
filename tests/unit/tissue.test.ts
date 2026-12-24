import { describe, expect, it } from 'vitest';
import { TISSUES, tissueCellCount, tissueById, validateTissues } from '@/content/tissues';
import { QUALITY_PRESETS } from '@/features/quality/quality';

describe('tissue content and scale', () => {
  it('ships five sourced bilingual tissues with honesty labels', () => {
    expect(() => validateTissues(TISSUES)).not.toThrow();
    expect(TISSUES.map((t) => t.id)).toEqual(['epithelium', 'muscle', 'nerve', 'blood', 'bone']);
    for (const t of TISSUES) {
      expect(t.plainName.fa).not.toBe(t.plainName.en);
      expect(t.function.source.length).toBeGreaterThan(3);
      expect(t.fact.source.length).toBeGreaterThan(3);
      expect(tissueById(t.id).id).toBe(t.id);
    }
  });
  it('keeps illustrative SVG glyph counts tier-capped and never inflated', () => {
    const potato = tissueCellCount(QUALITY_PRESETS.potato.labelDensity);
    const high = tissueCellCount(QUALITY_PRESETS.high.labelDensity);
    const ultra = tissueCellCount(QUALITY_PRESETS.ultra.labelDensity);
    expect(potato).toBeLessThan(high);
    expect(ultra).toBeLessThanOrEqual(40);
    expect(potato).toBeGreaterThanOrEqual(4);
  });
});
