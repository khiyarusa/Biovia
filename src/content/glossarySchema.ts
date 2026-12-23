import { z } from 'zod';

const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });
export const glossaryTermSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  term: localized,
  definition: localized,
  example: localized,
  source: z.string().min(3),
  label: z.enum(['Verified fact', 'Simplification']),
});

export function validateGlossary(raw: unknown) {
  const terms = z.array(glossaryTermSchema).parse(raw);
  const ids = new Set<string>();
  for (const term of terms) {
    if (ids.has(term.id)) throw new Error(`Duplicate glossary id: ${term.id}`);
    ids.add(term.id);
  }
  if (terms.length < 20) throw new Error('Expected at least 20 glossary terms');
  return terms;
}
