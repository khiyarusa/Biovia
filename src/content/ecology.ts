export type EcoRole = 'producer' | 'herbivore' | 'predator' | 'decomposer';
export type Habitat = 'temperate' | 'desert' | 'pond';
export interface Species {
  id: string;
  name: { en: string; fa: string };
  role: EcoRole;
  habitats: Habitat[];
  eats: string[];
  note: { en: string; fa: string };
  label: 'Verified fact' | 'Simplification';
  source: string;
}
const SRC = 'OpenStax Biology 2e — Ecology';
export const SPECIES: Species[] = [
  {
    id: 'grass',
    name: { en: 'Grass', fa: 'چمن' },
    role: 'producer',
    habitats: ['temperate'],
    eats: [],
    note: {
      en: 'Makes food by photosynthesis using sunlight.',
      fa: 'با فتوسنتز و نور خورشید غذا می‌سازد.',
    },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'oak',
    name: { en: 'Oak tree', fa: 'درخت بلوط' },
    role: 'producer',
    habitats: ['temperate'],
    eats: [],
    note: {
      en: 'A producer that stores energy in wood and acorns.',
      fa: 'تولیدکننده‌ای که انرژی را در چوب و بلوط ذخیره می‌کند.',
    },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'rabbit',
    name: { en: 'Rabbit', fa: 'خرگوش' },
    role: 'herbivore',
    habitats: ['temperate'],
    eats: ['grass'],
    note: {
      en: 'Eats plants; food for foxes and hawks.',
      fa: 'گیاه می‌خورد؛ غذای روباه و شاهین است.',
    },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'deer',
    name: { en: 'Deer', fa: 'گوزن' },
    role: 'herbivore',
    habitats: ['temperate'],
    eats: ['grass', 'oak'],
    note: { en: 'Browses grass and leaves.', fa: 'از چمن و برگ می‌خورد.' },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'fox',
    name: { en: 'Fox', fa: 'روباه' },
    role: 'predator',
    habitats: ['temperate'],
    eats: ['rabbit'],
    note: { en: 'Predator that hunts rabbits.', fa: 'شکارچی که خرگوش شکار می‌کند.' },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'hawk',
    name: { en: 'Hawk', fa: 'شاهین' },
    role: 'predator',
    habitats: ['temperate'],
    eats: ['rabbit'],
    note: {
      en: 'Bird of prey that hunts small mammals.',
      fa: 'پرندهٔ شکاری که پستانداران کوچک شکار می‌کند.',
    },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'fungi',
    name: { en: 'Decomposer fungi', fa: 'قارچ‌های تجزیه‌کننده' },
    role: 'decomposer',
    habitats: ['temperate', 'desert', 'pond'],
    eats: ['grass', 'oak', 'rabbit', 'fox'],
    note: {
      en: 'Breaks down dead matter and recycles nutrients.',
      fa: 'مواد مرده را تجزیه و مواد مغذی را بازیافت می‌کند.',
    },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'cactus',
    name: { en: 'Cactus', fa: 'کاکتوس' },
    role: 'producer',
    habitats: ['desert'],
    eats: [],
    note: {
      en: 'Stores water and makes food in dry habitats.',
      fa: 'در زیستگاه خشک آب ذخیره و غذا می‌سازد.',
    },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'lizard',
    name: { en: 'Desert lizard', fa: 'سوسمار کویری' },
    role: 'herbivore',
    habitats: ['desert'],
    eats: ['cactus'],
    note: {
      en: 'Small desert consumer eating plant material and insects.',
      fa: 'مصرف‌کنندهٔ کوچک کویری که از گیاه و حشره می‌خورد.',
    },
    label: 'Simplification',
    source: SRC,
  },
  {
    id: 'snake',
    name: { en: 'Desert snake', fa: 'مار کویری' },
    role: 'predator',
    habitats: ['desert'],
    eats: ['lizard'],
    note: { en: 'Predator in the desert food chain.', fa: 'شکارچی در زنجیرهٔ غذایی کویر.' },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'algae',
    name: { en: 'Pond algae', fa: 'جلبک برکه' },
    role: 'producer',
    habitats: ['pond'],
    eats: [],
    note: { en: 'Photosynthetic producer in water.', fa: 'تولیدکنندهٔ فتوسنتزی در آب.' },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'waterflea',
    name: { en: 'Water flea', fa: 'کک آبی' },
    role: 'herbivore',
    habitats: ['pond'],
    eats: ['algae'],
    note: {
      en: 'Grazes on algae and feeds small fish.',
      fa: 'از جلبک می‌خورد و غذای ماهی کوچک است.',
    },
    label: 'Verified fact',
    source: SRC,
  },
  {
    id: 'fish',
    name: { en: 'Small fish', fa: 'ماهی کوچک' },
    role: 'predator',
    habitats: ['pond'],
    eats: ['waterflea'],
    note: {
      en: 'Pond predator that eats tiny animals.',
      fa: 'شکارچی برکه که جانوران ریز را می‌خورد.',
    },
    label: 'Verified fact',
    source: SRC,
  },
];
export function speciesById(id: string) {
  return SPECIES.find((s) => s.id === id);
}
