import { z } from 'zod';

const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });
const label = z.enum(['Verified fact', 'Simplification', 'Illustrative', 'Estimate']);

export const treeNodeSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: localized,
  parent: z.string().min(1).nullable(),
  ageRange: z.object({
    min: z.number().nonnegative(),
    max: z.number().positive(),
  }),
  traits: localized,
  label,
  source: z.string().min(3),
});

export const fossilSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: localized,
  ageMa: z.number().positive(),
  ageRange: z.object({ min: z.number().nonnegative(), max: z.number().positive() }),
  location: localized,
  significance: localized,
  transitional: z.boolean(),
  datingMethod: localized,
  label,
  source: z.string().min(3),
});

export const evolutionMythSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  myth: localized,
  fact: localized,
  label,
  source: z.string().min(3),
});

export function validateEvolutionData(raw: { tree: unknown; fossils: unknown; myths: unknown }) {
  const tree = z.array(treeNodeSchema).parse(raw.tree);
  const fossils = z.array(fossilSchema).parse(raw.fossils);
  const myths = z.array(evolutionMythSchema).parse(raw.myths);

  const ids = new Set<string>();
  for (const node of tree) {
    if (ids.has(node.id)) throw new Error(`Duplicate tree node id: ${node.id}`);
    ids.add(node.id);
  }
  const parentOf = new Map(tree.map((n) => [n.id, n.parent]));
  for (const node of tree) {
    if (node.parent !== null && !ids.has(node.parent))
      throw new Error(`Tree node ${node.id} has missing parent ${node.parent}`);
    if (node.ageRange.max < node.ageRange.min)
      throw new Error(`Tree node ${node.id} has reversed age range`);
  }
  for (const node of tree) {
    const seen = new Set<string>([node.id]);
    let cur = node.parent;
    while (cur !== null) {
      if (seen.has(cur)) throw new Error(`Tree cycle detected at ${cur}`);
      seen.add(cur);
      cur = parentOf.get(cur) ?? null;
    }
  }
  if (!tree.some((n) => n.parent === null))
    throw new Error('Tree must contain at least one root node');

  const fossilIds = new Set<string>();
  for (const fossil of fossils) {
    if (fossilIds.has(fossil.id)) throw new Error(`Duplicate fossil id: ${fossil.id}`);
    fossilIds.add(fossil.id);
    if (fossil.ageRange.max < fossil.ageRange.min)
      throw new Error(`Fossil ${fossil.id} has reversed age range`);
    if (fossil.ageMa < fossil.ageRange.min || fossil.ageMa > fossil.ageRange.max)
      throw new Error(`Fossil ${fossil.id} ageMa outside its range`);
  }
  if (fossils.length < 3) throw new Error('Expected at least three curated fossils');
  if (!fossils.some((f) => f.transitional))
    throw new Error('Expected at least one transitional fossil');

  const mythIds = new Set<string>();
  for (const myth of myths) {
    if (mythIds.has(myth.id)) throw new Error(`Duplicate myth id: ${myth.id}`);
    mythIds.add(myth.id);
  }
  if (myths.length < 2) throw new Error('Expected at least two misconception cards');
  return { tree, fossils, myths };
}
