import { describe, expect, it } from 'vitest';
import { ambientParticleCount } from '@/design/AmbientLife';
import { QUALITY_PRESETS } from '@/features/quality/quality';

describe('ambient life layer budget', () => {
  it('caps decorative particles per quality tier', () => {
    const potato = ambientParticleCount(QUALITY_PRESETS.potato.labelDensity);
    const high = ambientParticleCount(QUALITY_PRESETS.high.labelDensity);
    expect(potato).toBe(9);
    expect(high).toBe(27);
    expect(high).toBeLessThanOrEqual(28);
    expect(ambientParticleCount(10)).toBe(28);
  });
});
