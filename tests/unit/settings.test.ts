import { describe, expect, it } from 'vitest';
import { createSafeStorage } from '@/lib/storage';
import {
  SETTINGS_KEY,
  defaultSettings,
  formatNumber,
  loadSettings,
  migrateSettings,
  saveSettings,
} from '@/features/settings/settings';

function memoryStorage() {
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

describe('settings store', () => {
  it('migrates a v0 flat fixture to current defaults', () => {
    const res = migrateSettings({ theme: 'dark', language: 'fa' });
    expect(res.recovered).toBe(false);
    expect(res.settings.theme).toBe('dark');
    expect(res.settings.language).toBe('fa');
    expect(res.settings.quality).toBe('auto');
    expect(res.settings.webgpuOptIn).toBe(false);
  });
  it('recovers from corrupt JSON with defaults and keeps a backup', () => {
    const storage = memoryStorage();
    storage.set(SETTINGS_KEY, '{broken');
    const res = loadSettings(storage);
    expect(res.recovered).toBe(true);
    expect(res.reason).toBe('corrupt-json');
    expect(res.settings).toEqual(defaultSettings());
    expect(storage.get(`${SETTINGS_KEY}:backup`)).toBe('{broken');
  });
  it('recovers from invalid field values', () => {
    const storage = memoryStorage();
    storage.set(SETTINGS_KEY, JSON.stringify({ version: 1, data: { theme: 'neon' } }));
    const res = loadSettings(storage);
    expect(res.recovered).toBe(true);
    expect(res.settings.theme).toBe('light');
  });
  it('persists and reloads a round trip', () => {
    const storage = memoryStorage();
    expect(saveSettings({ ...defaultSettings(), theme: 'dark', reduceMotion: true }, storage)).toBe(
      true,
    );
    expect(loadSettings(storage).settings).toMatchObject({ theme: 'dark', reduceMotion: true });
  });
  it('falls back to in-memory storage when localStorage throws', () => {
    const broken = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
      removeItem: () => {},
    } as unknown as Storage;
    const safe = createSafeStorage(broken);
    expect(safe.set('k', 'v')).toBe(false);
    expect(safe.get('k')).toBe('v');
  });
  it('formats Persian numerals only when enabled', () => {
    expect(formatNumber(12, 'fa', true)).toBe('۱۲');
    expect(formatNumber(12, 'fa', false)).toBe('12');
    expect(formatNumber(12, 'en', true)).toBe('12');
  });
});
