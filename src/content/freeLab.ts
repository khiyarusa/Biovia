export type Localized = { en: string; fa: string };
export type SpawnKind = 'cell' | 'organelle' | 'organism' | 'part';

export interface SpawnItem {
  id: string;
  kind: SpawnKind;
  name: Localized;
  glyph: string;
  color: string;
  defaultScale: number;
  note: Localized;
}

export interface SceneItem {
  id: string;
  type: string;
  kind: SpawnKind;
  x: number; // 0..100
  y: number; // 0..100
  scale: number; // 0.3..3
  color: string;
}

export interface SceneDoc {
  version: 1;
  id: string;
  name: string;
  items: SceneItem[];
  updatedAt: number;
}

export interface ScenePreset {
  id: string;
  name: Localized;
  description: Localized;
  items: Omit<SceneItem, 'id'>[];
}

export const MAX_SCENE_ITEMS = 40;

export const SPAWN_ITEMS: SpawnItem[] = [
  {
    id: 'animal-cell',
    kind: 'cell',
    name: { en: 'Animal cell', fa: 'سلول جانوری' },
    glyph: '🦠',
    color: '#60a5fa',
    defaultScale: 1,
    note: { en: 'Round cell with a nucleus.', fa: 'سلول گرد با هسته.' },
  },
  {
    id: 'plant-cell',
    kind: 'cell',
    name: { en: 'Plant cell', fa: 'سلول گیاهی' },
    glyph: '🟩',
    color: '#4ade80',
    defaultScale: 1,
    note: {
      en: 'Boxy cell with a wall and chloroplasts.',
      fa: 'سلول جعبه‌ای با دیواره و کلروپلاست.',
    },
  },
  {
    id: 'bacterium',
    kind: 'cell',
    name: { en: 'Bacterium', fa: 'باکتری' },
    glyph: '🔬',
    color: '#f97316',
    defaultScale: 0.9,
    note: { en: 'Small cell with no nucleus.', fa: 'سلول کوچک بدون هسته.' },
  },
  {
    id: 'nucleus',
    kind: 'organelle',
    name: { en: 'Nucleus', fa: 'هسته' },
    glyph: '⚪',
    color: '#a78bfa',
    defaultScale: 0.8,
    note: { en: 'Holds the DNA.', fa: 'DNA را نگه می‌دارد.' },
  },
  {
    id: 'mitochondria',
    kind: 'organelle',
    name: { en: 'Mitochondrion', fa: 'میتوکندری' },
    glyph: '🟠',
    color: '#fb7185',
    defaultScale: 0.8,
    note: { en: 'Releases energy from food.', fa: 'از غذا انرژی آزاد می‌کند.' },
  },
  {
    id: 'chloroplast',
    kind: 'organelle',
    name: { en: 'Chloroplast', fa: 'کلروپلاست' },
    glyph: '🌿',
    color: '#22c55e',
    defaultScale: 0.8,
    note: { en: 'Captures light in plant cells.', fa: 'در سلول گیاهی نور می‌گیرد.' },
  },
  {
    id: 'yeast',
    kind: 'organism',
    name: { en: 'Yeast', fa: 'مخمر' },
    glyph: '🟡',
    color: '#facc15',
    defaultScale: 0.9,
    note: {
      en: 'Single-celled fungus that ferments sugar.',
      fa: 'قارچ تک‌سلولی که قند را تخمیر می‌کند.',
    },
  },
  {
    id: 'amoeba',
    kind: 'organism',
    name: { en: 'Amoeba', fa: 'آمیب' },
    glyph: '🫧',
    color: '#38bdf8',
    defaultScale: 1,
    note: { en: 'Blob-shaped single cell that crawls.', fa: 'تک‌سلولی بی‌شکل که می‌خزد.' },
  },
  {
    id: 'paramecium',
    kind: 'organism',
    name: { en: 'Paramecium', fa: 'پارامسی' },
    glyph: '🥚',
    color: '#c084fc',
    defaultScale: 1,
    note: { en: 'Slipper-shaped cell with tiny hairs.', fa: 'سلول دم‌پاپیونی با مژه‌های ریز.' },
  },
  {
    id: 'heart',
    kind: 'part',
    name: { en: 'Heart', fa: 'قلب' },
    glyph: '❤️',
    color: '#ef4444',
    defaultScale: 1,
    note: { en: 'Four-chambered pump.', fa: 'تلمبهٔ چهارحفره‌ای.' },
  },
  {
    id: 'neuron',
    kind: 'part',
    name: { en: 'Neuron', fa: 'نورون' },
    glyph: '⚡',
    color: '#eab308',
    defaultScale: 1,
    note: { en: 'Cell that carries nerve signals.', fa: 'سلولی که پیام عصبی می‌برد.' },
  },
  {
    id: 'leaf',
    kind: 'part',
    name: { en: 'Leaf', fa: 'برگ' },
    glyph: '🍃',
    color: '#16a34a',
    defaultScale: 1,
    note: { en: 'Photosynthesis factory with stomata.', fa: 'کارخانهٔ فتوسنتز با روزنه.' },
  },
];

export function spawnById(id: string): SpawnItem | undefined {
  return SPAWN_ITEMS.find((s) => s.id === id);
}

export const SCENE_PRESETS: ScenePreset[] = [
  {
    id: 'cell-zoo',
    name: { en: 'Cell zoo', fa: 'باغ سلول‌ها' },
    description: {
      en: 'Animal, plant and bacterial cells side by side.',
      fa: 'سلول جانوری، گیاهی و باکتری کنار هم.',
    },
    items: [
      { type: 'animal-cell', kind: 'cell', x: 26, y: 38, scale: 1.2, color: '#60a5fa' },
      { type: 'plant-cell', kind: 'cell', x: 58, y: 38, scale: 1.2, color: '#4ade80' },
      { type: 'bacterium', kind: 'cell', x: 82, y: 68, scale: 1, color: '#f97316' },
      { type: 'nucleus', kind: 'organelle', x: 30, y: 72, scale: 0.8, color: '#a78bfa' },
    ],
  },
  {
    id: 'micro-world',
    name: { en: 'Micro world', fa: 'دنیای میکروب‌ها' },
    description: { en: 'Single-celled life and a bacterium.', fa: 'زندگی تک‌سلولی و یک باکتری.' },
    items: [
      { type: 'amoeba', kind: 'organism', x: 30, y: 35, scale: 1.2, color: '#38bdf8' },
      { type: 'paramecium', kind: 'organism', x: 68, y: 40, scale: 1.1, color: '#c084fc' },
      { type: 'yeast', kind: 'organism', x: 52, y: 72, scale: 1, color: '#facc15' },
      { type: 'bacterium', kind: 'cell', x: 80, y: 70, scale: 0.9, color: '#f97316' },
    ],
  },
  {
    id: 'plant-power',
    name: { en: 'Plant power', fa: 'نیروی گیاه' },
    description: {
      en: 'Leaf, chloroplast and plant cell together.',
      fa: 'برگ، کلروپلاست و سلول گیاهی با هم.',
    },
    items: [
      { type: 'leaf', kind: 'part', x: 32, y: 42, scale: 1.4, color: '#16a34a' },
      { type: 'chloroplast', kind: 'organelle', x: 64, y: 32, scale: 1, color: '#22c55e' },
      { type: 'plant-cell', kind: 'cell', x: 62, y: 68, scale: 1.1, color: '#4ade80' },
    ],
  },
  {
    id: 'body-bits',
    name: { en: 'Body bits', fa: 'قطعه‌های بدن' },
    description: {
      en: 'Heart, neuron and cell for scale chat.',
      fa: 'قلب، نورون و سلول برای گفت‌وگو دربارهٔ اندازه.',
    },
    items: [
      { type: 'heart', kind: 'part', x: 30, y: 42, scale: 1.4, color: '#ef4444' },
      { type: 'neuron', kind: 'part', x: 66, y: 36, scale: 1.3, color: '#eab308' },
      { type: 'animal-cell', kind: 'cell', x: 52, y: 72, scale: 1, color: '#60a5fa' },
    ],
  },
];
