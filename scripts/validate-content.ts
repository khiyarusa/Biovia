import { readFileSync } from 'node:fs';
import { validateEntities } from '../src/content/schema';

const entities = validateEntities(JSON.parse(readFileSync('content/fixture.json', 'utf8')));
const enKeys = Object.keys(JSON.parse(readFileSync('src/i18n/en.json', 'utf8')));
const faKeys = Object.keys(JSON.parse(readFileSync('src/i18n/fa.json', 'utf8')));
const missingFa = enKeys.filter((k) => !faKeys.includes(k));
const missingEn = faKeys.filter((k) => !enKeys.includes(k));
if (missingFa.length || missingEn.length) {
  throw new Error(
    `i18n key mismatch — missing fa: ${missingFa.join(', ')}; missing en: ${missingEn.join(', ')}`,
  );
}
console.log(
  `Content validation passed: ${entities.length} entities, ${enKeys.length} i18n keys with parity.`,
);
