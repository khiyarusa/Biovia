import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { runMigrations } from '@/lib/migrations';
import { SW_CACHE_VERSION } from '@/lib/offline';
import { migrateSettings } from '@/features/settings/settings';
import { migrateProgress } from '@/features/missions/progress';
import { loadScenes } from '@/features/freelab/galleryStore';
import { createSafeStorage } from '@/lib/storage';

describe('versioned data migration framework', () => {
  const chain = [
    { from: 0, to: 1, up: (d: unknown) => ({ step: 1, from: d }) },
    { from: 1, to: 2, up: (d: unknown) => ({ ...(d as object), step: 2 }) },
  ];

  it('migrates legacy flat v0 data and envelopes up to latest', () => {
    const legacy = runMigrations({ name: 'old' }, 2, chain);
    expect(legacy.ok).toBe(true);
    expect(legacy.migrated).toBe(true);
    expect(legacy.version).toBe(2);
    expect(legacy.data).toEqual({ step: 2, from: { name: 'old' } });
    const envelope = runMigrations({ version: 1, data: { a: 1 } }, 2, chain);
    expect(envelope.ok).toBe(true);
    expect(envelope.data).toEqual({ a: 1, step: 2 });
  });

  it('fails safely on future versions, missing steps, bad input and throwing steps', () => {
    expect(runMigrations({ version: 9, data: {} }, 2, chain)).toMatchObject({
      ok: false,
      reason: 'future-version',
    });
    expect(runMigrations({ version: 0, data: {} }, 2, [chain[1]!])).toMatchObject({
      ok: false,
      reason: 'missing-migration',
    });
    expect(runMigrations(null, 1, chain).ok).toBe(false);
    expect(
      runMigrations({ version: 0, data: {} }, 1, [
        {
          from: 0,
          to: 1,
          up: () => {
            throw new Error('boom');
          },
        },
      ]),
    ).toMatchObject({ ok: false, reason: 'migration-threw' });
  });

  it('routes settings, missions and scenes through the framework with legacy support', () => {
    const legacySettings = migrateSettings({ theme: 'dark', language: 'fa' });
    expect(legacySettings.recovered).toBe(false);
    expect(legacySettings.settings.theme).toBe('dark');
    expect(legacySettings.settings.language).toBe('fa');
    expect(migrateSettings({ version: 99, data: {} }).recovered).toBe(true);

    const legacyMission = migrateProgress({
      xp: 10,
      completed: [],
      objectiveDone: {},
      lastMissionId: null,
    });
    expect(legacyMission.recovered).toBe(false);
    expect(legacyMission.state.xp).toBe(10);

    const storage = createSafeStorage();
    const legacyScenes = [{ version: 1, id: 's1', name: 'Legacy', items: [], updatedAt: 1 }];
    storage.set('biovia:scenes', JSON.stringify(legacyScenes));
    const loaded = loadScenes(storage);
    expect(loaded.recovered).toBe(false);
    expect(loaded.scenes).toHaveLength(1);
  });
});

describe('offline service worker shell', () => {
  it('ships a cache-versioned service worker matching the shared constant', () => {
    const sw = readFileSync('public/sw.js', 'utf8');
    expect(SW_CACHE_VERSION).toMatch(/^biovia-shell-v\d+$/);
    expect(sw).toContain(SW_CACHE_VERSION);
    expect(sw).toContain("addEventListener('install'");
    expect(sw).toContain("addEventListener('activate'");
    expect(sw).toContain("addEventListener('fetch'");
    expect(sw).toContain('caches.delete');
    expect(sw).toContain("request.mode === 'navigate'");
  });

  it('keeps Tauri bundling pointed at the built web assets', () => {
    const conf = JSON.parse(readFileSync('apps/desktop/src-tauri/tauri.conf.json', 'utf8'));
    expect(conf.build.frontendDist).toContain('dist');
    expect(conf.bundle.active).toBe(true);
  });
});
