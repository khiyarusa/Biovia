export type CellTypeId = 'animal' | 'plant' | 'bacteria' | 'neuron' | 'muscle' | 'red-blood';
export type CellLabel = 'Verified fact' | 'Simplification' | 'Illustrative' | 'Estimate';

export interface Organelle {
  id: string;
  plainName: { en: string; fa: string };
  scientificName: string;
  function: { en: string; fa: string; label: CellLabel; source: string };
  funFact: { en: string; fa: string };
  expert?: { en: string; fa: string; label: CellLabel; source: string };
  color: string;
  presentIn: Record<CellTypeId, boolean>;
  note?: { en: string; fa: string };
}

export interface CellTypeInfo {
  id: CellTypeId;
  name: { en: string; fa: string };
  sizeRange: { min: number; max: number; unit: string; label: CellLabel; source: string };
  summary: { en: string; fa: string };
  shape: 'round' | 'boxy' | 'rod' | 'star' | 'fiber' | 'disc';
}

export interface Misconception {
  id: string;
  myth: { en: string; fa: string };
  fact: { en: string; fa: string };
  label: CellLabel;
  source: string;
  organelleId?: string;
}

const SRC_BIO = 'OpenStax Biology 2e (openstax.org)';
const SRC_ALBERTS = 'Alberts et al., Molecular Biology of the Cell (NCBI Bookshelf)';

/** Tier-capped glyph count for organelle traffic/particles (honest visual density). */
export function organelleParticleCount(labelDensity: number): number {
  return Math.max(2, Math.min(12, Math.round(labelDensity * 8)));
}

export const CELL_TYPES: CellTypeInfo[] = [
  {
    id: 'animal',
    name: { en: 'Animal cell', fa: 'سلول جانوری' },
    shape: 'round',
    sizeRange: { min: 10, max: 30, unit: 'µm', label: 'Estimate', source: SRC_BIO },
    summary: {
      en: 'A flexible cell with a nucleus and membrane-bound organelles; no cell wall.',
      fa: 'سلولی انعطاف‌پذیر با هسته و اندامک‌های غشادار؛ بدون دیوارهٔ سلولی.',
    },
  },
  {
    id: 'plant',
    name: { en: 'Plant cell', fa: 'سلول گیاهی' },
    shape: 'boxy',
    sizeRange: { min: 10, max: 100, unit: 'µm', label: 'Estimate', source: SRC_BIO },
    summary: {
      en: 'A cell with a cellulose cell wall, chloroplasts and a large central vacuole.',
      fa: 'سلولی با دیوارهٔ سلولی سلولزی، کلروپلاست و واکوئل مرکزی بزرگ.',
    },
  },
  {
    id: 'bacteria',
    name: { en: 'Bacterial cell', fa: 'سلول باکتری' },
    shape: 'rod',
    sizeRange: { min: 1, max: 5, unit: 'µm', label: 'Estimate', source: SRC_BIO },
    summary: {
      en: 'A small cell without a nucleus; its DNA sits in the cytoplasm.',
      fa: 'سلولی کوچک بدون هسته؛ DNA آن در سیتوپلاسم قرار دارد.',
    },
  },
  {
    id: 'neuron',
    name: { en: 'Neuron', fa: 'نورون' },
    shape: 'star',
    sizeRange: { min: 4, max: 100, unit: 'µm', label: 'Estimate', source: SRC_ALBERTS },
    summary: {
      en: 'A signalling cell with branching dendrites and a long axon that carries impulses away.',
      fa: 'سلولی پیام‌رسان با دندریت‌های شاخه‌دار و آکسونی بلند که پیام‌ها را دور می‌کند.',
    },
  },
  {
    id: 'muscle',
    name: { en: 'Muscle cell', fa: 'سلول ماهیچه‌ای' },
    shape: 'fiber',
    sizeRange: { min: 10, max: 100, unit: 'µm', label: 'Estimate', source: SRC_BIO },
    summary: {
      en: 'A long fiber packed with contractile filaments; it shortens when it contracts.',
      fa: 'فیبری بلند پر از رشته‌های انقباضی؛ هنگام انقباض کوتاه می‌شود.',
    },
  },
  {
    id: 'red-blood',
    name: { en: 'Red blood cell', fa: 'گلبول قرمز' },
    shape: 'disc',
    sizeRange: { min: 6, max: 8, unit: 'µm', label: 'Estimate', source: SRC_ALBERTS },
    summary: {
      en: 'A biconcave disc packed with hemoglobin; mature human red blood cells have no nucleus.',
      fa: 'دیسکی دوطرف‌فرورفته پر از هموگلوبین؛ گلبول‌های قرمز بالغ انسان هسته ندارند.',
    },
  },
];

export const ORGANELLES: Organelle[] = [
  {
    id: 'nucleus',
    plainName: { en: 'Nucleus', fa: 'هسته' },
    scientificName: 'Nucleus',
    color: '#8b5cf6',
    function: {
      en: 'Stores most of the cell’s DNA and controls which genes are active.',
      fa: 'بیشتر DNA سلول را نگه می‌دارد و کنترل می‌کند کدام ژن‌ها فعال باشند.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    funFact: {
      en: 'The nucleus has pores that let molecules move in and out.',
      fa: 'هسته منفذهایی دارد که رفت‌وآمد مولکول‌ها را ممکن می‌کند.',
    },
    expert: {
      en: 'Nuclear pores let RNA and proteins move between the nucleus and cytoplasm. DNA is wound around histone proteins as chromatin, which condenses into chromosomes during cell division.',
      fa: 'منافذ هسته‌ای رفت‌وآمد RNA و پروتئین‌ها را میان هسته و سیتوپلاسم ممکن می‌کنند. DNA دور پروتئین‌های هیستونی به شکل کروماتین پیچیده می‌شود و هنگام تقسیم سلولی به کروموزوم فشرده می‌شود.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: false,
      neuron: true,
      muscle: true,
      'red-blood': false,
    },
    note: {
      en: 'Bacteria have no nucleus; their DNA lies in a region called the nucleoid.',
      fa: 'باکتری‌ها هسته ندارند؛ DNA آن‌ها در ناحیه‌ای به نام نوکلئوئید است.',
    },
  },
  {
    id: 'mitochondria',
    plainName: { en: 'Mitochondria', fa: 'میتوکندری' },
    scientificName: 'Mitochondrion',
    color: '#ef4444',
    function: {
      en: 'Use oxygen to release most of the cell’s ATP energy during aerobic respiration.',
      fa: 'با اکسیژن بیشتر ATP سلول را در تنفس هوازی آزاد می‌کنند.',
      label: 'Simplification',
      source: SRC_ALBERTS,
    },
    funFact: {
      en: 'They have their own small DNA and divide inside the cell.',
      fa: 'آن‌ها DNA کوچک خودشان را دارند و درون سلول تقسیم می‌شوند.',
    },
    expert: {
      en: 'The inner membrane folds into cristae that increase the surface area for the electron transport chain and ATP synthase. Mitochondria have their own small circular DNA and ribosomes.',
      fa: 'غشای داخلی به چین‌خوردگی‌هایی به نام کریستا تبدیل می‌شود که سطح را برای زنجیرهٔ انتقال الکترون و ATP synthase افزایش می‌دهد. میتوکندری DNA حلقوی کوچک و ریبوزوم‌های خودش را دارد.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: false,
      neuron: true,
      muscle: true,
      'red-blood': false,
    },
  },
  {
    id: 'ribosome',
    plainName: { en: 'Ribosomes', fa: 'ریبوزوم‌ها' },
    scientificName: 'Ribosoma',
    color: '#f59e0b',
    function: {
      en: 'Build proteins by following the instructions copied from DNA.',
      fa: 'با پیروی از دستورهای رونویسی‌شده از DNA پروتئین می‌سازند.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    funFact: {
      en: 'Ribosomes are found in every cell type, including bacteria.',
      fa: 'ریبوزوم‌ها در همهٔ انواع سلول، از جمله باکتری‌ها، وجود دارند.',
    },
    expert: {
      en: 'Ribosomes read mRNA codons and match them with tRNA carrying amino acids, building a polypeptide chain. Ribosomal RNA itself catalyses the peptide bond.',
      fa: 'ریبوزوم‌ها کدون‌های mRNA را می‌خوانند و با tRNA حامل آمینواسیدها جفت می‌کنند و زنجیرهٔ پلی‌پپتیدی می‌سازند. خود RNA ریبوزومی پیوند پپتیدی را کاتالیز می‌کند.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: true,
      neuron: true,
      muscle: true,
      'red-blood': false,
    },
  },
  {
    id: 'er',
    plainName: { en: 'Endoplasmic reticulum', fa: 'شبکهٔ آندوپلاسمی' },
    scientificName: 'Reticulum endoplasmicum',
    color: '#14b8a6',
    function: {
      en: 'Folds and transports proteins and helps make lipids.',
      fa: 'پروتئین‌ها را تا می‌زند و جابه‌جا می‌کند و به ساخت لیپیدها کمک می‌کند.',
      label: 'Simplification',
      source: SRC_ALBERTS,
    },
    funFact: {
      en: 'Rough ER is studded with ribosomes; smooth ER is not.',
      fa: 'شبکهٔ آندوپلاسمی زبر ریبوزوم دارد؛ شبکهٔ صاف ندارد.',
    },
    expert: {
      en: 'Rough ER is studded with ribosomes and folds new proteins; smooth ER makes lipids and helps store calcium. Vesicles bud from the ER and travel to the Golgi.',
      fa: 'شبکهٔ آندوپلاسمی زبر با ریبوزوم پوشیده شده و پروتئین‌های تازه را تا می‌زند؛ شبکهٔ صاف لیپید می‌سازد و به ذخیرهٔ کلسیم کمک می‌کند. وزیکول‌ها از شبکه جوانه می‌زنند و به دستگاه گلژی می‌روند.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: false,
      neuron: true,
      muscle: true,
      'red-blood': false,
    },
  },
  {
    id: 'golgi',
    plainName: { en: 'Golgi apparatus', fa: 'دستگاه گلژی' },
    scientificName: 'Apparatus Golgiensis',
    color: '#ec4899',
    function: {
      en: 'Sorts, modifies and packs proteins into vesicles for transport.',
      fa: 'پروتئین‌ها را دسته‌بندی، اصلاح و در وزیکول‌ها برای جابه‌جایی بسته‌بندی می‌کند.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    funFact: {
      en: 'It looks like a stack of flattened pouches.',
      fa: 'شبیه دسته‌ای از کیسه‌های پهن‌شده است.',
    },
    expert: {
      en: 'The Golgi stacks modify, sort and package proteins and lipids into vesicles for delivery inside or outside the cell.',
      fa: 'بسته‌های دستگاه گلژی پروتئین‌ها و لیپیدها را تغییر می‌دهند، مرتب و بسته‌بندی می‌کنند تا درون یا بیرون سلول فرستاده شوند.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: false,
      neuron: true,
      muscle: true,
      'red-blood': false,
    },
  },
  {
    id: 'lysosome',
    plainName: { en: 'Lysosome', fa: 'لیزوزوم' },
    scientificName: 'Lysosoma',
    color: '#a3e635',
    function: {
      en: 'Breaks down worn-out parts and large molecules using enzymes.',
      fa: 'با آنزیم‌ها بخش‌های فرسوده و مولکول‌های بزرگ را تجزیه می‌کند.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    funFact: {
      en: 'It keeps digestive enzymes safely inside a membrane.',
      fa: 'آنزیم‌های گوارشی را با خیال راحت داخل یک غشا نگه می‌دارد.',
    },
    expert: {
      en: 'Lysosomes contain acid hydrolases that break down worn-out organelles, food particles and engulfed microbes. Their interior is kept acidic by proton pumps.',
      fa: 'لیزوزوم‌ها آنزیم‌های هیدرولاز اسیدی دارند که اندامک‌های فرسوده، ذرات غذا و میکروب‌های بلعیده‌شده را تجزیه می‌کنند. پمپ‌های پروتونی درون آن‌ها را اسیدی نگه می‌دارند.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: false,
      neuron: true,
      muscle: true,
      'red-blood': false,
    },
  },
  {
    id: 'vacuole',
    plainName: { en: 'Vacuole', fa: 'واکوئل' },
    scientificName: 'Vacuolum',
    color: '#38bdf8',
    function: {
      en: 'Stores water and other substances; the plant central vacuole also helps keep the cell firm.',
      fa: 'آب و مواد دیگر را ذخیره می‌کند؛ واکوئل مرکزی گیاه به سفتی سلول هم کمک می‌کند.',
      label: 'Simplification',
      source: SRC_BIO,
    },
    funFact: {
      en: 'A plant’s large central vacuole can take up most of the cell volume.',
      fa: 'واکوئل مرکزی بزرگ گیاه می‌تواند بیشتر حجم سلول را بگیرد.',
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: false,
      neuron: false,
      muscle: false,
      'red-blood': false,
    },
    note: {
      en: 'Animal cells have small vacuoles; the huge central vacuole is typical of plant cells.',
      fa: 'سلول‌های جانوری واکوئل‌های کوچک دارند؛ واکوئل مرکزی بسیار بزرگ ویژهٔ سلول گیاهی است.',
    },
  },
  {
    id: 'chloroplast',
    plainName: { en: 'Chloroplast', fa: 'کلروپلاست' },
    scientificName: 'Chloroplastum',
    color: '#22c55e',
    function: {
      en: 'Uses sunlight to make sugar from carbon dioxide and water.',
      fa: 'با نور خورشید از کربن‌دی‌اکسید و آب قند می‌سازد.',
      label: 'Verified fact',
      source: SRC_BIO,
    },
    funFact: {
      en: 'Chlorophyll inside chloroplasts gives plants their green color.',
      fa: 'کلروفیل درون کلروپلاست‌ها رنگ سبز گیاهان را می‌سازد.',
    },
    presentIn: {
      animal: false,
      plant: true,
      bacteria: false,
      neuron: false,
      muscle: false,
      'red-blood': false,
    },
  },
  {
    id: 'cell-wall',
    plainName: { en: 'Cell wall', fa: 'دیوارهٔ سلولی' },
    scientificName: 'Paries cellularis',
    color: '#84cc16',
    function: {
      en: 'A stiff outer layer that supports and protects plant and bacterial cells.',
      fa: 'لایهٔ بیرونی سخت که از سلول‌های گیاهی و باکتری‌ها پشتیبانی و محافظت می‌کند.',
      label: 'Verified fact',
      source: SRC_BIO,
    },
    funFact: {
      en: 'Plant cell walls are made mostly of cellulose; bacterial walls use peptidoglycan.',
      fa: 'دیوارهٔ گیاهی بیشتر از سلولز و دیوارهٔ باکتری از پپتیدوگلیکان ساخته شده است.',
    },
    presentIn: {
      animal: false,
      plant: true,
      bacteria: true,
      neuron: false,
      muscle: false,
      'red-blood': false,
    },
  },
  {
    id: 'membrane',
    plainName: { en: 'Cell membrane', fa: 'غشای سلولی' },
    scientificName: 'Membrana cellularis',
    color: '#60a5fa',
    function: {
      en: 'A selectively permeable boundary that controls what enters and leaves the cell.',
      fa: 'مرزی نیمه‌تراوا که کنترل می‌کند چه چیزی وارد یا خارج شود.',
      label: 'Verified fact',
      source: SRC_ALBERTS,
    },
    funFact: {
      en: 'It is mainly a double layer of lipids with proteins embedded in it.',
      fa: 'عمدتاً دولایه‌ای از لیپیدها با پروتئین‌های جای‌گرفته در آن است.',
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: true,
      neuron: true,
      muscle: true,
      'red-blood': true,
    },
  },
  {
    id: 'cytoskeleton',
    plainName: { en: 'Cytoskeleton', fa: 'اسکلت سلولی' },
    scientificName: 'Cytoskeleton',
    color: '#94a3b8',
    function: {
      en: 'A network of fibres that gives the cell shape and helps move things inside it.',
      fa: 'شبکه‌ای از رشته‌ها که به سلول شکل می‌دهد و جابه‌جایی درون آن را ممکن می‌کند.',
      label: 'Simplification',
      source: SRC_ALBERTS,
    },
    funFact: {
      en: 'Some fibres act like tracks that motor proteins walk along.',
      fa: 'برخی رشته‌ها مثل ریل‌اند و پروتئین‌های حرکتی روی آن‌ها راه می‌روند.',
    },
    presentIn: {
      animal: true,
      plant: true,
      bacteria: true,
      neuron: true,
      muscle: true,
      'red-blood': true,
    },
  },
  {
    id: 'flagellum',
    plainName: { en: 'Flagellum', fa: 'تاژک' },
    scientificName: 'Flagellum',
    color: '#f97316',
    function: {
      en: 'A whip-like tail that spins or beats to move the cell.',
      fa: 'دمی شلاقی که می‌چرخد یا تکان می‌خورد تا سلول حرکت کند.',
      label: 'Verified fact',
      source: SRC_BIO,
    },
    funFact: {
      en: 'Bacterial flagella work like a rotary motor; sperm flagella bend.',
      fa: 'تاژک باکتری مثل موتور چرخان کار می‌کند؛ تاژک اسپرم خم می‌شود.',
    },
    presentIn: {
      animal: false,
      plant: false,
      bacteria: true,
      neuron: false,
      muscle: false,
      'red-blood': false,
    },
    note: {
      en: 'Some animal sperm cells have a flagellum, but a typical animal body cell does not.',
      fa: 'برخی سلول‌های اسپرم جانوری تاژک دارند، اما سلول معمولی بدن جانوری ندارد.',
    },
  },
];

export const MISCONCEPTIONS: Misconception[] = [
  {
    id: 'plant-mito',
    organelleId: 'mitochondria',
    myth: { en: 'Plant cells do not have mitochondria.', fa: 'سلول‌های گیاهی میتوکندری ندارند.' },
    fact: {
      en: 'Plant cells do have mitochondria. They respire day and night, while chloroplasts make sugar in the light.',
      fa: 'سلول‌های گیاهی میتوکندری دارند. آن‌ها شبانه‌روز تنفس می‌کنند، در حالی که کلروپلاست‌ها در نور قند می‌سازند.',
    },
    label: 'Verified fact',
    source: SRC_BIO,
  },
  {
    id: 'mito-powerhouse',
    organelleId: 'mitochondria',
    myth: {
      en: 'Mitochondria are the only place ATP is made.',
      fa: 'میتوکندری تنها جای ساخت ATP است.',
    },
    fact: {
      en: 'Mitochondria make most ATP, but the first steps of respiration (glycolysis) happen in the cytoplasm too.',
      fa: 'میتوکندری بیشتر ATP را می‌سازد، اما گام‌های نخست تنفس (گلیکولیز) در سیتوپلاسم هم رخ می‌دهند.',
    },
    label: 'Simplification',
    source: SRC_ALBERTS,
  },
  {
    id: 'bacteria-no-dna',
    organelleId: 'nucleus',
    myth: {
      en: 'Bacteria have no DNA because they have no nucleus.',
      fa: 'باکتری‌ها چون هسته ندارند DNA ندارند.',
    },
    fact: {
      en: 'Bacteria do have DNA; it is not enclosed in a nucleus.',
      fa: 'باکتری‌ها DNA دارند؛ فقط درون هسته بسته نشده است.',
    },
    label: 'Verified fact',
    source: SRC_BIO,
  },
  {
    id: 'animal-wall',
    organelleId: 'cell-wall',
    myth: {
      en: 'Animal cells have a cell wall like plants.',
      fa: 'سلول‌های جانوری مثل گیاهان دیوارهٔ سلولی دارند.',
    },
    fact: {
      en: 'Typical animal cells have no cell wall; they are supported by the cytoskeleton and extracellular matrix.',
      fa: 'سلول‌های معمولی جانوری دیوارهٔ سلولی ندارند؛ اسکلت سلولی و ماتریس بیرون‌سلولی از آن‌ها پشتیبانی می‌کنند.',
    },
    label: 'Verified fact',
    source: SRC_BIO,
  },
  {
    id: 'ribosome-membrane',
    organelleId: 'ribosome',
    myth: {
      en: 'Ribosomes are membrane-bound organelles like mitochondria.',
      fa: 'ریبوزوم‌ها هم مانند میتوکندری اندامک‌های غشادار هستند.',
    },
    fact: {
      en: 'Ribosomes are complexes of RNA and protein with no surrounding membrane.',
      fa: 'ریبوزوم‌ها مجموعه‌ای از RNA و پروتئین‌اند و غشای پوششی ندارند.',
    },
    label: 'Verified fact',
    source: SRC_ALBERTS,
  },
  {
    id: 'dna-direct-protein',
    organelleId: 'ribosome',
    myth: {
      en: 'Ribosomes read DNA directly to build proteins.',
      fa: 'ریبوزوم‌ها برای ساختن پروتئین مستقیم DNA را می‌خوانند.',
    },
    fact: {
      en: 'Ribosomes read messenger RNA (mRNA) copied from DNA during transcription.',
      fa: 'ریبوزوم‌ها RNAی پیام‌رسان (mRNA) را می‌خوانند که هنگام رونویسی از DNA کپی شده است.',
    },
    label: 'Verified fact',
    source: SRC_ALBERTS,
  },
  {
    id: 'lysosome-energy',
    organelleId: 'lysosome',
    myth: {
      en: 'Lysosomes make most of the cell’s ATP energy.',
      fa: 'لیزوزوم‌ها بیشتر ATP سلول را می‌سازند.',
    },
    fact: {
      en: 'Lysosomes break down material with digestive enzymes; mitochondria make most ATP during respiration.',
      fa: 'لیزوزوم‌ها مواد را با آنزیم‌های گوارشی تجزیه می‌کنند؛ میتوکندری بیشتر ATP را در تنفس می‌سازد.',
    },
    label: 'Verified fact',
    source: SRC_ALBERTS,
  },
  {
    id: 'mutation-always-harmful',
    organelleId: 'nucleus',
    myth: {
      en: 'Every mutation is harmful.',
      fa: 'هر جهش زیان‌آور است.',
    },
    fact: {
      en: 'Mutations can be neutral, harmful or helpful depending on their effect; some do not change the protein at all (silent mutations).',
      fa: 'جهش‌ها بسته به اثرشان می‌توانند بی‌اثر، زیان‌آور یا سودمند باشند؛ برخی هیچ تغییری در پروتئین ایجاد نمی‌کنند (جهش خاموش).',
    },
    label: 'Verified fact',
    source: SRC_BIO,
  },
];
