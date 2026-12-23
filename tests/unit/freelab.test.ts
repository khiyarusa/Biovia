import { describe, expect, it } from 'vitest';
import { ScenePreset, SCENE_PRESETS, SPAWN_ITEMS, MAX_SCENE_ITEMS } from '@/content/freeLab';
import { validateScene } from '@/content/freeLabSchema';
import {
  addSceneItem,
  newScene,
  removeSceneItem,
  renameScene,
  sceneCaption,
  sceneKinds,
  updateSceneItem,
} from '@/sim/freelab';
import {
  deleteScene,
  loadScenes,
  renameSavedScene,
  saveScenes,
  upsertScene,
} from '@/features/freelab/galleryStore';
import { createSafeStorage } from '@/lib/storage';

describe('free lab scenes', () => {
  it('scene round-trips through JSON validation and updates name/items', () => {
    let scene = newScene('Test scene');
    scene = addSceneItem(scene, 'animal-cell');
    scene = addSceneItem(scene, 'leaf');
    expect(scene.items).toHaveLength(2);
    const item = scene.items[0]!;
    scene = updateSceneItem(scene, item.id, { scale: 9, x: -20 });
    expect(scene.items[0]!.scale).toBe(3);
    expect(scene.items[0]!.x).toBe(0);
    scene = renameScene(scene, '  Renamed  ');
    expect(scene.name).toBe('Renamed');
    const roundTrip = validateScene(JSON.parse(JSON.stringify(scene)));
    expect(roundTrip).toEqual(scene);
    expect(sceneKinds(scene)).toEqual({ cell: 1, organelle: 0, organism: 0, part: 1 });
    expect(sceneCaption(scene, 'fa')).toContain('Renamed');
    const removed = removeSceneItem(scene, scene.items[0]!.id);
    expect(removed.items).toHaveLength(1);
  });

  it('validator rejects oversize item counts, bad colors and corrupt shapes', () => {
    let scene = newScene('Big');
    for (let i = 0; i < MAX_SCENE_ITEMS; i++) scene = addSceneItem(scene, 'amoeba');
    expect(scene.items).toHaveLength(MAX_SCENE_ITEMS);
    expect(addSceneItem(scene, 'yeast').items).toHaveLength(MAX_SCENE_ITEMS);
    const oversize = { ...scene, items: [...scene.items, scene.items[0]!] };
    expect(() => validateScene(oversize)).toThrow();
    expect(() =>
      validateScene({ ...scene, items: [{ ...scene.items[0]!, color: 'red' }] }),
    ).toThrow();
    expect(() => validateScene({ version: 2 })).toThrow();
  });

  it('saved gallery upserts, renames, deletes and recovers corrupt storage', () => {
    const storage = createSafeStorage();
    const scene = addSceneItem(newScene('One'), 'bacterium');
    let scenes = upsertScene([], scene);
    scenes = upsertScene(scenes, renameScene(scene, 'Updated'));
    expect(scenes).toHaveLength(1);
    expect(scenes[0]!.name).toBe('Updated');
    scenes = renameSavedScene(scenes, scene.id, 'Again');
    expect(scenes[0]!.name).toBe('Again');
    expect(saveScenes(scenes, storage)).toBe(true);
    expect(loadScenes(storage).scenes).toHaveLength(1);
    expect(deleteScene(scenes, scene.id)).toEqual([]);
    storage.set('biovia:scenes', '{not json');
    const bad = loadScenes(storage);
    expect(bad.recovered).toBe(true);
    expect(bad.scenes).toEqual([]);
    expect(storage.get('biovia:scenes:backup')).toBe('{not json');
  });

  it('ships spawn catalogue and curated presets with valid bounded items', () => {
    expect(SPAWN_ITEMS.length).toBeGreaterThanOrEqual(8);
    expect(SCENE_PRESETS.length).toBeGreaterThanOrEqual(3);
    for (const preset of SCENE_PRESETS as ScenePreset[]) {
      const scene = validateScene({
        version: 1,
        id: preset.id,
        name: preset.name.en,
        updatedAt: 0,
        items: preset.items.map((it, i) => ({ ...it, id: `p-${i}` })),
      });
      expect(scene.items.length).toBeGreaterThan(0);
    }
  });
});

describe('presets and adaptive density', () => {
  it('builds valid scenes from preset definitions and defines tier caps', async () => {
    const { sceneFromPreset, freelabLod } = await import('@/sim/freelab');
    const { SCENE_PRESETS } = await import('@/content/freeLab');
    for (const preset of SCENE_PRESETS) {
      const scene = sceneFromPreset(preset, 123);
      expect(scene.items.length).toBe(preset.items.length);
      expect(validateScene(JSON.parse(JSON.stringify(scene)))).toEqual(scene);
    }
    expect(freelabLod('potato').maxItems).toBeLessThan(freelabLod('high').maxItems);
    expect(freelabLod('ultra').maxItems).toBe(MAX_SCENE_ITEMS);
  });
});
