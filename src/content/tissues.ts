export type TissueId = 'epithelium' | 'muscle' | 'nerve' | 'blood' | 'bone';
export type TissueLabel = 'Verified fact' | 'Simplification' | 'Illustrative' | 'Estimate';

export interface TissueInfo {
  id: TissueId;
  plainName: { en: string; fa: string };
  scientificName: string;
  function: { en: string; fa: string; label: TissueLabel; source: string };
  fact: { en: string; fa: string; label: TissueLabel; source: string };
  color: string;
}

const SRC_BIO = 'OpenStax Biology 2e (openstax.org)';
const SRC_ANATOMY = 'OpenStax Anatomy & Physiology 2e (openstax.org)';

export const TISSUES: TissueInfo[] = [
  {
    id: 'epithelium',
    plainName: { en: 'Epithelium', fa: 'بافت پوششی' },
    scientificName: 'Textus epithelialis',
    function: {
      en: 'Covers body surfaces, lines cavities and forms glands.',
      fa: 'روی سطح‌های بدن را می‌پوشاند، حفره‌ها را مفروش می‌کند و غده‌ها را می‌سازد.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    fact: {
      en: 'Epithelial cells sit close together with tight junctions that limit what passes between them.',
      fa: 'سلول‌های پوششی نزدیک هم قرار دارند و اتصال‌های محکم عبور مواد از میان آن‌ها را محدود می‌کند.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    color: '#7dd3fc',
  },
  {
    id: 'muscle',
    plainName: { en: 'Muscle tissue', fa: 'بافت ماهیچه‌ای' },
    scientificName: 'Textus muscularis',
    function: {
      en: 'Contracts to move the body and push things through tubes.',
      fa: 'منقبض می‌شود تا بدن را حرکت دهد و محتویات لوله‌ها را جلو ببرد.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    fact: {
      en: 'Muscle contraction is simplified here: sliding protein filaments shorten the fibers.',
      fa: 'انقباض ماهیچه در اینجا ساده‌شده است: لغزیدن رشته‌های پروتئینی فیبرها را کوتاه می‌کند.',
      label: 'Simplification',
      source: SRC_BIO,
    },
    color: '#f87171',
  },
  {
    id: 'nerve',
    plainName: { en: 'Nerve tissue', fa: 'بافت عصبی' },
    scientificName: 'Textus nervosus',
    function: {
      en: 'Carries electrical signals between the brain, senses and the rest of the body.',
      fa: 'پیام‌های الکتریکی را میان مغز، حس‌ها و بقیهٔ بدن جابه‌جا می‌کند.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    fact: {
      en: 'Many axons are wrapped in myelin, an insulating layer that helps signals travel faster.',
      fa: 'بسیاری از آکسون‌ها با میلین پوشیده شده‌اند؛ لایهٔ عایقی که به سریع‌تر رفتن پیام‌ها کمک می‌کند.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    color: '#c4b5fd',
  },
  {
    id: 'blood',
    plainName: { en: 'Blood tissue', fa: 'بافت خون' },
    scientificName: 'Sanguis',
    function: {
      en: 'Carries oxygen, nutrients and waste around the body.',
      fa: 'اکسیژن، مواد مغذی و مواد دفعی را در بدن جابه‌جا می‌کند.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    fact: {
      en: 'Red blood cells carry oxygen with hemoglobin; white blood cells defend the body and platelets help clotting.',
      fa: 'گلبول‌های قرمز با هموگلوبین اکسیژن می‌برند؛ گلبول‌های سفید از بدن دفاع می‌کنند و پلاکت‌ها به انعقاد کمک می‌کنند.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    color: '#ef4444',
  },
  {
    id: 'bone',
    plainName: { en: 'Bone tissue', fa: 'بافت استخوان' },
    scientificName: 'Textus osseus',
    function: {
      en: 'Supports the body, protects organs and stores minerals.',
      fa: 'بدن را نگه می‌دارد، از اندام‌ها محافظت می‌کند و مواد معدنی ذخیره می‌کند.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    fact: {
      en: 'Spongy bone has a lattice of struts called trabeculae; bone is continuously remodelled.',
      fa: 'استخوان اسفنجی شبکه‌ای از تیغه‌ها به نام ترابکول دارد؛ استخوان پیوسته بازسازی می‌شود.',
      label: 'Verified fact',
      source: SRC_ANATOMY,
    },
    color: '#fde68a',
  },
];

export function tissueById(id: TissueId): TissueInfo {
  return TISSUES.find((t) => t.id === id) ?? TISSUES[0]!;
}

/** Visual cell-glyph count for the SVG tissue scene (tier-based, never inflated). */
export function tissueCellCount(labelDensity: number): number {
  return Math.max(4, Math.min(40, Math.round(labelDensity * 32)));
}

export function validateTissues(raw: unknown): TissueInfo[] {
  const items = raw as TissueInfo[];
  if (!Array.isArray(items) || items.length !== 5) throw new Error('Expected 5 tissues');
  const ids = new Set<string>();
  for (const t of items) {
    if (ids.has(t.id)) throw new Error(`Duplicate tissue ${t.id}`);
    ids.add(t.id);
    if (!t.plainName.en || !t.plainName.fa) throw new Error(`Tissue ${t.id} needs fa/en name`);
    if (!t.function.en || !t.function.fa || !t.function.source)
      throw new Error(`Tissue ${t.id} needs sourced fa/en function`);
    if (!t.fact.en || !t.fact.fa || !t.fact.source)
      throw new Error(`Tissue ${t.id} needs sourced fa/en fact`);
  }
  return items;
}
