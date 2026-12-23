import { ATLAS_ITEMS } from './atlas';
import { CELL_TYPES, MISCONCEPTIONS, ORGANELLES } from './cells';
import { SPECIES } from './ecology';
import { FOSSILS, MYTHS, TREE_NODES } from './evolution';
import {
  BACTERIA_SHAPES,
  BACTERIA_STRUCTURES,
  GROWTH_EXAMPLES,
  VIRUS_CELL_COMPARE,
  VIRUS_CYCLE,
  FUNGUS_LIFECYCLE,
  FUNGUS_ROLES,
} from './micro';
import { FLOWER_PARTS, PLANT_FACTS, PLANT_STAGES, SEED_DISPERSAL } from './plants';

export type Localized = { en: string; fa: string };
export type QuizDifficulty = 'easy' | 'medium' | 'hard';
export type QuizTopic =
  | 'body'
  | 'cell'
  | 'genetics'
  | 'dna'
  | 'physiology'
  | 'ecology'
  | 'evolution'
  | 'micro'
  | 'plants';

export interface QuizQuestion {
  id: string;
  topic: QuizTopic;
  difficulty: QuizDifficulty;
  misconception?: string;
  prompt: Localized;
  options: Localized[];
  correctIndex: number;
  explanation: Localized;
  explorer: string; // hash section like #/explore/body
}

const L = (en: string, fa: string): Localized => ({ en, fa });

function rotate<T>(arr: T[], by: number): T[] {
  const n = arr.length;
  if (n === 0) return arr;
  const k = ((by % n) + n) % n;
  return [...arr.slice(k), ...arr.slice(0, k)];
}

function makeQuestion(
  id: string,
  topic: QuizTopic,
  difficulty: QuizDifficulty,
  prompt: Localized,
  options: Localized[],
  correctIndex: number,
  explanation: Localized,
  explorer: string,
  misconception?: string,
): QuizQuestion {
  const shift = id.length % options.length;
  const rotated = rotate(options, shift);
  return {
    id,
    topic,
    difficulty,
    misconception,
    prompt,
    options: rotated,
    correctIndex: (correctIndex - shift + options.length) % options.length,
    explanation,
    explorer,
  };
}

function distractors<T>(items: T[], index: number, count = 2): T[] {
  const out: T[] = [];
  let step = 1;
  while (out.length < count && step < items.length) {
    const item = items[(index + step) % items.length];
    if (item && !out.includes(item) && item !== items[index]) out.push(item);
    step++;
  }
  return out;
}

const SYSTEM_NAMES: Record<string, Localized> = {
  skeletal: L('Skeletal', 'استخوانی'),
  muscular: L('Muscular', 'عضلانی'),
  cardiovascular: L('Cardiovascular', 'قلبی-عروقی'),
  respiratory: L('Respiratory', 'تنفسی'),
  digestive: L('Digestive', 'گوارشی'),
  nervous: L('Nervous', 'عصبی'),
  urinary: L('Urinary', 'ادرارى'),
};

const ROLE_NAMES: Record<string, Localized> = {
  producer: L('Producer', 'تولیدکننده'),
  herbivore: L('Herbivore', 'گیاه‌خوار'),
  predator: L('Predator', 'شکارچی'),
  decomposer: L('Decomposer', 'تجزیه‌کننده'),
};

const habitatNames: Record<string, Localized> = {
  temperate: L('Temperate forest', 'جنگل معتدل'),
  desert: L('Desert', 'بیابان'),
  pond: L('Pond', 'برکه'),
};

const cellName = (id: string): Localized => CELL_TYPES.find((c) => c.id === id)?.name ?? L(id, id);

const bank: QuizQuestion[] = [];

// --- Body atlas: scientific name, function, layer/system questions ---
ATLAS_ITEMS.forEach((item, i) => {
  const d = distractors(ATLAS_ITEMS, i);
  // 1) scientific name -> plain name
  {
    const opts = [item.plainName, ...d.map((x) => x.plainName)];
    bank.push(
      makeQuestion(
        `atlas-sci-${item.id}`,
        'body',
        'easy',
        L(
          `Which body part has the scientific name "${item.scientificName}"?`,
          `کدام بخش بدن نام علمی «${item.scientificName}» را دارد؟`,
        ),
        opts,
        0,
        L(
          `${item.plainName.en} (${item.scientificName}): ${item.function.en}`,
          `${item.plainName.fa} (${item.scientificName}): ${item.function.fa}`,
        ),
        '#/explore/body',
      ),
    );
  }
  // 2) function
  {
    const opts = [item.function, ...d.map((x) => x.function)];
    bank.push(
      makeQuestion(
        `atlas-fn-${item.id}`,
        'body',
        'medium',
        L(`What is a main job of the ${item.plainName.en}?`, `کار اصلی ${item.plainName.fa} چیست؟`),
        opts,
        0,
        L(
          `Source: ${item.function.source}. Label: ${item.function.label}.`,
          `منبع: ${item.function.source}. برچسب: ${item.function.label}.`,
        ),
        '#/explore/body',
      ),
    );
  }
  // 3) layer
  {
    const layers = ['skeleton', 'muscular', 'organs', 'skin'] as const;
    const layerNames: Record<string, Localized> = {
      skeleton: L('Skeleton', 'استخوان‌بندی'),
      muscular: L('Muscles', 'ماهیچه‌ها'),
      organs: L('Organs', 'اندام‌ها'),
      skin: L('Skin', 'پوست'),
    };
    const others = layers.filter((l) => l !== item.layer).slice(0, 2);
    bank.push(
      makeQuestion(
        `atlas-layer-${item.id}`,
        'body',
        'easy',
        L(
          `Which atlas layer contains the ${item.plainName.en}?`,
          `کدام لایهٔ اطلس شامل ${item.plainName.fa} است؟`,
        ),
        [layerNames[item.layer]!, ...others.map((l) => layerNames[l]!)],
        0,
        L(
          `It lives in the ${layerNames[item.layer]!.en.toLowerCase()} layer.`,
          `در لایهٔ ${layerNames[item.layer]!.fa} قرار دارد.`,
        ),
        '#/explore/body',
      ),
    );
  }
  // 4) system for items that belong to at least one system
  if (item.systems.length > 0) {
    const sys = item.systems[0]!;
    const otherSystems = Object.keys(SYSTEM_NAMES)
      .filter((s) => s !== sys)
      .slice(0, 2);
    bank.push(
      makeQuestion(
        `atlas-sys-${item.id}`,
        'body',
        'medium',
        L(
          `Which body system includes the ${item.plainName.en}?`,
          `کدام دستگاه بدن شامل ${item.plainName.fa} است؟`,
        ),
        [SYSTEM_NAMES[sys]!, ...otherSystems.map((s) => SYSTEM_NAMES[s]!)],
        0,
        L(
          `The ${item.plainName.en} belongs to the ${SYSTEM_NAMES[sys]!.en.toLowerCase()} system.`,
          `${item.plainName.fa} به دستگاه ${SYSTEM_NAMES[sys]!.fa} تعلق دارد.`,
        ),
        '#/explore/body',
      ),
    );
  }
});

// --- Cells: organelle function and presence questions ---
ORGANELLES.forEach((org, i) => {
  const d = distractors(ORGANELLES, i);
  bank.push(
    makeQuestion(
      `cell-fn-${org.id}`,
      'cell',
      'easy',
      L(`What does the ${org.plainName.en} do?`, `${org.plainName.fa} چه کاری انجام می‌دهد؟`),
      [org.function, ...d.map((x) => x.function)],
      0,
      L(
        `${org.plainName.en} (${org.scientificName}). Source: ${org.function.source}.`,
        `${org.plainName.fa} (${org.scientificName})؛ منبع: ${org.function.source}.`,
      ),
      '#/explore/cell',
    ),
  );
  bank.push(
    makeQuestion(
      `cell-fact-${org.id}`,
      'cell',
      'medium',
      L(
        `Which organelle is matched with this fact: "${org.funFact.en}"?`,
        `کدام اندامک با این نکته جور است: «${org.funFact.fa}»؟`,
      ),
      [org.plainName, ...d.map((x) => x.plainName)],
      0,
      L(`${org.plainName.en}: ${org.funFact.en}`, `${org.plainName.fa}: ${org.funFact.fa}`),
      '#/explore/cell',
    ),
  );
  // presence question if unique to one cell type
  const present = (['animal', 'plant', 'bacteria'] as const).filter((c) => org.presentIn[c]);
  const absent = (['animal', 'plant', 'bacteria'] as const).filter((c) => !org.presentIn[c]);
  if (present.length === 1 && absent.length >= 2) {
    bank.push(
      makeQuestion(
        `cell-place-${org.id}`,
        'cell',
        'medium',
        L(
          `In which cell type is the ${org.plainName.en} present in this explorer?`,
          `در این کاوشگر ${org.plainName.fa} در کدام نوع سلول وجود دارد؟`,
        ),
        [cellName(present[0]!), ...absent.map((c) => cellName(c))],
        0,
        L(
          `${org.plainName.en} is marked present only in ${cellName(present[0]!).en}.`,
          `${org.plainName.fa} فقط در ${cellName(present[0]!).fa} نشان داده شده است.`,
        ),
        '#/explore/cell',
      ),
    );
  }
});
MISCONCEPTIONS.forEach((m, i) => {
  const other = MISCONCEPTIONS[(i + 1) % MISCONCEPTIONS.length]!;
  bank.push(
    makeQuestion(
      `cell-myth-${m.id}`,
      'cell',
      'medium',
      L('Which statement is correct?', 'کدام جمله درست است؟'),
      [m.fact, m.myth, other.myth],
      0,
      L(`Label: ${m.label}. Source: ${m.source}.`, `برچسب: ${m.label}. منبع: ${m.source}.`),
      '#/explore/cell',
      m.id,
    ),
  );
});

// --- Ecology: roles, habitats, notes ---
SPECIES.forEach((s, i) => {
  const d = distractors(SPECIES, i);
  const otherRoles = Object.keys(ROLE_NAMES)
    .filter((r) => r !== s.role)
    .slice(0, 2);
  bank.push(
    makeQuestion(
      `eco-role-${s.id}`,
      'ecology',
      'easy',
      L(
        `What role does the ${s.name.en} play in this food web?`,
        `${s.name.fa} در این شبکهٔ غذایی چه نقشی دارد؟`,
      ),
      [ROLE_NAMES[s.role]!, ...otherRoles.map((r) => ROLE_NAMES[r]!)],
      0,
      L(`${s.name.en}: ${s.note.en} (${s.source})`, `${s.name.fa}: ${s.note.fa} (${s.source})`),
      '#/explore/ecology',
    ),
  );
  bank.push(
    makeQuestion(
      `eco-note-${s.id}`,
      'ecology',
      'medium',
      L(
        `Which organism matches this description: "${s.note.en}"?`,
        `کدام جاندار با این توضیح جور است: «${s.note.fa}»؟`,
      ),
      [s.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(
        `${s.name.en} — label: ${s.label}; source: ${s.source}.`,
        `${s.name.fa} — برچسب: ${s.label}؛ منبع: ${s.source}.`,
      ),
      '#/explore/ecology',
    ),
  );
  const habitat = s.habitats[0]!;
  const otherHabitats = Object.keys(habitatNames)
    .filter((h) => h !== habitat)
    .slice(0, 2);
  bank.push(
    makeQuestion(
      `eco-hab-${s.id}`,
      'ecology',
      'easy',
      L(
        `Where does the ${s.name.en} live in this explorer?`,
        `${s.name.fa} در این کاوشگر کجا زندگی می‌کند؟`,
      ),
      [habitatNames[habitat]!, ...otherHabitats.map((h) => habitatNames[h]!)],
      0,
      L(
        `${s.name.en} is listed for ${s.habitats.map((h) => habitatNames[h]!.en).join(', ')}.`,
        `${s.name.fa} برای ${s.habitats.map((h) => habitatNames[h]!.fa).join('، ')} فهرست شده است.`,
      ),
      '#/explore/ecology',
    ),
  );
});

// --- Evolution: tree parents/traits, fossils, myths ---
TREE_NODES.forEach((node, i) => {
  if (node.parent) {
    const parent = TREE_NODES.find((n) => n.id === node.parent);
    const d = distractors(
      TREE_NODES.filter((n) => n.parent !== node.id),
      i,
    );
    if (parent) {
      bank.push(
        makeQuestion(
          `evo-parent-${node.id}`,
          'evolution',
          'medium',
          L(
            `On this tree, which group is the parent of ${node.name.en}?`,
            `در این درخت، کدام گروه والد ${node.name.fa} است؟`,
          ),
          [parent.name, ...d.slice(0, 2).map((x) => x.name)],
          0,
          L(
            `${node.name.en} branches from ${parent.name.en}.`,
            `${node.name.fa} از ${parent.name.fa} منشعب می‌شود.`,
          ),
          '#/explore/evolution',
        ),
      );
    }
  }
  {
    const d = distractors(TREE_NODES, i);
    bank.push(
      makeQuestion(
        `evo-trait-${node.id}`,
        'evolution',
        'medium',
        L(
          `Which group is described by: "${node.traits.en}"?`,
          `کدام گروه با این ویژگی توصیف می‌شود: «${node.traits.fa}»؟`,
        ),
        [node.name, ...d.slice(0, 2).map((x) => x.name)],
        0,
        L(
          `${node.name.en}: ${node.traits.en} (${node.source})`,
          `${node.name.fa}: ${node.traits.fa} (${node.source})`,
        ),
        '#/explore/evolution',
      ),
    );
  }
});
FOSSILS.forEach((f, i) => {
  const d = distractors(FOSSILS, i);
  bank.push(
    makeQuestion(
      `evo-fossil-age-${f.id}`,
      'evolution',
      'medium',
      L(
        `About how old is the ${f.name.en} fossil in this timeline?`,
        `سنگوارهٔ ${f.name.fa} در این خط زمانی حدوداً چند ساله است؟`,
      ),
      [
        L(`${f.ageMa} Ma`, `${f.ageMa} میلیون سال`),
        ...d.slice(0, 2).map((x) => L(`${x.ageMa} Ma`, `${x.ageMa} میلیون سال`)),
      ],
      0,
      L(
        `${f.name.en}: ${f.significance.en} (${f.source})`,
        `${f.name.fa}: ${f.significance.fa} (${f.source})`,
      ),
      '#/explore/evolution',
    ),
  );
  bank.push(
    makeQuestion(
      `evo-fossil-place-${f.id}`,
      'evolution',
      'easy',
      L(`Where was the ${f.name.en} found?`, `${f.name.fa} کجا یافت شد؟`),
      [f.location, ...d.slice(0, 2).map((x) => x.location)],
      0,
      L(`Dating: ${f.datingMethod.en}`, `تاریخ‌گذاری: ${f.datingMethod.fa}`),
      '#/explore/evolution',
    ),
  );
});
MYTHS.forEach((m, i) => {
  const other = MYTHS[(i + 1) % MYTHS.length]!;
  bank.push(
    makeQuestion(
      `evo-myth-${m.id}`,
      'evolution',
      'hard',
      L(
        `Which correction matches this common mix-up? "${m.myth.en}"`,
        `کدام اصلاح با این اشتباه رایج جور است؟ «${m.myth.fa}»`,
      ),
      [m.fact, other.fact, m.myth],
      0,
      L(`Label: ${m.label}. Source: ${m.source}.`, `برچسب: ${m.label}. منبع: ${m.source}.`),
      '#/explore/evolution',
      m.id,
    ),
  );
});

// --- Micro: shapes, structures, growth, virus cycle, comparisons, fungi ---
BACTERIA_SHAPES.forEach((s, i) => {
  const d = distractors(BACTERIA_SHAPES, i);
  bank.push(
    makeQuestion(
      `micro-shape-${s.id}`,
      'micro',
      'easy',
      L(
        `What kind of bacteria are called "${s.scientificName}"?`,
        `باکتری‌های «${s.scientificName}» چه شکلی‌اند؟`,
      ),
      [s.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(`${s.scientificName}: ${s.note.en}`, `${s.scientificName}: ${s.note.fa}`),
      '#/explore/micro',
    ),
  );
  bank.push(
    makeQuestion(
      `micro-shape-note-${s.id}`,
      'micro',
      'medium',
      L(
        `Which bacterial shape matches: "${s.note.en}"?`,
        `کدام شکل باکتری با این توضیح جور است: «${s.note.fa}»؟`,
      ),
      [s.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(
        `${s.name.en} (${s.scientificName}), source: ${s.source}.`,
        `${s.name.fa} (${s.scientificName})، منبع: ${s.source}.`,
      ),
      '#/explore/micro',
    ),
  );
});
BACTERIA_STRUCTURES.forEach((s, i) => {
  const d = distractors(BACTERIA_STRUCTURES, i);
  bank.push(
    makeQuestion(
      `micro-struct-${s.id}`,
      'micro',
      'easy',
      L(
        `What is the role of the bacterial ${s.name.en.toLowerCase()}?`,
        `نقش ${s.name.fa} باکتری چیست؟`,
      ),
      [s.role, ...d.slice(0, 2).map((x) => x.role)],
      0,
      L(`${s.name.en}: ${s.role.en} (${s.source})`, `${s.name.fa}: ${s.role.fa} (${s.source})`),
      '#/explore/micro',
    ),
  );
  bank.push(
    makeQuestion(
      `micro-struct-name-${s.id}`,
      'micro',
      'medium',
      L(
        `Which structure does this: "${s.role.en}"?`,
        `کدام ساختار این کار را می‌کند: «${s.role.fa}»؟`,
      ),
      [s.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(`${s.name.en}, source: ${s.source}.`, `${s.name.fa}، منبع: ${s.source}.`),
      '#/explore/micro',
    ),
  );
});
GROWTH_EXAMPLES.forEach((g, i) => {
  const d = distractors(GROWTH_EXAMPLES, i);
  bank.push(
    makeQuestion(
      `micro-growth-${g.id}`,
      'micro',
      'medium',
      L(
        `What is the approximate doubling time for ${g.name.en}?`,
        `زمان دو برابر شدن ${g.name.fa} حدوداً چقدر است؟`,
      ),
      [
        L(
          `${g.doublingMin.min}–${g.doublingMin.max} ${g.doublingMin.unit}`,
          `${g.doublingMin.min} تا ${g.doublingMin.max} ${g.doublingMin.unit}`,
        ),
        ...d
          .slice(0, 2)
          .map((x) =>
            L(
              `${x.doublingMin.min}–${x.doublingMin.max} ${x.doublingMin.unit}`,
              `${x.doublingMin.min} تا ${x.doublingMin.max} ${x.doublingMin.unit}`,
            ),
          ),
      ],
      0,
      L(
        `Estimate under stated conditions; source: ${g.source}.`,
        `تخمین در شرایط گفته‌شده؛ منبع: ${g.source}.`,
      ),
      '#/explore/micro',
    ),
  );
  bank.push(
    makeQuestion(
      `micro-growth-note-${g.id}`,
      'micro',
      'medium',
      L(
        `Which organism matches: "${g.note.en}"?`,
        `کدام جاندار با این توضیح جور است: «${g.note.fa}»؟`,
      ),
      [g.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(
        `${g.name.en} — label: ${g.label}; source: ${g.source}.`,
        `${g.name.fa} — برچسب: ${g.label}؛ منبع: ${g.source}.`,
      ),
      '#/explore/micro',
    ),
  );
});
VIRUS_CYCLE.forEach((step, i) => {
  const nextStep = VIRUS_CYCLE[(i + 1) % VIRUS_CYCLE.length]!;
  const d = distractors(VIRUS_CYCLE, i);
  bank.push(
    makeQuestion(
      `micro-cycle-${step.id}`,
      'micro',
      'easy',
      L(
        `Which virus cycle stage is described by: "${step.detail.en}"?`,
        `کدام مرحلهٔ چرخهٔ ویروس با این توضیح جور است: «${step.detail.fa}»؟`,
      ),
      [step.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(`${step.name.en}: ${step.detail.en}`, `${step.name.fa}: ${step.detail.fa}`),
      '#/explore/micro',
    ),
  );
  bank.push(
    makeQuestion(
      `micro-cycle-order-${step.id}`,
      'micro',
      'medium',
      L(
        `In the virus cycle, which stage comes right after ${step.name.en}?`,
        `در چرخهٔ ویروس، بلافاصله پس از ${step.name.fa} کدام مرحله می‌آید؟`,
      ),
      [
        nextStep.name,
        ...VIRUS_CYCLE.filter((s) => s.id !== step.id && s.id !== nextStep.id)
          .slice(0, 2)
          .map((x) => x.name),
      ],
      0,
      L(
        `Order: attachment → entry → replication → assembly → release.`,
        `ترتیب: چسبیدن ← ورود ← همتاسازی ← مونتاژ ← آزادسازی.`,
      ),
      '#/explore/micro',
    ),
  );
});
VIRUS_CELL_COMPARE.forEach((row, i) => {
  const d = distractors(VIRUS_CELL_COMPARE, i);
  bank.push(
    makeQuestion(
      `micro-compare-virus-${row.id}`,
      'micro',
      'medium',
      L(
        `For "${row.trait.en}", which describes a virus?`,
        `دربارهٔ «${row.trait.fa}»، کدام توصیف ویروس است؟`,
      ),
      [row.virus, ...d.slice(0, 2).map((x) => x.cell)],
      0,
      L(
        `A virus: ${row.virus.en}. A cell: ${row.cell.en}.`,
        `ویروس: ${row.virus.fa}. سلول: ${row.cell.fa}.`,
      ),
      '#/explore/micro',
    ),
  );
  bank.push(
    makeQuestion(
      `micro-compare-cell-${row.id}`,
      'micro',
      'medium',
      L(
        `For "${row.trait.en}", which describes a cell?`,
        `دربارهٔ «${row.trait.fa}»، کدام توصیف سلول است؟`,
      ),
      [row.cell, ...d.slice(0, 2).map((x) => x.virus)],
      0,
      L(
        `A virus: ${row.virus.en}. A cell: ${row.cell.en}.`,
        `ویروس: ${row.virus.fa}. سلول: ${row.cell.fa}.`,
      ),
      '#/explore/micro',
    ),
  );
});
FUNGUS_LIFECYCLE.forEach((step, i) => {
  const next = FUNGUS_LIFECYCLE[(i + 1) % FUNGUS_LIFECYCLE.length]!;
  const d = distractors(FUNGUS_LIFECYCLE, i);
  bank.push(
    makeQuestion(
      `micro-fungus-${step.id}`,
      'micro',
      'easy',
      L(
        `Which mushroom life-cycle stage is described by: "${step.detail.en}"?`,
        `کدام مرحلهٔ چرخهٔ قارچ با این توضیح جور است: «${step.detail.fa}»؟`,
      ),
      [step.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(`${step.name.en}: ${step.detail.en}`, `${step.name.fa}: ${step.detail.fa}`),
      '#/explore/micro',
    ),
  );
  bank.push(
    makeQuestion(
      `micro-fungus-next-${step.id}`,
      'micro',
      'medium',
      L(
        `In the mushroom life cycle, what comes after ${step.name.en}?`,
        `در چرخهٔ زندگی قارچ، پس از ${step.name.fa} چه می‌آید؟`,
      ),
      [
        next.name,
        ...FUNGUS_LIFECYCLE.filter((s) => s.id !== step.id && s.id !== next.id)
          .slice(0, 2)
          .map((x) => x.name),
      ],
      0,
      L(
        `Cycle: spore → hypha → mycelium → fruiting body → new spores.`,
        `چرخه: هاگ ← ریسه ← میسلیوم ← اندام بارده ← هاگ‌های تازه.`,
      ),
      '#/explore/micro',
    ),
  );
});
FUNGUS_ROLES.forEach((r, i) => {
  const d = distractors(FUNGUS_ROLES, i);
  bank.push(
    makeQuestion(
      `micro-fungus-role-${r.id}`,
      'micro',
      'medium',
      L(
        `Which fungal role is described by: "${r.detail.en}"?`,
        `کدام نقش قارچ با این توضیح جور است: «${r.detail.fa}»؟`,
      ),
      [r.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(`${r.name.en}: ${r.detail.en} (${r.source})`, `${r.name.fa}: ${r.detail.fa} (${r.source})`),
      '#/explore/micro',
    ),
  );
});

// --- Plants: stages, flower parts, dispersal, facts ---
PLANT_STAGES.forEach((s, i) => {
  const next = PLANT_STAGES[(i + 1) % PLANT_STAGES.length]!;
  const d = distractors(PLANT_STAGES, i);
  bank.push(
    makeQuestion(
      `plant-stage-${s.id}`,
      'plants',
      'easy',
      L(
        `Which plant stage is described by: "${s.detail.en}"?`,
        `کدام مرحلهٔ گیاه با این توضیح جور است: «${s.detail.fa}»؟`,
      ),
      [s.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(`${s.name.en}: ${s.detail.en}`, `${s.name.fa}: ${s.detail.fa}`),
      '#/explore/plants',
    ),
  );
  bank.push(
    makeQuestion(
      `plant-stage-next-${s.id}`,
      'plants',
      'easy',
      L(`What comes after the ${s.name.en} stage?`, `پس از مرحلهٔ ${s.name.fa} چه می‌آید؟`),
      [
        next.name,
        ...PLANT_STAGES.filter((st) => st.id !== s.id && st.id !== next.id)
          .slice(0, 2)
          .map((x) => x.name),
      ],
      0,
      L(`Order: seed → sprout → flower → new seeds.`, `ترتیب: دانه ← جوانه ← گل ← دانه‌های تازه.`),
      '#/explore/plants',
    ),
  );
});
FLOWER_PARTS.forEach((p, i) => {
  const d = distractors(FLOWER_PARTS, i);
  bank.push(
    makeQuestion(
      `plant-flower-${p.id}`,
      'plants',
      'medium',
      L(`What is the role of the ${p.name.en} in a flower?`, `نقش ${p.name.fa} در گل چیست؟`),
      [p.role, ...d.slice(0, 2).map((x) => x.role)],
      0,
      L(`${p.name.en}: ${p.role.en}`, `${p.name.fa}: ${p.role.fa}`),
      '#/explore/plants',
    ),
  );
  bank.push(
    makeQuestion(
      `plant-flower-part-${p.id}`,
      'plants',
      'easy',
      L(
        `Which flower part matches: "${p.role.en}"?`,
        `کدام بخش گل با این توضیح جور است: «${p.role.fa}»؟`,
      ),
      [p.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(`Flower part: ${p.name.en}.`, `بخش گل: ${p.name.fa}.`),
      '#/explore/plants',
    ),
  );
});
SEED_DISPERSAL.forEach((m, i) => {
  const d = distractors(SEED_DISPERSAL, i);
  bank.push(
    makeQuestion(
      `plant-dispersal-${m.id}`,
      'plants',
      'medium',
      L(
        `Which seed dispersal method uses: "${m.detail.en}"?`,
        `کدام روش پراکندگی دانه از این استفاده می‌کند: «${m.detail.fa}»؟`,
      ),
      [m.name, ...d.slice(0, 2).map((x) => x.name)],
      0,
      L(`${m.name.en}: example ${m.example.en}.`, `${m.name.fa}: نمونه ${m.example.fa}.`),
      '#/explore/plants',
    ),
  );
  bank.push(
    makeQuestion(
      `plant-dispersal-example-${m.id}`,
      'plants',
      'easy',
      L(
        `Which example matches the ${m.name.en} dispersal method?`,
        `کدام نمونه با روش پراکندگی ${m.name.fa} جور است؟`,
      ),
      [m.example, ...d.slice(0, 2).map((x) => x.example)],
      0,
      L(`${m.name.en}: ${m.detail.en}`, `${m.name.fa}: ${m.detail.fa}`),
      '#/explore/plants',
    ),
  );
});
PLANT_FACTS.forEach((f, i) => {
  const d = distractors(PLANT_FACTS, i);
  bank.push(
    makeQuestion(
      `plant-fact-${f.id}`,
      'plants',
      'medium',
      L(
        `Which plant fact matches: "${f.body.en}"?`,
        `کدام نکتهٔ گیاهی با این توضیح جور است: «${f.body.fa}»؟`,
      ),
      [f.title, ...d.slice(0, 2).map((x) => x.title)],
      0,
      L(`Label: ${f.label}. Source: ${f.source}.`, `برچسب: ${f.label}. منبع: ${f.source}.`),
      '#/explore/plants',
    ),
  );
});

// Role-cycle extra: fungi roles already covered; add plant fact reverse questions for variety.
PLANT_FACTS.forEach((f, i) => {
  const d = distractors(PLANT_FACTS, i);
  bank.push(
    makeQuestion(
      `plant-fact-title-${f.id}`,
      'plants',
      'easy',
      L(`Which statement belongs to "${f.title.en}"?`, `کدام جمله به «${f.title.fa}» مربوط است؟`),
      [f.body, ...d.slice(0, 2).map((x) => x.body)],
      0,
      L(`Source: ${f.source}.`, `منبع: ${f.source}.`),
      '#/explore/plants',
    ),
  );
});

// Hand-authored core questions for genetics, DNA and physiology topics.
const CORE: [
  string,
  QuizTopic,
  QuizDifficulty,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  number,
  string,
  string,
][] = [
  [
    'gen-1',
    'genetics',
    'easy',
    'What is a gene?',
    'ژن چیست؟',
    'A DNA segment carrying instructions for a trait',
    'بخشی از DNA که دستور یک صفت را دارد',
    'A type of cell',
    'نوعی سلول',
    'A blood protein only',
    'فقط یک پروتئین خونی',
    0,
    'Genes are DNA segments; alleles are versions of a gene.',
    'ژن‌ها بخش‌هایی از DNA هستند؛ الل‌ها نسخه‌های مختلف یک ژن‌اند.',
  ],
  [
    'gen-2',
    'genetics',
    'easy',
    'How many alleles does a typical body cell carry for one gene?',
    'یک سلول معمول بدن برای یک ژن چند الل دارد؟',
    'Two',
    'دو',
    'One',
    'یک',
    'Four',
    'چهار',
    0,
    'Body cells are diploid: one allele from each parent.',
    'سلول‌های بدن دیپلوئیدند: یک الل از هر والد.',
  ],
  [
    'gen-3',
    'genetics',
    'easy',
    'Which genotype shows a recessive trait?',
    'کدام ژنوتیپ صفت مغلوب را نشان می‌دهد؟',
    'aa',
    'aa',
    'AA',
    'AA',
    'Aa',
    'Aa',
    0,
    'A recessive trait appears only when both alleles are recessive.',
    'صفت مغلوب فقط وقتی دیده می‌شود که هر دو الل مغلوب باشند.',
  ],
  [
    'gen-4',
    'genetics',
    'medium',
    'In Aa × Aa, what share of offspring is expected to show the recessive trait?',
    'در Aa × Aa، چه کسری از فرزندان انتظار می‌رود صفت مغلوب را نشان دهند؟',
    '1/4',
    '۱/۴',
    '1/2',
    '۱/۲',
    '3/4',
    '۳/۴',
    0,
    'Punnett square gives 1 aa out of 4.',
    'مربع پانت ۱ aa از ۴ را می‌دهد.',
  ],
  [
    'gen-5',
    'genetics',
    'medium',
    'What does homozygous mean?',
    'هموزیگوت به چه معناست؟',
    'Both alleles are the same',
    'هر دو الل یکسان‌اند',
    'Alleles are different',
    'الل‌ها متفاوت‌اند',
    'No alleles are present',
    'هیچ اللی وجود ندارد',
    0,
    'Homozygous = AA or aa; heterozygous = Aa.',
    'هموزیگوت = AA یا aa؛ ناخالص = Aa.',
  ],
  [
    'gen-6',
    'genetics',
    'medium',
    'Sex-linked traits are carried on which chromosomes?',
    'صفات وابسته به جنس روی کدام کروموزوم‌ها هستند؟',
    'Sex chromosomes',
    'کروموزوم‌های جنسی',
    'Mitochondria',
    'میتوکندری',
    'Ribosomes',
    'ریبوزوم‌ها',
    0,
    'X and Y are sex chromosomes; many such traits sit on X.',
    'X و Y کروموزوم‌های جنسی‌اند؛ بسیاری از این صفات روی X هستند.',
  ],
  [
    'gen-7',
    'genetics',
    'medium',
    'A carrier of a recessive condition usually has which genotype?',
    'ناقل یک بیماری مغلوب معمولاً چه ژنوتیپی دارد؟',
    'Aa',
    'Aa',
    'aa',
    'aa',
    'AA',
    'AA',
    0,
    'A carrier has one recessive allele but no trait in a simple recessive model.',
    'ناقل یک الل مغلوب دارد اما در مدل سادهٔ مغلوب صفت را نشان نمی‌دهد.',
  ],
  [
    'gen-8',
    'genetics',
    'hard',
    'Two parents with blood type A and O can have a child with which type in the ABO model?',
    'دو والد با گروه خونی A و O در مدل ABO چه فرزندی می‌توانند داشته باشند؟',
    'A or O',
    'A یا O',
    'Only AB',
    'فقط AB',
    'Only B',
    'فقط B',
    0,
    'O is recessive; an AO parent crossed with OO gives A or O.',
    'O مغلوب است؛ والد AO با OO فرزند A یا O می‌دهد.',
  ],
  [
    'gen-9',
    'genetics',
    'hard',
    'What is a mutation?',
    'جهش چیست؟',
    'A change in the DNA sequence',
    'تغییر در ترتیب DNA',
    'A new organ',
    'اندام تازه',
    'A type of protein digest',
    'نوعی گوارش پروتئین',
    0,
    'Mutations are changes in DNA that may alter traits.',
    'جهش‌ها تغییر در DNA هستند که ممکن است صفت را عوض کنند.',
  ],
  [
    'dna-1',
    'dna',
    'easy',
    'Which base pairs with adenine (A) in DNA?',
    'در DNA کدام باز با آدنین (A) جفت می‌شود؟',
    'Thymine (T)',
    'تیمین (T)',
    'Guanine (G)',
    'گوانین (G)',
    'Uracil (U)',
    'یوراسیل (U)',
    0,
    'In DNA A pairs with T and C pairs with G; RNA uses U instead of T.',
    'در DNA، A با T و C با G جفت می‌شود؛ RNA به جای T از U استفاده می‌کند.',
  ],
  [
    'dna-2',
    'dna',
    'easy',
    'Which base pairs with cytosine (C) in DNA?',
    'در DNA کدام باز با سیتوزین (C) جفت می‌شود؟',
    'Guanine (G)',
    'گوانین (G)',
    'Adenine (A)',
    'آدنین (A)',
    'Thymine (T)',
    'تیمین (T)',
    0,
    'C pairs with G through three hydrogen bonds.',
    'C با G با سه پیوند هیدروژنی جفت می‌شود.',
  ],
  [
    'dna-3',
    'dna',
    'easy',
    'What process copies DNA into messenger RNA?',
    'کدام فرایند DNA را به RNA پیام‌رسان رونویسی می‌کند؟',
    'Transcription',
    'رونویسی',
    'Translation',
    'ترجمه',
    'Replication',
    'همتاسازی',
    0,
    'Transcription happens in the nucleus; translation builds protein at ribosomes.',
    'رونویسی در هسته رخ می‌دهد؛ ترجمه پروتئین را روی ریبوزوم می‌سازد.',
  ],
  [
    'dna-4',
    'dna',
    'easy',
    'What does a ribosome do during translation?',
    'ریبوزوم در ترجمه چه می‌کند؟',
    'Builds a chain of amino acids from mRNA codons',
    'از کدون‌های mRNA زنجیرهٔ آمینواسید می‌سازد',
    'Copies DNA into DNA',
    'DNA را به DNA کپی می‌کند',
    'Stores sugar in fat',
    'قند را در چربی ذخیره می‌کند',
    0,
    'Ribosomes read mRNA three bases at a time.',
    'ریبوزوم‌ها mRNA را سه‌تایی می‌خوانند.',
  ],
  [
    'dna-5',
    'dna',
    'medium',
    'How many bases make one codon?',
    'یک کدون چند باز دارد؟',
    'Three',
    'سه',
    'Two',
    'دو',
    'Four',
    'چهار',
    0,
    'A codon is a triplet of bases that specifies an amino acid or stop.',
    'کدون سه‌تایی از بازهاست که آمینواسید یا پایان را مشخص می‌کند.',
  ],
  [
    'dna-6',
    'dna',
    'medium',
    'In RNA, which base replaces thymine?',
    'در RNA کدام باز جای تیمین را می‌گیرد؟',
    'Uracil (U)',
    'یوراسیل (U)',
    'Adenine (A)',
    'آدنین (A)',
    'Cytosine (C)',
    'سیتوزین (C)',
    0,
    'RNA uses U instead of T.',
    'RNA به جای T از U استفاده می‌کند.',
  ],
  [
    'dna-7',
    'dna',
    'medium',
    'What is a silent mutation?',
    'جهش خاموش چیست؟',
    'A base change that does not change the amino acid',
    'تغییر باز که آمینواسید را عوض نمی‌کند',
    'Deleting a chromosome',
    'حذف کروموزوم',
    'A mutation that makes a new organ',
    'جهشی که اندام تازه می‌سازد',
    0,
    'Because the genetic code is redundant, some changes leave the protein unchanged.',
    'چون رمز ژنتیکی افزونگی دارد، برخی تغییرها پروتئین را عوض نمی‌کنند.',
  ],
  [
    'dna-8',
    'dna',
    'medium',
    'What is the shape of the DNA double helix held together by?',
    'مارپیچ دوگانهٔ DNA با چه چیزی کنار هم می‌ماند؟',
    'Base pairing between strands',
    'جفت‌شدن بازها میان رشته‌ها',
    'Gravity',
    'گرانش',
    'Cell wall plates',
    'صفحه‌های دیوارهٔ سلولی',
    0,
    'Complementary base pairing holds the two strands together.',
    'جفت‌شدن مکمل بازها دو رشته را کنار هم نگه می‌دارد.',
  ],
  [
    'dna-9',
    'dna',
    'hard',
    'A frameshift mutation usually happens after what change?',
    'جهش جابه‌جایی قالب معمولاً پس از چه تغییری رخ می‌دهد؟',
    'Inserting or deleting bases not in multiples of three',
    'افزودن یا حذف بازها نه در مضرب سه',
    'Changing one base to another',
    'عوض‌کردن یک باز به باز دیگر',
    'Copying a chromosome',
    'کپی‌کردن کروموزوم',
    0,
    'Adding or losing one or two bases shifts every later codon.',
    'افزودن یا حذف یک یا دو باز همهٔ کدون‌های بعدی را جابه‌جا می‌کند.',
  ],
  [
    'phy-1',
    'physiology',
    'easy',
    'How many chambers does the human heart have?',
    'قلب انسان چند حفره دارد؟',
    'Four',
    'چهار',
    'Two',
    'دو',
    'Three',
    'سه',
    0,
    'Two atria and two ventricles.',
    'دو دهلیز و دو بطن.',
  ],
  [
    'phy-2',
    'physiology',
    'easy',
    'Which blood cells carry oxygen?',
    'کدام سلول‌های خونی اکسیژن را حمل می‌کنند؟',
    'Red blood cells',
    'گویچه‌های سرخ',
    'White blood cells',
    'گویچه‌های سفید',
    'Platelets',
    'پلاکت‌ها',
    0,
    'Red blood cells carry oxygen using haemoglobin.',
    'گویچه‌های سرخ اکسیژن را با هموگلوبین حمل می‌کنند.',
  ],
  [
    'phy-3',
    'physiology',
    'easy',
    'What is the main job of the lungs?',
    'کار اصلی شش‌ها چیست؟',
    'Gas exchange: taking in oxygen and removing carbon dioxide',
    'تبادل گاز: گرفتن اکسیژن و دفع کربن دی‌اکسید',
    'Making bile',
    'ساخت صفرا',
    'Filtering urine',
    'پالایش ادرار',
    0,
    'Alveoli are the tiny air sacs where gas exchange happens.',
    'آلوئول‌ها کیسه‌های هوایی ریزند که تبادل گاز در آن‌ها رخ می‌دهد.',
  ],
  [
    'phy-4',
    'physiology',
    'medium',
    'Which part of a neuron receives signals from other neurons?',
    'کدام بخش نورون پیام‌ها را از نورون‌های دیگر می‌گیرد؟',
    'Dendrites',
    'دندریت‌ها',
    'Axon terminals only',
    'فقط پایانه‌های آکسون',
    'Myelin only',
    'فقط میلین',
    0,
    'Dendrites receive inputs; the axon sends signals onward.',
    'دندریت‌ها ورودی می‌گیرند؛ آکسون پیام را جلو می‌فرستد.',
  ],
  [
    'phy-5',
    'physiology',
    'medium',
    'What is a reflex arc?',
    'کمان بازتابی چیست؟',
    'A fast automatic nerve pathway that bypasses conscious thought',
    'مسیر عصبی سریع و خودکار که از فکر آگاهانه رد می‌شود',
    'A type of bone joint',
    'نوعی مفصل استخوانی',
    'A hormone from the thyroid',
    'هورمونی از تیروئید',
    0,
    'Reflex arcs protect the body quickly, e.g. pulling a hand from heat.',
    'کمان‌های بازتابی سریع از بدن محافظت می‌کنند، مثلاً کشیدن دست از گرما.',
  ],
  [
    'phy-6',
    'physiology',
    'medium',
    'Which organ filters waste from blood to make urine?',
    'کدام اندام مواد زائد خون را برای ساخت ادرار پالایش می‌کند؟',
    'Kidneys',
    'کلیه‌ها',
    'Lungs',
    'شش‌ها',
    'Stomach',
    'معده',
    0,
    'Kidneys filter blood in tiny nephrons.',
    'کلیه‌ها خون را در نفرون‌های ریز پالایش می‌کنند.',
  ],
  [
    'phy-7',
    'physiology',
    'medium',
    'Where does most digestion and nutrient absorption happen?',
    'بیشتر گوارش و جذب مواد مغذی کجا رخ می‌دهد؟',
    'Small intestine',
    'رودهٔ باریک',
    'Oesophagus',
    'مری',
    'Trachea',
    'نای',
    0,
    'Villi in the small intestine increase surface area for absorption.',
    'پرزهای رودهٔ باریک سطح جذب را بیشتر می‌کنند.',
  ],
  [
    'phy-8',
    'physiology',
    'medium',
    'What does insulin do to blood glucose?',
    'انسولین با گلوکز خون چه می‌کند؟',
    'Lowers it by helping cells take up glucose',
    'با کمک به ورود گلوکز به سلول‌ها آن را پایین می‌آورد',
    'Raises it sharply',
    'آن را به‌شدت بالا می‌برد',
    'Has no effect',
    'هیچ اثری ندارد',
    0,
    'Insulin is part of a negative feedback loop.',
    'انسولین بخشی از یک حلقهٔ بازخورد منفی است.',
  ],
  [
    'phy-9',
    'physiology',
    'medium',
    'Which system sends hormones around the body?',
    'کدام دستگاه هورمون‌ها را در بدن می‌فرستد؟',
    'Endocrine system',
    'دستگاه درون‌ریز',
    'Skeletal system',
    'دستگاه استخوانی',
    'Integumentary system',
    'دستگاه پوششی',
    0,
    'Glands release hormones into the blood.',
    'غدد هورمون‌ها را به خون رها می‌کنند.',
  ],
  [
    'phy-10',
    'physiology',
    'hard',
    'What does a vaccine train?',
    'واکسن چه چیزی را آموزش می‌دهد؟',
    'The immune system to recognise a pathogen',
    'دستگاه ایمنی برای شناختن یک بیماری‌زا',
    'The heart to beat faster forever',
    'قلب برای تپش سریع‌تر همیشگی',
    'The kidneys to stop filtering',
    'کلیه‌ها برای توقف پالایش',
    0,
    'Vaccines present a safe antigen so memory cells can respond faster later.',
    'واکسن آنتی‌ژن بی‌خطری را نشان می‌دهد تا سلول‌های حافظه بعداً سریع‌تر پاسخ دهند.',
  ],
  [
    'phy-11',
    'physiology',
    'hard',
    'What is negative feedback?',
    'بازخورد منفی چیست؟',
    'A response that opposes a change and returns toward a set point',
    'پاسخی که با تغییر مخالفت می‌کند و به نقطهٔ تعادل برمی‌گردد',
    'A response that always increases a change',
    'پاسخی که همیشه تغییر را بیشتر می‌کند',
    'A type of nerve cell',
    'نوعی سلول عصبی',
    0,
    'Body temperature and blood glucose use negative feedback.',
    'دمای بدن و گلوکز خون از بازخورد منفی استفاده می‌کنند.',
  ],
  [
    'phy-12',
    'physiology',
    'hard',
    'Why are alveoli shaped like tiny sacs?',
    'چرا آلوئول‌ها کیسه‌های ریز هستند؟',
    'To give a very large surface area for gas exchange',
    'تا سطح بسیار بزرگی برای تبادل گاز بدهند',
    'To store food',
    'تا غذا ذخیره کنند',
    'To pump blood',
    'تا خون پمپ کنند',
    0,
    'Many small sacs create a large surface in a small volume.',
    'کیسه‌های کوچک زیاد در حجم کم سطح بزرگی می‌سازند.',
  ],
];
for (const [id, topic, difficulty, pe, pf, oe, of, w1e, w1f, w2e, w2f, correct, ee, ef] of CORE) {
  // 14 fields: id, topic, difficulty, prompt en/fa, option en/fa, wrong1 en/fa, wrong2 en/fa, correctIndex, explanation en/fa
  bank.push(
    makeQuestion(
      id,
      topic,
      difficulty,
      L(pe, pf),
      [L(oe, of), L(w1e, w1f), L(w2e, w2f)],
      correct,
      L(ee, ef),
      topic === 'plants'
        ? '#/explore/plants'
        : topic === 'dna'
          ? '#/explore/dna'
          : topic === 'genetics'
            ? '#/explore/genetics'
            : '#/explore/physiology',
    ),
  );
}

bank.push(
  makeQuestion(
    'gen-10',
    'genetics',
    'medium',
    L('What is an allele?', 'الل چیست؟'),
    [
      L('A version of a gene', 'نسخه‌ای از یک ژن'),
      L('A whole organ', 'یک اندام کامل'),
      L('A type of sugar', 'نوعی قند'),
    ],
    0,
    L('Alleles are different versions of the same gene.', 'الل‌ها نسخه‌های مختلف یک ژن‌اند.'),
    '#/explore/genetics',
  ),
);
bank.push(
  makeQuestion(
    'dna-10',
    'dna',
    'medium',
    L('Where does transcription happen in a eukaryote?', 'رونویسی در یوکاریوت کجا رخ می‌دهد؟'),
    [
      L('In the nucleus', 'در هسته'),
      L('In the cell wall', 'در دیوارهٔ سلولی'),
      L('Outside the cell', 'بیرون سلول'),
    ],
    0,
    L(
      'Transcription copies DNA to mRNA inside the nucleus.',
      'رونویسی DNA را در هسته به mRNA کپی می‌کند.',
    ),
    '#/explore/dna',
  ),
);

export const QUESTION_BANK: QuizQuestion[] = bank;

export const QUIZ_TOPICS: QuizTopic[] = [
  'body',
  'cell',
  'genetics',
  'dna',
  'physiology',
  'ecology',
  'evolution',
  'micro',
  'plants',
];
