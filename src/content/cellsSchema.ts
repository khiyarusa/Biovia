import { z } from 'zod';

const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });
const label = z.enum(['Verified fact', 'Simplification', 'Illustrative', 'Estimate']);
const cellTypeIds = ['animal', 'plant', 'bacteria', 'neuron', 'muscle', 'red-blood'] as const;

export const organelleSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  plainName: localized,
  scientificName: z.string().min(1),
  function: localized.extend({
    label: z.enum(['Verified fact', 'Simplification', 'Illustrative', 'Estimate']),
    source: z.string().min(3),
  }),
  funFact: localized,
  expert: localized.extend({ label, source: z.string().min(3) }).optional(),
  color: z.string().min(3),
  presentIn: z.object({
    animal: z.boolean(),
    plant: z.boolean(),
    bacteria: z.boolean(),
    neuron: z.boolean(),
    muscle: z.boolean(),
    'red-blood': z.boolean(),
  }),
  note: localized.optional(),
});

export const cellTypeSchema = z.object({
  id: z.enum(cellTypeIds),
  name: localized,
  sizeRange: z.object({
    min: z.number().positive(),
    max: z.number().positive(),
    unit: z.string().min(1),
    label,
    source: z.string().min(3),
  }),
  summary: localized,
  shape: z.enum(['round', 'boxy', 'rod', 'star', 'fiber', 'disc']),
});

export const misconceptionSchema = z.object({
  id: z.string().min(1),
  myth: localized,
  fact: localized,
  label,
  source: z.string().min(3),
  organelleId: z.string().optional(),
});

export function validateCellData(raw: {
  cellTypes: unknown;
  organelles: unknown;
  misconceptions: unknown;
}) {
  const cellTypes = z.array(cellTypeSchema).parse(raw.cellTypes);
  const organelles = z.array(organelleSchema).parse(raw.organelles);
  const misconceptions = z.array(misconceptionSchema).parse(raw.misconceptions);
  if (cellTypes.length !== 6) throw new Error('Expected six cell types');
  for (const ct of cellTypes)
    if (ct.sizeRange.max < ct.sizeRange.min)
      throw new Error(`Cell type ${ct.id} has bad size range`);
  const ids = new Set(organelles.map((o) => o.id));
  if (ids.size !== organelles.length) throw new Error('Duplicate organelle id');
  const required = [
    'nucleus',
    'mitochondria',
    'ribosome',
    'er',
    'golgi',
    'lysosome',
    'vacuole',
    'chloroplast',
    'cell-wall',
    'membrane',
    'cytoskeleton',
    'flagellum',
  ];
  for (const id of required) if (!ids.has(id)) throw new Error(`Missing organelle: ${id}`);
  for (const m of misconceptions)
    if (m.organelleId && !ids.has(m.organelleId))
      throw new Error(`Misconception ${m.id} points to missing organelle`);
  return { cellTypes, organelles, misconceptions };
}
