import { describe, expect, it } from 'vitest';
import {
  ONBOARDING_KEY,
  defaultOnboarding,
  finishOnboarding,
  loadOnboarding,
  nextStep,
  prevStep,
  saveOnboarding,
} from '@/features/onboarding/onboarding';

function memory() {
  const map = new Map<string, string>();
  return {
    get: (k: string) => map.get(k) ?? null,
    set: (k: string, v: string) => {
      map.set(k, v);
      return true;
    },
    remove: (k: string) => {
      map.delete(k);
    },
    map,
  };
}

describe('onboarding state machine', () => {
  it('advances and completes after the third step', () => {
    let s = defaultOnboarding();
    s = nextStep(s);
    expect(s.step).toBe(1);
    s = nextStep(s);
    expect(s.step).toBe(2);
    s = nextStep(s);
    expect(s).toMatchObject({ step: 2, completed: true });
  });
  it('never goes before the first step', () => {
    expect(prevStep(defaultOnboarding()).step).toBe(0);
  });
  it('skip finishes and persists', () => {
    const storage = memory();
    saveOnboarding(finishOnboarding(defaultOnboarding()), storage);
    expect(loadOnboarding(storage).completed).toBe(true);
  });
  it('recovers corrupt onboarding storage to defaults', () => {
    const storage = memory();
    storage.set(ONBOARDING_KEY, 'not-json');
    expect(loadOnboarding(storage)).toEqual(defaultOnboarding());
  });
  it('resumes from saved step', () => {
    const storage = memory();
    saveOnboarding({ version: 1, step: 1, completed: false }, storage);
    expect(loadOnboarding(storage).step).toBe(1);
  });
});
