/**
 * Plant biology teaching content. Sources: OpenStax Biology 2e —
 * Photosynthesis, Plant Form and Physiology, Plant Reproduction.
 */
export type Localized = { en: string; fa: string };
export type HonestyLabel = 'Verified fact' | 'Simplification' | 'Illustrative' | 'Estimate';

export interface PlantStage {
  id: 'seed' | 'sprout' | 'flower' | 'seeds';
  name: Localized;
  detail: Localized;
}

export interface FlowerPart {
  id: string;
  name: Localized;
  role: Localized;
}

export interface DispersalMethod {
  id: string;
  name: Localized;
  detail: Localized;
  example: Localized;
}

export interface PlantFact {
  id: string;
  title: Localized;
  body: Localized;
  label: HonestyLabel;
  source: string;
}

const BIO = 'OpenStax Biology 2e — Plant Biology';

export const PLANT_STAGES: PlantStage[] = [
  {
    id: 'seed',
    name: { en: 'Seed', fa: 'دانه' },
    detail: {
      en: 'A seed holds a tiny embryo and stored food until water, oxygen and warmth wake it.',
      fa: 'دانه جنین کوچک و غذای ذخیره دارد تا آب، اکسیژن و گرما آن را بیدار کنند.',
    },
  },
  {
    id: 'sprout',
    name: { en: 'Sprout', fa: 'جوانه' },
    detail: {
      en: 'The root grows down and the shoot grows up, powered at first by the seed.',
      fa: 'ریشه به پایین و ساقه به بالا رشد می‌کند و نخست از ذخیرهٔ دانه انرژی می‌گیرد.',
    },
  },
  {
    id: 'flower',
    name: { en: 'Flowering plant', fa: 'گیاه گل‌دار' },
    detail: {
      en: 'Leaves make sugars by photosynthesis; flowers attract pollinators or release pollen.',
      fa: 'برگ‌ها با فتوسنتز قند می‌سازند؛ گل‌ها گرده‌افشان را جذب یا گرده رها می‌کنند.',
    },
  },
  {
    id: 'seeds',
    name: { en: 'New seeds', fa: 'دانه‌های تازه' },
    detail: {
      en: 'After pollination and fertilisation, fruits or seed pods form and the cycle repeats.',
      fa: 'پس از گرده‌افشانی و باروری، میوه یا نیام دانه شکل می‌گیرد و چرخه تکرار می‌شود.',
    },
  },
];

export const FLOWER_PARTS: FlowerPart[] = [
  {
    id: 'petal',
    name: { en: 'Petal', fa: 'گلبرگ' },
    role: {
      en: 'Often colourful to attract animal pollinators.',
      fa: 'اغلب رنگی است تا گرده‌افشان جانوری را جذب کند.',
    },
  },
  {
    id: 'sepal',
    name: { en: 'Sepal', fa: 'کاسبرگ' },
    role: {
      en: 'Protects the flower bud before it opens.',
      fa: 'پیش از باز شدن از غنچهٔ گل محافظت می‌کند.',
    },
  },
  {
    id: 'stamen',
    name: { en: 'Stamen', fa: 'پرچم' },
    role: { en: 'Produces pollen in the anther.', fa: 'گرده را در بساک می‌سازد.' },
  },
  {
    id: 'carpel',
    name: { en: 'Carpel', fa: 'مادگی' },
    role: {
      en: 'Receives pollen on the stigma and holds ovules that become seeds.',
      fa: 'گرده را روی کلاله می‌گیرد و تخمک‌هایی دارد که دانه می‌شوند.',
    },
  },
];

export const SEED_DISPERSAL: DispersalMethod[] = [
  {
    id: 'wind',
    name: { en: 'Wind', fa: 'باد' },
    detail: {
      en: 'Light seeds or winged fruits travel on air currents.',
      fa: 'دانه‌های سبک یا میوه‌های بال‌دار با جریان هوا سفر می‌کنند.',
    },
    example: { en: 'Dandelion parachute', fa: 'چتر قاصدک' },
  },
  {
    id: 'water',
    name: { en: 'Water', fa: 'آب' },
    detail: {
      en: 'Floating or buoyant seeds drift along rivers and coasts.',
      fa: 'دانه‌های شناور با رودخانه‌ها و سواحل حرکت می‌کنند.',
    },
    example: { en: 'Coconut', fa: 'نارگیل' },
  },
  {
    id: 'animal',
    name: { en: 'Animals', fa: 'جانوران' },
    detail: {
      en: 'Seeds stick to fur or pass through a gut and land elsewhere.',
      fa: 'دانه‌ها به خز می‌چسبند یا از دستگاه گوارش رد می‌شوند و جای دیگری فرود می‌آیند.',
    },
    example: { en: 'Burrs and berries', fa: 'خار و توت' },
  },
  {
    id: 'burst',
    name: { en: 'Explosive pods', fa: 'نیام‌های ترکنده' },
    detail: {
      en: 'Dry pods split suddenly and fling seeds away from the parent plant.',
      fa: 'نیام‌های خشک ناگهان می‌ترکند و دانه‌ها را از گیاه مادر دور می‌کنند.',
    },
    example: { en: 'Balsam and pea pods', fa: 'نیام بلسان و نخود' },
  },
];

export const PLANT_FACTS: PlantFact[] = [
  {
    id: 'photosynthesis',
    title: { en: 'Photosynthesis equation', fa: 'معادلهٔ فتوسنتز' },
    body: {
      en: 'Using light energy, plants convert carbon dioxide and water into glucose and oxygen: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
      fa: 'گیاهان با انرژی نور، کربن دی‌اکسید و آب را به گلوکز و اکسیژن تبدیل می‌کنند: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
    },
    label: 'Verified fact',
    source: BIO,
  },
  {
    id: 'stomata',
    title: { en: 'Stomata and guard cells', fa: 'روزنه‌ها و سلول‌های نگهبان' },
    body: {
      en: 'Tiny pores on leaves open and close to let CO₂ in while limiting water loss.',
      fa: 'منفذهای ریز برگ باز و بسته می‌شوند تا CO₂ وارد شود و آب کمتری از دست برود.',
    },
    label: 'Verified fact',
    source: BIO,
  },
  {
    id: 'tropism',
    title: { en: 'Tropisms', fa: 'گرایش‌ها' },
    body: {
      en: 'Shoots usually bend toward light (phototropism); roots grow with gravity (gravitropism).',
      fa: 'ساقه‌ها معمولاً به سوی نور خم می‌شوند (نورگرایی)؛ ریشه‌ها با گرانش رشد می‌کنند (گرانش‌گرایی).',
    },
    label: 'Verified fact',
    source: BIO,
  },
];
