import { useSyncExternalStore } from 'react';
import { createSafeStorage } from '@/lib/storage';
import { loadSettings, saveSettings, type Settings } from '@/features/settings/settings';

let current: Settings = loadSettings().settings;
const listeners = new Set<() => void>();
const storage = createSafeStorage();

export function getSettings(): Settings {
  return current;
}

export function updateSettings(patch: Partial<Settings>): boolean {
  current = { ...current, ...patch };
  const persisted = saveSettings(current, storage);
  listeners.forEach((l) => l());
  return persisted;
}

export function replaceSettings(next: Settings): void {
  current = next;
  saveSettings(current, storage);
  listeners.forEach((l) => l());
}

export function useSettings(): Settings {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => current,
  );
}
