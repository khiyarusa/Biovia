import { z } from 'zod';
import { ATLAS_ITEMS } from '@/content/atlas';

const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });
const stepSchema = z.object({
  entityId: z.string().min(1),
  title: localized,
  body: localized,
  label: z.enum(['Verified fact', 'Simplification', 'Illustrative']),
  source: z.string().min(3),
});
const tourSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: localized,
  summary: localized,
  steps: z.array(stepSchema).min(2),
});

export function validateTours(raw: unknown) {
  const tours = z.array(tourSchema).parse(raw);
  const ids = new Set(tours.map((t) => t.id));
  if (ids.size !== tours.length) throw new Error('Duplicate tour id');
  const atlasIds = new Set(ATLAS_ITEMS.map((i) => i.id));
  for (const tour of tours) {
    for (const step of tour.steps) {
      if (!atlasIds.has(step.entityId))
        throw new Error(`Tour ${tour.id} references missing part ${step.entityId}`);
    }
  }
  return tours;
}
