import { z } from 'zod';
import { createSafeStorage, type SafeStorage } from '@/lib/storage';

export const ONBOARDING_KEY = 'biovia:onboarding';
const schema = z.object({
  version: z.number().int().min(1),
  step: z.number().int().min(0).max(2),
  completed: z.boolean(),
});
export type OnboardingState = z.infer<typeof schema>;
export const TOTAL_ONBOARDING_STEPS = 3;

export function defaultOnboarding(): OnboardingState {
  return { version: 1, step: 0, completed: false };
}

export function loadOnboarding(storage: SafeStorage = createSafeStorage()): OnboardingState {
  const raw = storage.get(ONBOARDING_KEY);
  if (!raw) return defaultOnboarding();
  try {
    const parsed = schema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : defaultOnboarding();
  } catch {
    return defaultOnboarding();
  }
}

export function saveOnboarding(
  state: OnboardingState,
  storage: SafeStorage = createSafeStorage(),
): boolean {
  return storage.set(ONBOARDING_KEY, JSON.stringify(state));
}

export function nextStep(state: OnboardingState): OnboardingState {
  if (state.step >= TOTAL_ONBOARDING_STEPS - 1)
    return { ...state, step: TOTAL_ONBOARDING_STEPS - 1, completed: true };
  return { ...state, step: state.step + 1 };
}

export function prevStep(state: OnboardingState): OnboardingState {
  return { ...state, step: Math.max(0, state.step - 1) };
}

export function finishOnboarding(state: OnboardingState): OnboardingState {
  return { ...state, completed: true };
}
