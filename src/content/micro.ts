/**
 * Microbiology teaching content. Sources: OpenStax Microbiology and
 * OpenStax Biology 2e (Prokaryotes / Viruses). Doubling times are ranges
 * measured under favourable laboratory conditions and labelled Estimate.
 */
export type Localized = { en: string; fa: string };
export type HonestyLabel = 'Verified fact' | 'Simplification' | 'Illustrative' | 'Estimate';

export interface BacteriaShape {
  id: 'cocci' | 'bacilli' | 'spirilla' | 'vibrio';
  name: Localized;
  scientificName: string;
  note: Localized;
  label: HonestyLabel;
  source: string;
}

export interface BacteriaStructure {
  id: string;
  name: Localized;
  role: Localized;
  source: string;
}

export interface GrowthExample {
  id: string;
  name: Localized;
  doublingMin: { min: number; max: number; unit: string };
  note: Localized;
  label: HonestyLabel;
  source: string;
}

export interface VirusCycleStep {
  id: string;
  name: Localized;
  detail: Localized;
}

export interface CompareRow {
  id: string;
  trait: Localized;
  virus: Localized;
  cell: Localized;
}

const MICRO = 'OpenStax Microbiology — The Structure of Prokaryotes and Viruses';
const BIO = 'OpenStax Biology 2e — Viruses and Prokaryotes';

export const BACTERIA_SHAPES: BacteriaShape[] = [
  {
    id: 'cocci',
    name: { en: 'Round bacteria', fa: 'باکتری‌های گرد' },
    scientificName: 'Cocci',
    note: {
      en: 'Spherical cells that often stick together in pairs, chains or clusters.',
      fa: 'سلول‌های کروی که اغلب دوتایی، زنجیره‌ای یا خوشه‌ای به هم می‌چسبند.',
    },
    label: 'Verified fact',
    source: MICRO,
  },
  {
    id: 'bacilli',
    name: { en: 'Rod bacteria', fa: 'باکتری‌های میله‌ای' },
    scientificName: 'Bacilli',
    note: {
      en: 'Rod-shaped cells, like E. coli, with a length several times their width.',
      fa: 'سلول‌های میله‌ای مانند E. coli با طولی چند برابر عرض.',
    },
    label: 'Verified fact',
    source: MICRO,
  },
  {
    id: 'spirilla',
    name: { en: 'Spiral bacteria', fa: 'باکتری‌های مارپیچ' },
    scientificName: 'Spirilla',
    note: {
      en: 'Spiral cells that move with flagella, often in water or soil.',
      fa: 'سلول‌های مارپیچ که با تاژک حرکت می‌کنند، اغلب در آب یا خاک.',
    },
    label: 'Verified fact',
    source: MICRO,
  },
  {
    id: 'vibrio',
    name: { en: 'Comma-shaped bacteria', fa: 'باکتری‌های ویرگولی' },
    scientificName: 'Vibrio',
    note: {
      en: 'Curved rods, including some species that live in salty water.',
      fa: 'میله‌های خمیده، از جمله گونه‌هایی که در آب شور زندگی می‌کنند.',
    },
    label: 'Verified fact',
    source: MICRO,
  },
];

export const BACTERIA_STRUCTURES: BacteriaStructure[] = [
  {
    id: 'capsule',
    name: { en: 'Capsule', fa: 'کپسول' },
    role: {
      en: 'Outer protective coat, often a slime layer.',
      fa: 'پوشش محافظ بیرونی، اغلب لایه‌ای لزج.',
    },
    source: MICRO,
  },
  {
    id: 'wall',
    name: { en: 'Cell wall', fa: 'دیوارهٔ سلولی' },
    role: {
      en: 'Peptidoglycan mesh that keeps shape and resists bursting.',
      fa: 'توری پپتیدوگلیکان که شکل را نگه می‌دارد و از ترکیدن جلوگیری می‌کند.',
    },
    source: MICRO,
  },
  {
    id: 'membrane',
    name: { en: 'Plasma membrane', fa: 'غشای پلاسمایی' },
    role: { en: 'Selective barrier around the cytoplasm.', fa: 'سد گزینشی پیرامون سیتوپلاسم.' },
    source: MICRO,
  },
  {
    id: 'cytoplasm',
    name: { en: 'Cytoplasm', fa: 'سیتوپلاسم' },
    role: {
      en: 'Jelly-like fluid where the cell chemistry happens.',
      fa: 'مایع ژله‌مانندی که شیمی سلول در آن رخ می‌دهد.',
    },
    source: MICRO,
  },
  {
    id: 'nucleoid',
    name: { en: 'Nucleoid', fa: 'نوکلئوئید' },
    role: {
      en: 'Region holding the circular DNA, with no membrane around it.',
      fa: 'ناحیه‌ای که DNA حلقوی را نگه می‌دارد، بدون غشا.',
    },
    source: MICRO,
  },
  {
    id: 'ribosomes',
    name: { en: 'Ribosomes', fa: 'ریبوزوم‌ها' },
    role: {
      en: 'Small machines that build proteins. Some antibiotics target them.',
      fa: 'کارگاه‌های کوچک ساخت پروتئین. برخی آنتی‌بیوتیک‌ها آن‌ها را هدف می‌گیرند.',
    },
    source: MICRO,
  },
  {
    id: 'flagellum',
    name: { en: 'Flagellum', fa: 'تاژک' },
    role: {
      en: 'Tail-like filament that spins to move the cell.',
      fa: 'رشتهٔ دم‌مانند که برای حرکت می‌چرخد.',
    },
    source: MICRO,
  },
  {
    id: 'pili',
    name: { en: 'Pili', fa: 'پیلی' },
    role: {
      en: 'Hair-like projections used for sticking to surfaces and sharing DNA.',
      fa: 'برآمدگی‌های مویی برای چسبیدن به سطح و تبادل DNA.',
    },
    source: MICRO,
  },
];

export const GROWTH_EXAMPLES: GrowthExample[] = [
  {
    id: 'ecoli',
    name: { en: 'E. coli (lab, warm nutrients)', fa: 'E. coli (آزمایشگاه، مواد مغذی گرم)' },
    doublingMin: { min: 15, max: 20, unit: 'min' },
    note: {
      en: 'Doubles quickly when food and temperature are ideal; slow in poor conditions.',
      fa: 'در شرایط ایده‌آل غذا و دما سریع دو برابر می‌شود؛ در شرایط نامناسب کند.',
    },
    label: 'Estimate',
    source: BIO,
  },
  {
    id: 'tb',
    name: { en: 'Mycobacterium tuberculosis', fa: 'مایکوباکتریوم توبرکلوزیس' },
    doublingMin: { min: 900, max: 1440, unit: 'min' },
    note: {
      en: 'Grows slowly, roughly every 15–24 hours, which makes lab tests slower.',
      fa: 'کند رشد می‌کند، تقریباً هر ۱۵ تا ۲۴ ساعت، و آزمایش‌های آزمایشگاهی را کندتر می‌کند.',
    },
    label: 'Estimate',
    source: MICRO,
  },
  {
    id: 'soil',
    name: { en: 'Soil bacteria in cold conditions', fa: 'باکتری‌های خاک در سرما' },
    doublingMin: { min: 120, max: 720, unit: 'min' },
    note: {
      en: 'Cool, nutrient-poor soil slows binary fission a lot.',
      fa: 'خاک سرد و کم‌مواد، شکافت دوتایی را بسیار کند می‌کند.',
    },
    label: 'Estimate',
    source: BIO,
  },
];

export const VIRUS_CYCLE: VirusCycleStep[] = [
  {
    id: 'attach',
    name: { en: 'Attachment', fa: 'چسبیدن' },
    detail: {
      en: 'The virus connects to a specific receptor on the host cell surface.',
      fa: 'ویروس به گیرندهٔ ویژه‌ای روی سطح سلول میزبان متصل می‌شود.',
    },
  },
  {
    id: 'enter',
    name: { en: 'Entry', fa: 'ورود' },
    detail: {
      en: 'The virus or its genetic material enters the host cell.',
      fa: 'ویروس یا مادهٔ ژنتیکی‌اش وارد سلول میزبان می‌شود.',
    },
  },
  {
    id: 'replicate',
    name: { en: 'Replication', fa: 'همتاسازی' },
    detail: {
      en: 'The virus uses host machinery to copy its genome and make proteins.',
      fa: 'ویروس از کارگاه سلول میزبان برای کپی ژنوم و ساخت پروتئین استفاده می‌کند.',
    },
  },
  {
    id: 'assemble',
    name: { en: 'Assembly', fa: 'مونتاژ' },
    detail: {
      en: 'New virus parts come together into complete virus particles.',
      fa: 'قطعه‌های تازهٔ ویروس کنار هم قرار می‌گیرند و ذرهٔ کامل می‌سازند.',
    },
  },
  {
    id: 'release',
    name: { en: 'Release', fa: 'آزادسازی' },
    detail: {
      en: 'New viruses leave the host cell, often damaging or destroying it.',
      fa: 'ویروس‌های تازه از سلول میزبان خارج می‌شوند و اغلب به آن آسیب می‌زنند یا نابودش می‌کنند.',
    },
  },
];

export const VIRUS_CELL_COMPARE: CompareRow[] = [
  {
    id: 'size',
    trait: { en: 'Typical size', fa: 'اندازهٔ معمول' },
    virus: { en: 'About 20–400 nm [Estimate]', fa: 'حدود ۲۰ تا ۴۰۰ نانومتر [تخمینی]' },
    cell: {
      en: 'Bacteria about 0.5–5 µm [Estimate]',
      fa: 'باکتری حدود ۰٫۵ تا ۵ میکرومتر [تخمینی]',
    },
  },
  {
    id: 'organization',
    trait: { en: 'Organization', fa: 'سازمان‌یافتگی' },
    virus: {
      en: 'Not a cell: genetic material in a protein coat.',
      fa: 'سلول نیست: مادهٔ ژنتیکی در پوشش پروتئینی.',
    },
    cell: {
      en: 'Cell with cytoplasm, DNA, ribosomes and a membrane.',
      fa: 'سلول با سیتوپلاسم، DNA، ریبوزوم و غشا.',
    },
  },
  {
    id: 'reproduction',
    trait: { en: 'Reproduction', fa: 'تولیدمثل' },
    virus: { en: 'Only inside a living host cell.', fa: 'فقط درون سلول زندهٔ میزبان.' },
    cell: {
      en: 'Can divide on its own (binary fission).',
      fa: 'می‌تواند خودش تقسیم شود (شکافت دوتایی).',
    },
  },
  {
    id: 'antibiotics',
    trait: { en: 'Antibiotics', fa: 'آنتی‌بیوتیک‌ها' },
    virus: { en: 'Antibiotics do not kill viruses.', fa: 'آنتی‌بیوتیک‌ها ویروس‌ها را نمی‌کشند.' },
    cell: {
      en: 'Some antibiotics target bacterial structures.',
      fa: 'برخی آنتی‌بیوتیک‌ها ساختارهای باکتری را هدف می‌گیرند.',
    },
  },
];
