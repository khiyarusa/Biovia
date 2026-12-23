import { z } from 'zod';

const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });
const label = z.enum(['Verified fact', 'Simplification', 'Illustrative', 'Estimate']);

export const bacteriaShapeSchema = z.object({
  id: z.enum(['cocci', 'bacilli', 'spirilla', 'vibrio']),
  name: localized,
  scientificName: z.string().min(1),
  note: localized,
  label,
  source: z.string().min(3),
});

export const bacteriaStructureSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  name: localized,
  role: localized,
  source: z.string().min(3),
});

export const growthExampleSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: localized,
  doublingMin: z.object({
    min: z.number().positive(),
    max: z.number().positive(),
    unit: z.string().min(1),
  }),
  note: localized,
  label,
  source: z.string().min(3),
});

export const virusCycleStepSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  name: localized,
  detail: localized,
});

export const compareRowSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  trait: localized,
  virus: localized,
  cell: localized,
});

export const fungusLifeCycleSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  name: localized,
  detail: localized,
});

export function validateMicroData(raw: {
  shapes: unknown;
  structures: unknown;
  growth: unknown;
  cycle: unknown;
  compare: unknown;
  lifecycle?: unknown;
}) {
  const shapes = z.array(bacteriaShapeSchema).parse(raw.shapes);
  const structures = z.array(bacteriaStructureSchema).parse(raw.structures);
  const growth = z.array(growthExampleSchema).parse(raw.growth);
  const cycle = z.array(virusCycleStepSchema).parse(raw.cycle);
  const compare = z.array(compareRowSchema).parse(raw.compare);
  const lifecycle =
    raw.lifecycle === undefined ? [] : z.array(fungusLifeCycleSchema).parse(raw.lifecycle);

  const unique = (ids: string[], what: string) => {
    if (new Set(ids).size !== ids.length) throw new Error(`Duplicate ${what} id`);
  };
  unique(
    shapes.map((s) => s.id),
    'bacteria shape',
  );
  if (shapes.length !== 4) throw new Error('Expected four bacteria shapes');
  unique(
    structures.map((s) => s.id),
    'bacteria structure',
  );
  if (structures.length < 6) throw new Error('Expected at least six bacteria structures');
  unique(
    growth.map((g) => g.id),
    'growth example',
  );
  for (const g of growth)
    if (g.doublingMin.max < g.doublingMin.min)
      throw new Error(`Growth example ${g.id} has reversed doubling range`);
  unique(
    cycle.map((c) => c.id),
    'virus cycle step',
  );
  const expectedOrder = ['attach', 'enter', 'replicate', 'assemble', 'release'];
  if (cycle.map((c) => c.id).join(',') !== expectedOrder.join(','))
    throw new Error('Virus cycle steps must be attach, enter, replicate, assemble, release');
  unique(
    compare.map((r) => r.id),
    'compare row',
  );
  if (compare.length < 3) throw new Error('Expected at least three compare rows');
  if (raw.lifecycle !== undefined) {
    unique(
      lifecycle.map((l) => l.id),
      'fungus lifecycle step',
    );
    const order = ['spore', 'hypha', 'mycelium', 'fruiting', 'spores'];
    if (lifecycle.map((l) => l.id).join(',') !== order.join(','))
      throw new Error('Fungus life cycle must be spore, hypha, mycelium, fruiting, spores');
  }
  return { shapes, structures, growth, cycle, compare, lifecycle };
}
