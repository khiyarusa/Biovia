import { readFileSync } from 'node:fs';
import { validateEntities } from '../src/content/schema';
import { validateAtlas } from '../src/content/atlasSchema';
import { validateTissues, TISSUES } from '../src/content/tissues';
import { validateMolecularFacts, MOLECULAR_FACTS } from '../src/content/molecular';
import { ATLAS_ITEMS } from '../src/content/atlas';
import { validateTours } from '../src/content/toursSchema';
import { GUIDED_TOURS } from '../src/content/tours';
import { validateCellData } from '../src/content/cellsSchema';
import { CELL_TYPES, ORGANELLES, MISCONCEPTIONS } from '../src/content/cells';
import { validateEvolutionData } from '../src/content/evolutionSchema';
import { TREE_NODES, FOSSILS, MYTHS } from '../src/content/evolution';
import { validateMicroData } from '../src/content/microSchema';
import {
  BACTERIA_SHAPES,
  BACTERIA_STRUCTURES,
  GROWTH_EXAMPLES,
  VIRUS_CYCLE,
  VIRUS_CELL_COMPARE,
  FUNGUS_LIFECYCLE,
} from '../src/content/micro';
import { validatePlantData } from '../src/content/plantsSchema';
import { PLANT_STAGES, PLANT_FACTS, FLOWER_PARTS, SEED_DISPERSAL } from '../src/content/plants';
import { validateMissionsData } from '../src/content/missionsSchema';
import { MISSIONS, MISSION_PATHS } from '../src/content/missions';
import { validateQuizBank } from '../src/content/quizSchema';
import { validateGlossary } from '../src/content/glossarySchema';
import { GLOSSARY } from '../src/content/glossary';
import { SPECIES } from '../src/content/ecology';
import { SCENE_PRESETS, SPAWN_ITEMS } from '../src/content/freeLab';
import { validateScene } from '../src/content/freeLabSchema';
import { QUESTION_BANK } from '../src/content/quizBank';

const entities = validateEntities(JSON.parse(readFileSync('content/fixture.json', 'utf8')));
const atlas = validateAtlas(ATLAS_ITEMS);
const tissues = validateTissues(TISSUES);
const molecular = validateMolecularFacts(MOLECULAR_FACTS);
const tours = validateTours(GUIDED_TOURS);
const cells = validateCellData({
  cellTypes: CELL_TYPES,
  organelles: ORGANELLES,
  misconceptions: MISCONCEPTIONS,
});
const evolution = validateEvolutionData({ tree: TREE_NODES, fossils: FOSSILS, myths: MYTHS });
const quiz = validateQuizBank(QUESTION_BANK, 300);
const glossary = validateGlossary(GLOSSARY);
const dupCheck = (ids: string[], what: string) => {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) throw new Error(`Duplicate ${what} id: ${id}`);
    seen.add(id);
  }
};
dupCheck(
  ATLAS_ITEMS.map((i) => i.id),
  'atlas',
);
dupCheck(
  ORGANELLES.map((i) => i.id),
  'organelle',
);
dupCheck(
  SPECIES.map((i) => i.id),
  'species',
);
dupCheck(
  TREE_NODES.map((i) => i.id),
  'tree',
);
dupCheck(
  FOSSILS.map((i) => i.id),
  'fossil',
);
const spawnIds = new Set(SPAWN_ITEMS.map((s) => s.id));
for (const preset of SCENE_PRESETS) {
  validateScene({
    version: 1,
    id: preset.id,
    name: preset.name.en,
    updatedAt: 0,
    items: preset.items.map((it, i) => ({ ...it, id: `preset-${i}` })),
  });
  for (const item of preset.items)
    if (!spawnIds.has(item.type))
      throw new Error(`Preset ${preset.id} uses unknown item ${item.type}`);
}
const missions = validateMissionsData(
  { missions: MISSIONS, paths: MISSION_PATHS },
  { minMissions: 30 },
);
const plants = validatePlantData({
  stages: PLANT_STAGES,
  facts: PLANT_FACTS,
  flowerParts: FLOWER_PARTS,
  dispersal: SEED_DISPERSAL,
});
const micro = validateMicroData({
  shapes: BACTERIA_SHAPES,
  structures: BACTERIA_STRUCTURES,
  growth: GROWTH_EXAMPLES,
  cycle: VIRUS_CYCLE,
  compare: VIRUS_CELL_COMPARE,
  lifecycle: FUNGUS_LIFECYCLE,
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
  `Content validation passed: ${entities.length} fixture entities, ${atlas.length} atlas parts, ${tissues.length} tissues, ${molecular.length} molecular facts, ${tours.length} guided tours, ${cells.organelles.length} organelles, ${cells.cellTypes.length} cell types, ${evolution.tree.length} tree nodes, ${evolution.fossils.length} fossils, ${evolution.myths.length} misconception cards, ${micro.shapes.length} bacteria shapes, ${micro.structures.length} bacteria structures, ${micro.cycle.length} virus cycle steps, ${micro.lifecycle.length} fungus lifecycle steps, ${plants.stages.length} plant stages, ${plants.facts.length} plant facts, ${plants.flowerParts.length} flower parts, ${plants.dispersal.length} dispersal methods, ${missions.missions.length} missions across ${missions.paths.length} paths, ${quiz.questions.length} quiz questions, ${SCENE_PRESETS.length} scene presets, ${glossary.length} glossary terms, ${enKeys.length} i18n keys with parity.`,
);
