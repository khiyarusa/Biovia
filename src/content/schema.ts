import { z } from 'zod';

export const HONESTY_LABELS = [
  'Verified fact',
  'Simplification',
  'Illustrative',
  'Estimate',
  'Not medical advice',
  'Planned',
] as const;

export const ZOOM_LEVELS = [
  'body',
  'organ',
  'tissue',
  'cell',
  'organelle',
  'dna',
  'protein',
] as const;

const localizedText = z.object({ en: z.string().min(1), fa: z.string().min(1) });

export const entitySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'id must be kebab-case ascii'),
  level: z.enum(ZOOM_LEVELS),
  parent: z.string().nullable(),
  plainName: localizedText,
  scientificName: z.string().min(1),
  function: z.object({
    en: z.string().min(1),
    fa: z.string().min(1),
    label: z.enum(HONESTY_LABELS),
    source: z.string().min(3),
  }),
  size: z
    .object({
      min: z.number().nonnegative(),
      max: z.number().nonnegative(),
      unit: z.string().min(1),
      label: z.enum(HONESTY_LABELS),
    })
    .optional(),
});

export type Entity = z.infer<typeof entitySchema>;

export function validateEntities(raw: unknown): Entity[] {
  const items = z.array(entitySchema).parse(raw);
  const ids = new Set<string>();
  for (const item of items) {
    if (ids.has(item.id)) throw new Error(`Duplicate entity id: ${item.id}`);
    ids.add(item.id);
    if (item.parent !== null && !items.some((x) => x.id === item.parent)) {
      throw new Error(`Entity ${item.id} points to missing parent ${item.parent}`);
    }
    if (item.size && item.size.max < item.size.min)
      throw new Error(`Entity ${item.id} has size max < min`);
  }
  return items;
}
