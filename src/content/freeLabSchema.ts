import { z } from 'zod';

const color = z.string().regex(/^#[0-9a-fA-F]{6}$/);

export const sceneItemSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
  kind: z.enum(['cell', 'organelle', 'organism', 'part']),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  scale: z.number().min(0.3).max(3),
  color,
});

export const sceneDocSchema = z.object({
  version: z.literal(1),
  id: z.string().min(1),
  name: z.string().min(1).max(80),
  items: z.array(sceneItemSchema).max(40),
  updatedAt: z.number().int().nonnegative(),
});

export function validateScene(raw: unknown) {
  const scene = sceneDocSchema.parse(raw);
  const ids = new Set(scene.items.map((i) => i.id));
  if (ids.size !== scene.items.length) throw new Error('Duplicate scene item id');
  return scene;
}

export function validateSceneList(raw: unknown) {
  const list = z.array(sceneDocSchema).parse(raw);
  if (list.length > 100) throw new Error('Too many saved scenes');
  const ids = new Set(list.map((s) => s.id));
  if (ids.size !== list.length) throw new Error('Duplicate scene id');
  return list;
}
