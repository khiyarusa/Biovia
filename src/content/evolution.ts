/**
 * Evolution & phylogeny content. All ages are rounded teaching estimates
 * (Ma = million years ago) from OpenStax Biology 2e (Evolution / Phylogeny)
 * and UC Berkeley Understanding Evolution. IDs are stable.
 */
export type Localized = { en: string; fa: string };
export type HonestyLabel = 'Verified fact' | 'Simplification' | 'Illustrative' | 'Estimate';

export interface TreeNode {
  id: string;
  name: Localized;
  parent: string | null;
  /** Approximate split / origin age range in Ma. */
  ageRange: { min: number; max: number };
  traits: Localized;
  label: HonestyLabel;
  source: string;
}

export interface Fossil {
  id: string;
  name: Localized;
  ageMa: number;
  ageRange: { min: number; max: number };
  location: Localized;
  significance: Localized;
  transitional: boolean;
  datingMethod: Localized;
  label: HonestyLabel;
  source: string;
}

export interface EvolutionMyth {
  id: string;
  myth: Localized;
  fact: Localized;
  label: HonestyLabel;
  source: string;
}

const OPENSTAX = 'OpenStax Biology 2e — Evolution and Phylogeny';
const UCB = 'UC Berkeley Understanding Evolution';

export const TREE_NODES: TreeNode[] = [
  {
    id: 'root',
    name: { en: 'Last universal common ancestor', fa: 'نیای مشترک جهان' },
    parent: null,
    ageRange: { min: 3500, max: 4000 },
    traits: {
      en: 'Single-celled life with DNA, RNA and shared molecular machinery.',
      fa: 'جاندار تک‌سلولی با DNA، RNA و سازوکار مولکولی مشترک.',
    },
    label: 'Estimate',
    source: OPENSTAX,
  },
  {
    id: 'bacteria',
    name: { en: 'Bacteria', fa: 'باکتری‌ها' },
    parent: 'root',
    ageRange: { min: 3000, max: 3500 },
    traits: {
      en: 'Single cells without a nucleus; cell wall and circular DNA.',
      fa: 'تک‌سلولی بدون هسته؛ دیوارهٔ سلولی و DNA حلقوی.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'archaea',
    name: { en: 'Archaea', fa: 'آرکی‌ها' },
    parent: 'root',
    ageRange: { min: 3000, max: 3500 },
    traits: {
      en: 'Single cells without a nucleus; distinct membrane chemistry.',
      fa: 'تک‌سلولی بدون هسته؛ شیمی غشای متمایز.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'eukaryotes',
    name: { en: 'Eukaryotes', fa: 'یوکاریوت‌ها' },
    parent: 'root',
    ageRange: { min: 1800, max: 2200 },
    traits: {
      en: 'Cells with a nucleus and mitochondria, derived from symbiosis.',
      fa: 'سلول‌های دارای هسته و میتوکندری، برآمده از هم‌زیستی.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'plants',
    name: { en: 'Plants', fa: 'گیاهان' },
    parent: 'eukaryotes',
    ageRange: { min: 450, max: 500 },
    traits: {
      en: 'Multicellular photosynthesizers with cell walls of cellulose.',
      fa: 'چندسلولی فتوسنتزکننده با دیوارهٔ سلولی سلولزی.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'fungi',
    name: { en: 'Fungi', fa: 'قارچ‌ها' },
    parent: 'eukaryotes',
    ageRange: { min: 800, max: 1000 },
    traits: {
      en: 'Absorb nutrients from surroundings; cell walls contain chitin.',
      fa: 'مواد مغذی را از محیط جذب می‌کنند؛ دیوارهٔ سلولی کیتینی.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'animals',
    name: { en: 'Animals', fa: 'جانوران' },
    parent: 'eukaryotes',
    ageRange: { min: 600, max: 700 },
    traits: {
      en: 'Multicellular heterotrophs that usually move and eat other organisms.',
      fa: 'چندسلولی دگرپرورده که معمولاً حرکت و از دیگران تغذیه می‌کند.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'sponges',
    name: { en: 'Sponges', fa: 'اسفنج‌ها' },
    parent: 'animals',
    ageRange: { min: 550, max: 650 },
    traits: {
      en: 'Simple animals without true tissues.',
      fa: 'جانوران ساده بدون بافت‌های واقعی.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'cnidarians',
    name: { en: 'Cnidarians', fa: 'کیسه‌تنان' },
    parent: 'animals',
    ageRange: { min: 550, max: 650 },
    traits: {
      en: 'Radial symmetry and stinging cells; jellyfish and corals.',
      fa: 'تقارن شعاعی و سلول‌های نیش‌زننده؛ عروس دریایی و مرجان.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'bilaterians',
    name: { en: 'Bilaterians', fa: 'دوسوئیان' },
    parent: 'animals',
    ageRange: { min: 550, max: 600 },
    traits: {
      en: 'Bilateral symmetry with front and back ends.',
      fa: 'تقارن دوطرفه با سر و انتهای مشخص.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'insects',
    name: { en: 'Insects', fa: 'حشرات' },
    parent: 'bilaterians',
    ageRange: { min: 400, max: 450 },
    traits: {
      en: 'Six legs, three body sections and often wings.',
      fa: 'شش پا، سه بخش بدن و اغلب بال.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'fish',
    name: { en: 'Bony fish', fa: 'ماهیان استخوانی' },
    parent: 'bilaterians',
    ageRange: { min: 400, max: 450 },
    traits: {
      en: 'Aquatic vertebrates with gills and bony skeletons.',
      fa: 'مهره‌داران آبی با آبشش و اسکلت استخوانی.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'tetrapods',
    name: { en: 'Tetrapods', fa: 'چهارپایان' },
    parent: 'fish',
    ageRange: { min: 360, max: 380 },
    traits: {
      en: 'Vertebrates with four limbs; the branch that led onto land.',
      fa: 'مهره‌داران چهاراندام؛ شاخه‌ای که به خشکی رسید.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'amphibians',
    name: { en: 'Amphibians', fa: 'دوزیستان' },
    parent: 'tetrapods',
    ageRange: { min: 350, max: 370 },
    traits: {
      en: 'Tetrapods that still depend on water for reproduction.',
      fa: 'چهارپایان وابسته به آب برای تولیدمثل.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'reptiles-birds',
    name: { en: 'Reptiles and birds', fa: 'خزندگان و پرندگان' },
    parent: 'tetrapods',
    ageRange: { min: 310, max: 330 },
    traits: {
      en: 'Amniotes with scaled skin; birds are feathered dinosaurs.',
      fa: 'آمنیوت‌ها با پوست فلس‌دار؛ پرندگان دایناسورهای پردارند.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'mammals',
    name: { en: 'Mammals', fa: 'پستانداران' },
    parent: 'tetrapods',
    ageRange: { min: 200, max: 220 },
    traits: {
      en: 'Hair and mammary glands; a separate amniote branch.',
      fa: 'مو و غدد شیری؛ شاخه‌ای جدا از آمنیوت‌ها.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'primates',
    name: { en: 'Primates', fa: 'نخستی‌ها' },
    parent: 'mammals',
    ageRange: { min: 60, max: 85 },
    traits: {
      en: 'Forward-facing eyes, grasping hands and large brains.',
      fa: 'چشمان روبه‌جلو، دست‌های گیرنده و مغز بزرگ.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'chimps',
    name: { en: 'Chimpanzees and bonobos', fa: 'شامپانزه‌ها و بونوبوها' },
    parent: 'primates',
    ageRange: { min: 6, max: 8 },
    traits: {
      en: 'Our closest living relatives; share a common ancestor with us.',
      fa: 'نزدیک‌ترین خویشاوندان زندهٔ ما؛ نیای مشترک با انسان دارند.',
    },
    label: 'Verified fact',
    source: UCB,
  },
  {
    id: 'humans',
    name: { en: 'Humans', fa: 'انسان‌ها' },
    parent: 'primates',
    ageRange: { min: 0.2, max: 0.3 },
    traits: {
      en: 'A primate lineage with upright walking and large brains.',
      fa: 'شاخه‌ای از نخستی‌ها با راه‌رفتن ایستاده و مغز بزرگ.',
    },
    label: 'Verified fact',
    source: UCB,
  },
];

export const FOSSILS: Fossil[] = [
  {
    id: 'trilobite',
    name: { en: 'Trilobite', fa: 'تریلوبیت' },
    ageMa: 500,
    ageRange: { min: 485, max: 520 },
    location: { en: 'Marine rocks worldwide', fa: 'سنگ‌های دریایی در سراسر جهان' },
    significance: {
      en: 'An early arthropod with a hard exoskeleton, common in Palaeozoic seas.',
      fa: 'بندپای اولیه با پوستهٔ سخت که در دریاهای دیرینه‌زیستی فراوان بود.',
    },
    transitional: false,
    datingMethod: {
      en: 'Radiometric dating of volcanic ash layers above and below the bed.',
      fa: 'تاریخ‌گذاری پرتوسنجی لایه‌های خاکستر آتشفشانی بالا و پایین لایه.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'tiktaalik',
    name: { en: 'Tiktaalik', fa: 'تیکتالیک' },
    ageMa: 375,
    ageRange: { min: 370, max: 380 },
    location: { en: 'Ellesmere Island, Canada', fa: 'جزیرهٔ الزمیر، کانادا' },
    significance: {
      en: 'A transitional fish with limb-like fins and a flat, air-breathing skull.',
      fa: 'ماهی گذار با باله‌های شبیه اندام و جمجمهٔ تخت و هوا-تنفسی.',
    },
    transitional: true,
    datingMethod: {
      en: 'Radiometric dating of volcanic ash in surrounding rock layers.',
      fa: 'تاریخ‌گذاری پرتوسنجی خاکستر آتشفشانی در لایه‌های سنگ اطراف.',
    },
    label: 'Estimate',
    source: UCB,
  },
  {
    id: 'archaeopteryx',
    name: { en: 'Archaeopteryx', fa: 'آرکئوپتریکس' },
    ageMa: 150,
    ageRange: { min: 148, max: 150 },
    location: { en: 'Solnhofen limestone, Germany', fa: 'سنگ آهک زولنهوفن، آلمان' },
    significance: {
      en: 'A transitional fossil linking feathered dinosaurs and early birds.',
      fa: 'سنگوارهٔ گذار میان دایناسورهای پردار و پرندگان اولیه.',
    },
    transitional: true,
    datingMethod: {
      en: 'Radiometric dating of the limestone and nearby volcanic beds.',
      fa: 'تاریخ‌گذاری پرتوسنجی سنگ آهک و لایه‌های آتشفشانی نزدیک.',
    },
    label: 'Estimate',
    source: UCB,
  },
  {
    id: 'homo-erectus',
    name: { en: 'Homo erectus', fa: 'انسان راست‌قامت' },
    ageMa: 1.8,
    ageRange: { min: 0.1, max: 1.9 },
    location: { en: 'Africa and Eurasia', fa: 'آفریقا و اوراسیا' },
    significance: {
      en: 'An early human relative that walked upright and used stone tools.',
      fa: 'خویشاوند انسانی اولیه با راه‌رفتن ایستاده و ابزار سنگی.',
    },
    transitional: false,
    datingMethod: {
      en: 'Radiometric dating of volcanic ash and sediment layers.',
      fa: 'تاریخ‌گذاری پرتوسنجی خاکستر آتشفشانی و لایه‌های رسوبی.',
    },
    label: 'Estimate',
    source: UCB,
  },
  {
    id: 'stromatolite',
    name: { en: 'Stromatolites', fa: 'استروماتولیت‌ها' },
    ageMa: 2700,
    ageRange: { min: 500, max: 3500 },
    location: {
      en: 'Shark Bay, Australia and ancient rocks',
      fa: 'خلیج کوسه، استرالیا و سنگ‌های کهن',
    },
    significance: {
      en: 'Layered mats built by microbial communities; among the oldest signs of life.',
      fa: 'حصیرهای لایه‌ای ساختهٔ جوامع میکروبی؛ از کهن‌ترین نشانه‌های زندگی.',
    },
    transitional: false,
    datingMethod: {
      en: 'Radiometric dating of surrounding minerals and carbon isotopes.',
      fa: 'تاریخ‌گذاری پرتوسنجی کانی‌های اطراف و ایزوتوپ‌های کربن.',
    },
    label: 'Estimate',
    source: OPENSTAX,
  },
];

export const MYTHS: EvolutionMyth[] = [
  {
    id: 'chimp',
    myth: {
      en: 'Humans evolved from modern chimpanzees.',
      fa: 'انسان از شامپانزهٔ امروزی تکامل یافته است.',
    },
    fact: {
      en: 'Humans and chimpanzees share a common ancestor that lived millions of years ago. Neither modern group evolved from the other.',
      fa: 'انسان و شامپانزه نیای مشترکی دارند که میلیون‌ها سال پیش می‌زیست؛ هیچ‌کدام از گروه‌های امروزی از دیگری تکامل نیافته است.',
    },
    label: 'Verified fact',
    source: UCB,
  },
  {
    id: 'goal',
    myth: {
      en: 'Evolution has a goal or is trying to make organisms better.',
      fa: 'تکامل هدف دارد یا می‌خواهد جانداران را بهتر کند.',
    },
    fact: {
      en: 'Evolution is driven by variation and differential survival in changing environments. There is no planned goal or direction.',
      fa: 'تکامل با تغییرپذیری و بقای متفاوت در محیط‌های متغیر پیش می‌رود و هدف یا جهت برنامه‌ریزی‌شده ندارد.',
    },
    label: 'Verified fact',
    source: UCB,
  },
  {
    id: 'individual',
    myth: {
      en: 'Individual animals evolve during their own lifetime.',
      fa: 'جانوران به‌تنهایی در طول زندگی خود تکامل می‌یابند.',
    },
    fact: {
      en: 'Populations evolve across generations. An individual can adapt behaviourally, but its genes do not change to fit a need.',
      fa: 'جمعیت‌ها در طول نسل‌ها تکامل می‌یابند. فرد می‌تواند رفتارش را تغییر دهد، اما ژن‌هایش برای رفع نیاز عوض نمی‌شوند.',
    },
    label: 'Verified fact',
    source: OPENSTAX,
  },
  {
    id: 'fittest',
    myth: {
      en: '“Survival of the fittest” means the strongest always wins.',
      fa: '«بقای اصلح» یعنی قوی‌ترین همیشه برنده می‌شود.',
    },
    fact: {
      en: 'Fitness means leaving more surviving offspring in a given environment. A small, well-hidden organism can be fitter than a strong one.',
      fa: 'برازش یعنی باقی‌گذاشتن فرزندان زندهٔ بیشتر در یک محیط. جاندار کوچک و پنهان می‌تواند از جاندار قوی برازنده‌تر باشد.',
    },
    label: 'Verified fact',
    source: UCB,
  },
  {
    id: 'random',
    myth: {
      en: 'Evolution is completely random.',
      fa: 'تکامل کاملاً تصادفی است.',
    },
    fact: {
      en: 'Mutation and drift involve randomness, but natural selection consistently favours variants that work better in the current environment.',
      fa: 'جهش و رانش تصادفی‌اند، اما انتخاب طبیعی پیوسته گونه‌های سازگارتر با محیط کنونی را برمی‌گزیند.',
    },
    label: 'Simplification',
    source: OPENSTAX,
  },
];
