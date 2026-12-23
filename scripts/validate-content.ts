import { readFileSync } from 'node:fs';
import { validateEntities } from '../src/content/schema';
import { validateAtlas } from '../src/content/atlasSchema';
import { ATLAS_ITEMS } from '../src/content/atlas';
import { validateTours } from '../src/content/toursSchema';
import { GUIDED_TOURS } from '../src/content/tours';
import { validateCellData } from '../src/content/cellsSchema';
import { CELL_TYPES, ORGANELLES, MISCONCEPTIONS } from '../src/content/cells';

const entities = validateEntities(JSON.parse(readFileSync('content/fixture.json', 'utf8')));
const atlas = validateAtlas(ATLAS_ITEMS);
const tours = validateTours(GUIDED_TOURS);
const cells = validateCellData({
  cellTypes: CELL_TYPES,
  organelles: ORGANELLES,
  misconceptions: MISCONCEPTIONS,
});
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
  `Content validation passed: ${entities.length} fixture entities, ${atlas.length} atlas parts, ${tours.length} guided tours, ${cells.organelles.length} organelles, ${cells.cellTypes.length} cell types, ${enKeys.length} i18n keys with parity.`,
);
