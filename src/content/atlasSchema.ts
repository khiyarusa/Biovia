import { z } from 'zod';

const labelSchema = z.enum([
  'Verified fact',
  'Simplification',
  'Illustrative',
  'Estimate',
  'Not medical advice',
  'Planned',
]);
const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });
const sceneSchema = z.object({
  geometry: z.enum(['sphere', 'capsule', 'box', 'cylinder']),
  position: z.tuple([z.number(), z.number(), z.number()]),
  scale: z.tuple([z.number(), z.number(), z.number()]),
  color: z.number().int(),
  rotationZ: z.number().optional(),
});

export const atlasItemSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  layer: z.enum(['skeleton', 'muscular', 'organs', 'skin']),
  systems: z.array(
    z.enum([
      'skeletal',
      'muscular',
      'cardiovascular',
      'respiratory',
      'digestive',
      'nervous',
      'urinary',
    ]),
  ),
  plainName: localized,
  scientificName: z.string().min(1),
  function: localized.extend({ label: labelSchema, source: z.string().min(3) }),
  funFact: localized,
  expert: localized.extend({ label: labelSchema, source: z.string().min(3) }).optional(),
  related: z.array(z.string()),
  difficulty: z.enum(['beginner', 'school', 'advanced']),
  size: z
    .object({
      min: z.number().nonnegative(),
      max: z.number().nonnegative(),
      unit: z.string().min(1),
      label: labelSchema,
    })
    .optional(),
  scene: sceneSchema.optional(),
});

export function validateAtlas(raw: unknown) {
  const items = z.array(atlasItemSchema).parse(raw);
  const ids = new Set(items.map((i) => i.id));
  if (ids.size !== items.length) throw new Error('Duplicate atlas id');
  const required = ['skin', 'heart', 'lungs', 'liver', 'brain', 'kidneys', 'stomach', 'intestines'];
  for (const id of required)
    if (!ids.has(id)) throw new Error(`Atlas missing required part: ${id}`);
  for (const item of items) {
    for (const rel of item.related)
      if (!ids.has(rel)) throw new Error(`Atlas ${item.id} relates to missing part ${rel}`);
    if (item.size && item.size.max < item.size.min)
      throw new Error(`Atlas ${item.id} has bad size range`);
  }
  return items;
}
