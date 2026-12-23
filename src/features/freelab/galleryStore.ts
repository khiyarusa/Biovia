import { createSafeStorage, type SafeStorage } from '@/lib/storage';
import { runMigrations } from '@/lib/migrations';
import { validateSceneList } from '@/content/freeLabSchema';
import type { SceneDoc } from '@/content/freeLab';
import { newScene } from '@/sim/freelab';

export const SCENES_KEY = 'biovia:scenes';
export const SCENES_VERSION = 1;

export function loadScenes(storage: SafeStorage = createSafeStorage()): {
  scenes: SceneDoc[];
  recovered: boolean;
} {
  const raw = storage.get(SCENES_KEY);
  if (!raw) return { scenes: [], recovered: false };
  try {
    const migrated = runMigrations(JSON.parse(raw), SCENES_VERSION, [
      { from: 0, to: 1, up: (data) => (Array.isArray(data) ? { scenes: data } : data) },
    ]);
    if (!migrated.ok) throw new Error(migrated.reason ?? 'migration');
    const data = migrated.data as { scenes?: unknown };
    const scenes = validateSceneList(data.scenes);
    return { scenes, recovered: false };
  } catch {
    storage.set(`${SCENES_KEY}:backup`, raw);
    storage.set(SCENES_KEY, JSON.stringify({ version: SCENES_VERSION, scenes: [] }));
    return { scenes: [], recovered: true };
  }
}

export function saveScenes(scenes: SceneDoc[], storage: SafeStorage = createSafeStorage()) {
  const valid = validateSceneList(scenes);
  return storage.set(SCENES_KEY, JSON.stringify({ version: SCENES_VERSION, scenes: valid }));
}

export function upsertScene(scenes: SceneDoc[], scene: SceneDoc): SceneDoc[] {
  const idx = scenes.findIndex((s) => s.id === scene.id);
  if (idx === -1) return [...scenes, scene];
  return scenes.map((s) => (s.id === scene.id ? scene : s));
}

export function deleteScene(scenes: SceneDoc[], id: string): SceneDoc[] {
  return scenes.filter((s) => s.id !== id);
}

export function renameSavedScene(scenes: SceneDoc[], id: string, name: string): SceneDoc[] {
  const clean = name.trim().slice(0, 80) || 'Untitled scene';
  return scenes.map((s) => (s.id === id ? { ...s, name: clean, updatedAt: Date.now() } : s));
}

export function createSavedScene(name = 'Untitled scene'): SceneDoc {
  return newScene(name);
}
