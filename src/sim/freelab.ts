import {
  MAX_SCENE_ITEMS,
  SPAWN_ITEMS,
  type SceneDoc,
  type SceneItem,
  type ScenePreset,
  type SpawnKind,
} from '@/content/freeLab';
import { validateScene } from '@/content/freeLabSchema';

let counter = 0;
export function nextId(prefix = 's'): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}

export function newScene(name = 'Untitled scene'): SceneDoc {
  return { version: 1, id: nextId('scene'), name, items: [], updatedAt: Date.now() };
}

export function addSceneItem(
  scene: SceneDoc,
  spawnId: string,
  maxItems = MAX_SCENE_ITEMS,
): SceneDoc {
  if (scene.items.length >= maxItems) return scene;
  const spawn = SPAWN_ITEMS.find((s) => s.id === spawnId);
  if (!spawn) return scene;
  const n = scene.items.length;
  const item: SceneItem = {
    id: nextId('item'),
    type: spawn.id,
    kind: spawn.kind,
    x: 20 + ((n * 17) % 60),
    y: 25 + ((n * 23) % 50),
    scale: spawn.defaultScale,
    color: spawn.color,
  };
  return validateScene({ ...scene, items: [...scene.items, item], updatedAt: Date.now() });
}

export function updateSceneItem(
  scene: SceneDoc,
  itemId: string,
  patch: Partial<Pick<SceneItem, 'x' | 'y' | 'scale' | 'color'>>,
): SceneDoc {
  const items = scene.items.map((item) => {
    if (item.id !== itemId) return item;
    const merged = { ...item, ...patch };
    return {
      ...merged,
      x: clampTo(merged.x, 0, 100),
      y: clampTo(merged.y, 0, 100),
      scale: Number(clampTo(merged.scale, 0.3, 3).toFixed(2)),
    };
  });
  return validateScene({ ...scene, items, updatedAt: Date.now() });
}

export function removeSceneItem(scene: SceneDoc, itemId: string): SceneDoc {
  return validateScene({
    ...scene,
    items: scene.items.filter((i) => i.id !== itemId),
    updatedAt: Date.now(),
  });
}

export function renameScene(scene: SceneDoc, name: string): SceneDoc {
  const clean = name.trim().slice(0, 80) || 'Untitled scene';
  return validateScene({ ...scene, name: clean, updatedAt: Date.now() });
}

export function sceneKinds(scene: SceneDoc): Record<SpawnKind, number> {
  const counts: Record<SpawnKind, number> = { cell: 0, organelle: 0, organism: 0, part: 0 };
  for (const item of scene.items) counts[item.kind]++;
  return counts;
}

export function sceneCaption(scene: SceneDoc, locale: 'en' | 'fa'): string {
  const counts = Object.values(sceneKinds(scene)).reduce((a, b) => a + b, 0);
  return locale === 'fa'
    ? `صحنهٔ «${scene.name}» از آزمایشگاه آزاد بیوویا — ${counts} قطعه (تصویرسازی آموزشی).`
    : `"${scene.name}" scene from Biovia Free Lab — ${counts} items (illustrative).`;
}

function clampTo(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

export interface FreeLabLod {
  maxItems: number;
  showItemList: boolean;
}

/** Adaptive density for the SVG Free Lab: lower tiers cap scene items. */
export function freelabLod(tier: 'ultra' | 'high' | 'medium' | 'low' | 'potato'): FreeLabLod {
  if (tier === 'potato') return { maxItems: 8, showItemList: true };
  if (tier === 'low') return { maxItems: 16, showItemList: true };
  if (tier === 'medium') return { maxItems: 24, showItemList: true };
  return { maxItems: MAX_SCENE_ITEMS, showItemList: true };
}

export function sceneFromPreset(preset: ScenePreset, now = Date.now()): SceneDoc {
  const scene: SceneDoc = {
    version: 1,
    id: nextId('scene'),
    name: preset.name.en,
    items: preset.items.map((item) => ({ ...item, id: nextId('item') })),
    updatedAt: now,
  };
  return validateScene(scene);
}
