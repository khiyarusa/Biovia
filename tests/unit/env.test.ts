import { describe, expect, it } from 'vitest';
import { parseEnv } from '@/lib/env';

describe('environment schema', () => {
  it('accepts valid env values', () => {
    expect(parseEnv({ VITE_APP_ENV: 'production', VITE_LOG_LEVEL: 'warn' })).toEqual({
      VITE_APP_ENV: 'production',
      VITE_LOG_LEVEL: 'warn',
    });
  });
  it('applies development defaults', () => {
    expect(parseEnv({})).toEqual({ VITE_APP_ENV: 'development', VITE_LOG_LEVEL: 'info' });
  });
  it('rejects invalid values with the named field', () => {
    expect(() => parseEnv({ VITE_APP_ENV: 'staging' })).toThrow(/VITE_APP_ENV/);
  });
  it('rejects unknown log level with the named field', () => {
    expect(() => parseEnv({ VITE_LOG_LEVEL: 'verbose' })).toThrow(/VITE_LOG_LEVEL/);
  });
});
