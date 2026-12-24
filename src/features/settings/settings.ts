import { z } from 'zod';
import { runMigrations } from '@/lib/migrations';
import { createSafeStorage, type SafeStorage } from '@/lib/storage';
import { QUALITY_TIERS, type QualityTier } from '@/features/quality/quality';

export const settingsSchema = z.object({
  theme: z.enum(['light', 'dark']).default('light'),
  density: z.enum(['comfortable', 'compact']).default('comfortable'),
  language: z.enum(['fa', 'en']).default('en'),
  reduceMotion: z.boolean().default(false),
  persianNumerals: z.boolean().default(false),
  highContrast: z.boolean().default(false),
  largeText: z.boolean().default(false),
  colorblindSafe: z.boolean().default(false),
  webgpuOptIn: z.boolean().default(false),
  postEffects: z.boolean().default(true),
  quality: z.enum(['auto', ...QUALITY_TIERS]).default('auto'),
});

export type Settings = z.infer<typeof settingsSchema>;
export type SettingsInput = Partial<Settings>;
export const SETTINGS_KEY = 'biovia:settings';
export const SETTINGS_VERSION = 1;

export function defaultSettings(): Settings {
  return settingsSchema.parse({});
}

export interface LoadResult {
  settings: Settings;
  recovered: boolean;
  reason?: string;
}

export function migrateSettings(raw: unknown): LoadResult {
  const migrated = runMigrations(raw, SETTINGS_VERSION, [{ from: 0, to: 1, up: (data) => data }]);
  if (!migrated.ok)
    return { settings: defaultSettings(), recovered: true, reason: migrated.reason };
  const parsed = settingsSchema.safeParse({
    ...defaultSettings(),
    ...(typeof migrated.data === 'object' && migrated.data ? migrated.data : {}),
  });
  if (!parsed.success)
    return {
      settings: defaultSettings(),
      recovered: true,
      reason: migrated.version === 0 ? 'invalid-v0' : 'invalid-data',
    };
  return { settings: parsed.data, recovered: false };
}

export function loadSettings(storage: SafeStorage = createSafeStorage()): LoadResult {
  const raw = storage.get(SETTINGS_KEY);
  if (!raw) return { settings: defaultSettings(), recovered: false };
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    storage.set(`${SETTINGS_KEY}:backup`, raw);
    storage.set(
      SETTINGS_KEY,
      JSON.stringify({ version: SETTINGS_VERSION, data: defaultSettings() }),
    );
    return { settings: defaultSettings(), recovered: true, reason: 'corrupt-json' };
  }
  const result = migrateSettings(parsed);
  if (result.recovered) {
    storage.set(SETTINGS_KEY, JSON.stringify({ version: SETTINGS_VERSION, data: result.settings }));
  }
  return result;
}

export function saveSettings(
  settings: Settings,
  storage: SafeStorage = createSafeStorage(),
): boolean {
  const parsed = settingsSchema.parse(settings);
  return storage.set(SETTINGS_KEY, JSON.stringify({ version: SETTINGS_VERSION, data: parsed }));
}

export function resolveQuality(quality: Settings['quality'], detected: QualityTier): QualityTier {
  return quality === 'auto' ? detected : quality;
}

/** Convert ASCII digits to Persian digits when the option is enabled. */
export function formatNumber(
  value: number | string,
  locale: 'fa' | 'en',
  persianNumerals = false,
): string {
  const text = String(value);
  if (locale === 'fa' && persianNumerals) {
    return text.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)] ?? d);
  }
  return text;
}
