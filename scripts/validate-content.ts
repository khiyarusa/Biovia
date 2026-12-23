import { readFileSync } from 'node:fs';
import { z } from 'zod';

const fixtureSchema = z.object({
  id: z.string().min(1),
  level: z.enum(['body', 'organ', 'tissue', 'cell', 'organelle', 'dna']),
  label: z.string().min(1),
});

export function validateFixture(raw: unknown) {
  return fixtureSchema.parse(raw);
}

const fixture = JSON.parse(readFileSync('content/fixture.json', 'utf8'));
validateFixture(fixture);
console.log('Content validation passed: content/fixture.json');
