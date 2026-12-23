import { z } from 'zod';

const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });
const label = z.enum(['Verified fact', 'Simplification', 'Illustrative', 'Estimate']);

export const plantStageSchema = z.object({
  id: z.enum(['seed', 'sprout', 'flower', 'seeds']),
  name: localized,
  detail: localized,
});
export const flowerPartSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  name: localized,
  role: localized,
});
export const dispersalSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  name: localized,
  detail: localized,
  example: localized,
});
export const plantFactSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  title: localized,
  body: localized,
  label,
  source: z.string().min(3),
});

export function validatePlantData(raw: {
  stages: unknown;
  flowerParts?: unknown;
  dispersal?: unknown;
  facts: unknown;
}) {
  const stages = z.array(plantStageSchema).parse(raw.stages);
  const flowerParts =
    raw.flowerParts === undefined ? [] : z.array(flowerPartSchema).parse(raw.flowerParts);
  const dispersal =
    raw.dispersal === undefined ? [] : z.array(dispersalSchema).parse(raw.dispersal);
  const facts = z.array(plantFactSchema).parse(raw.facts);
  if (stages.map((s) => s.id).join(',') !== 'seed,sprout,flower,seeds')
    throw new Error('Plant stages must be seed, sprout, flower, seeds');
  if (new Set(facts.map((f) => f.id)).size !== facts.length)
    throw new Error('Duplicate plant fact id');
  if (facts.length < 2) throw new Error('Expected at least two plant facts');
  if (raw.flowerParts !== undefined && flowerParts.length < 4)
    throw new Error('Expected at least four flower parts');
  if (raw.dispersal !== undefined) {
    if (dispersal.length < 3) throw new Error('Expected at least three dispersal methods');
    if (new Set(dispersal.map((d) => d.id)).size !== dispersal.length)
      throw new Error('Duplicate dispersal id');
  }
  return { stages, flowerParts, dispersal, facts };
}
