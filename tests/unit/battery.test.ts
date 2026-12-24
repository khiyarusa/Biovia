import { describe, expect, it } from 'vitest';
import { shouldUseBatterySaver } from '@/features/quality/useBatterySaver';

describe('battery saver signal', () => {
  it('activates only when unplugged and at or below 20%', () => {
    expect(shouldUseBatterySaver(null)).toBe(false);
    expect(shouldUseBatterySaver({ level: 0.15, charging: false })).toBe(true);
    expect(shouldUseBatterySaver({ level: 0.2, charging: false })).toBe(true);
    expect(shouldUseBatterySaver({ level: 0.21, charging: false })).toBe(false);
    expect(shouldUseBatterySaver({ level: 0.1, charging: true })).toBe(false);
  });
});
