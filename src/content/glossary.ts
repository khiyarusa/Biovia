/**
 * Hand-authored glossary terms with Persian/English definitions, examples and
 * sources. Sources: OpenStax Biology 2e, OpenStax Anatomy & Physiology 2e.
 */
export type Localized = { en: string; fa: string };

export interface GlossaryTerm {
  id: string;
  term: Localized;
  definition: Localized;
  example: Localized;
  source: string;
  label: 'Verified fact' | 'Simplification';
}

const BIO = 'OpenStax Biology 2e';
const ANA = 'OpenStax Anatomy & Physiology 2e';

export const GLOSSARY: GlossaryTerm[] = [
  {
    id: 'cell',
    term: { en: 'Cell', fa: 'سلول' },
    definition: {
      en: 'The smallest unit of life that can carry out all life processes.',
      fa: 'کوچک‌ترین واحد زندگی که می‌تواند همهٔ کارهای زیستی را انجام دهد.',
    },
    example: {
      en: 'A human body contains many trillions of cells [Estimate].',
      fa: 'بدن انسان هزاران میلیارد سلول دارد [تخمینی].',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'organelle',
    term: { en: 'Organelle', fa: 'اندامک' },
    definition: {
      en: 'A tiny structure inside a cell that does a special job.',
      fa: 'ساختار ریزی درون سلول که کار ویژه‌ای انجام می‌دهد.',
    },
    example: {
      en: 'The nucleus is an organelle that stores DNA.',
      fa: 'هسته اندامکی است که DNA را نگه می‌دارد.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'nucleus',
    term: { en: 'Nucleus', fa: 'هسته' },
    definition: {
      en: 'The organelle that holds most of a eukaryote cell’s DNA.',
      fa: 'اندامکی که بیشتر DNA سلول یوکاریوتی را در خود دارد.',
    },
    example: {
      en: 'Transcription happens inside the nucleus.',
      fa: 'رونویسی درون هسته رخ می‌دهد.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'mitochondrion',
    term: { en: 'Mitochondrion', fa: 'میتوکندری' },
    definition: {
      en: 'An organelle that releases energy from food during cellular respiration.',
      fa: 'اندامکی که در تنفس سلولی از غذا انرژی آزاد می‌کند.',
    },
    example: {
      en: 'Muscle cells need many mitochondria.',
      fa: 'سلول‌های ماهیچه به میتوکندری‌های زیادی نیاز دارند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'ribosome',
    term: { en: 'Ribosome', fa: 'ریبوزوم' },
    definition: {
      en: 'The structure that builds proteins by reading mRNA codons.',
      fa: 'ساختاری که با خواندن کدون‌های mRNA پروتئین می‌سازد.',
    },
    example: {
      en: 'Ribosomes read three bases at a time.',
      fa: 'ریبوزوم‌ها هر بار سه باز می‌خوانند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'membrane',
    term: { en: 'Cell membrane', fa: 'غشای سلولی' },
    definition: {
      en: 'A selective boundary that controls what enters and leaves a cell.',
      fa: 'مرز گزینشی که ورود و خروج مواد را کنترل می‌کند.',
    },
    example: {
      en: 'Diffusion moves oxygen across the membrane.',
      fa: 'انتشار اکسیژن را از غشا عبور می‌دهد.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'dna',
    term: { en: 'DNA', fa: 'DNA' },
    definition: {
      en: 'The double-stranded molecule that stores genetic instructions.',
      fa: 'مولکول دورشته‌ای که دستورهای ژنتیکی را ذخیره می‌کند.',
    },
    example: {
      en: 'A pairs with T and C pairs with G in DNA.',
      fa: 'در DNA، A با T و C با G جفت می‌شود.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'gene',
    term: { en: 'Gene', fa: 'ژن' },
    definition: {
      en: 'A DNA segment that carries instructions for a product or trait.',
      fa: 'بخشی از DNA که دستور یک فراورده یا صفت را دارد.',
    },
    example: {
      en: 'Alleles are versions of the same gene.',
      fa: 'الل‌ها نسخه‌های مختلف یک ژن‌اند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'chromosome',
    term: { en: 'Chromosome', fa: 'کروموزوم' },
    definition: {
      en: 'A packaged strand of DNA and proteins that carries genes.',
      fa: 'رشتهٔ بسته‌بندی‌شدهٔ DNA و پروتئین که ژن‌ها را حمل می‌کند.',
    },
    example: {
      en: 'Human body cells usually have 46 chromosomes.',
      fa: 'سلول‌های معمول انسان معمولاً ۴۶ کروموزوم دارند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'allele',
    term: { en: 'Allele', fa: 'الل' },
    definition: {
      en: 'One version of a gene, such as A or a.',
      fa: 'یک نسخه از یک ژن، مانند A یا a.',
    },
    example: {
      en: 'A heterozygous cell has two different alleles.',
      fa: 'سلول ناخالص دو الل متفاوت دارد.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'mutation',
    term: { en: 'Mutation', fa: 'جهش' },
    definition: { en: 'A change in the DNA sequence.', fa: 'تغییر در ترتیب DNA.' },
    example: {
      en: 'A silent mutation does not change the amino acid.',
      fa: 'جهش خاموش آمینواسید را تغییر نمی‌دهد.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'protein',
    term: { en: 'Protein', fa: 'پروتئین' },
    definition: {
      en: 'A chain of amino acids folded into a working shape.',
      fa: 'زنجیره‌ای از آمینواسیدها که به شکل کاری تاخورده است.',
    },
    example: { en: 'Enzymes and antibodies are proteins.', fa: 'آنزیم‌ها و پادتن‌ها پروتئین‌اند.' },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'enzyme',
    term: { en: 'Enzyme', fa: 'آنزیم' },
    definition: {
      en: 'A protein that speeds up a chemical reaction.',
      fa: 'پروتئینی که واکنش شیمیایی را تندتر می‌کند.',
    },
    example: {
      en: 'Digestive enzymes work best near their optimum pH.',
      fa: 'آنزیم‌های گوارشی نزدیک pH بهینه بهتر کار می‌کنند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'photosynthesis',
    term: { en: 'Photosynthesis', fa: 'فتوسنتز' },
    definition: {
      en: 'Using light energy to turn CO₂ and water into glucose and oxygen.',
      fa: 'استفاده از انرژی نور برای تبدیل CO₂ و آب به گلوکز و اکسیژن.',
    },
    example: { en: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.', fa: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.' },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'respiration',
    term: { en: 'Cellular respiration', fa: 'تنفس سلولی' },
    definition: {
      en: 'Releasing energy from glucose in cells, mostly in mitochondria.',
      fa: 'آزادکردن انرژی از گلوکز در سلول‌ها، بیشتر در میتوکندری.',
    },
    example: {
      en: 'Plants respire in darkness as well as light.',
      fa: 'گیاهان هم در تاریکی و هم در روشنایی تنفس می‌کنند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'stomata',
    term: { en: 'Stomata', fa: 'روزنه‌ها' },
    definition: {
      en: 'Pores on leaves that open and close to trade CO₂ for water loss.',
      fa: 'منفذهای برگ که برای گرفتن CO₂ و از دست دادن آب باز و بسته می‌شوند.',
    },
    example: {
      en: 'Guard cells close stomata in dry conditions.',
      fa: 'سلول‌های نگهبان در خشکی روزنه‌ها را می‌بندند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'transpiration',
    term: { en: 'Transpiration', fa: 'تعرق' },
    definition: {
      en: 'Water loss as vapour through leaf stomata.',
      fa: 'از دست رفتن آب به صورت بخار از روزنه‌های برگ.',
    },
    example: {
      en: 'Transpiration pulls water up through roots and stems.',
      fa: 'تعرق آب را از ریشه و ساقه بالا می‌کشد.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'diffusion',
    term: { en: 'Diffusion', fa: 'انتشار' },
    definition: {
      en: 'Movement of particles from higher to lower concentration.',
      fa: 'حرکت ذره‌ها از غلظت بیشتر به کمتر.',
    },
    example: {
      en: 'Oxygen diffuses into blood in the lungs.',
      fa: 'اکسیژن در شش‌ها به خون منتشر می‌شود.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'osmosis',
    term: { en: 'Osmosis', fa: 'اسمز' },
    definition: {
      en: 'Diffusion of water across a selectively permeable membrane.',
      fa: 'انتشار آب از غشای نیمه‌تراوا.',
    },
    example: {
      en: 'A cell shrinks in a hypertonic solution.',
      fa: 'سلول در محلول پرفشار اسمزی کوچک می‌شود.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'homeostasis',
    term: { en: 'Homeostasis', fa: 'هومئوستاز' },
    definition: {
      en: 'Keeping the body’s internal conditions near a steady set point.',
      fa: 'نگه‌داشتن شرایط درونی بدن نزدیک نقطهٔ تعادل.',
    },
    example: {
      en: 'Insulin helps keep blood glucose steady after a meal.',
      fa: 'انسولین به ثابت‌ماندن گلوکز خون پس از غذا کمک می‌کند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'hormone',
    term: { en: 'Hormone', fa: 'هورمون' },
    definition: {
      en: 'A chemical messenger released into blood by a gland.',
      fa: 'پیام‌رسان شیمیایی که غده آن را به خون می‌ریزد.',
    },
    example: { en: 'Insulin and glucagon are hormones.', fa: 'انسولین و گلوکاگون هورمون‌اند.' },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'neuron',
    term: { en: 'Neuron', fa: 'نورون' },
    definition: {
      en: 'A nerve cell that carries electrical and chemical signals.',
      fa: 'سلول عصبی که پیام‌های الکتریکی و شیمیایی را می‌برد.',
    },
    example: {
      en: 'Dendrites receive signals and the axon sends them onward.',
      fa: 'دندریت‌ها پیام می‌گیرند و آکسون آن را جلو می‌فرستد.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'reflex',
    term: { en: 'Reflex arc', fa: 'کمان بازتابی' },
    definition: {
      en: 'A fast automatic nerve path that bypasses conscious thought.',
      fa: 'مسیر عصبی سریع و خودکار که از فکر آگاهانه رد می‌شود.',
    },
    example: {
      en: 'Pulling your hand from a hot pan is a reflex.',
      fa: 'کشیدن دست از ظرف داغ یک بازتاب است.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'antibody',
    term: { en: 'Antibody', fa: 'پادتن' },
    definition: {
      en: 'An immune protein that binds a specific antigen.',
      fa: 'پروتئین ایمنی که به آنتی‌ژن ویژه‌ای می‌چسبد.',
    },
    example: {
      en: 'Antibodies help mark germs for immune cells.',
      fa: 'پادتن‌ها به علامت‌گذاری میکروب‌ها برای سلول‌های ایمنی کمک می‌کنند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'vaccine',
    term: { en: 'Vaccine', fa: 'واکسن' },
    definition: {
      en: 'A preparation that trains the immune system to recognise a pathogen.',
      fa: 'فراورده‌ای که دستگاه ایمنی را برای شناختن بیماری‌زا آموزش می‌دهد.',
    },
    example: {
      en: 'Vaccines contain antigens, not a full active infection.',
      fa: 'واکسن‌ها آنتی‌ژن دارند، نه عفونت فعال کامل.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'virus',
    term: { en: 'Virus', fa: 'ویروس' },
    definition: {
      en: 'Genetic material in a protein coat that must use a living host cell to copy itself.',
      fa: 'مادهٔ ژنتیکی در پوشش پروتئینی که برای کپی شدن به سلول زندهٔ میزبان نیاز دارد.',
    },
    example: { en: 'Antibiotics do not kill viruses.', fa: 'آنتی‌بیوتیک‌ها ویروس‌ها را نمی‌کشند.' },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'bacterium',
    term: { en: 'Bacterium', fa: 'باکتری' },
    definition: {
      en: 'A single-celled organism without a nucleus.',
      fa: 'جاندار تک‌سلولی بدون هسته.',
    },
    example: {
      en: 'Some bacteria are helpful in the gut microbiome.',
      fa: 'برخی باکتری‌ها در میکروبیوم روده سودمندند.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'fungus',
    term: { en: 'Fungus', fa: 'قارچ' },
    definition: {
      en: 'A eukaryote that absorbs nutrients and often grows as hyphae.',
      fa: 'یوکاریوتی که مواد مغذی را جذب می‌کند و اغلب به شکل ریسه رشد می‌کند.',
    },
    example: {
      en: 'Mushrooms are fungal fruiting bodies.',
      fa: 'کلاهک قارچ اندام باردهٔ قارچ است.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'ecosystem',
    term: { en: 'Ecosystem', fa: 'بوم‌سازگان' },
    definition: {
      en: 'Living organisms plus the physical environment they share.',
      fa: 'جانداران به‌همراه محیط فیزیکی مشترکشان.',
    },
    example: {
      en: 'A pond with its water, plants and animals is an ecosystem.',
      fa: 'برکه با آب، گیاهان و جانورانش یک بوم‌سازگان است.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'natural-selection',
    term: { en: 'Natural selection', fa: 'انتخاب طبیعی' },
    definition: {
      en: 'Differential survival and reproduction of heritable variants in an environment.',
      fa: 'بقا و تولیدمثل متفاوت گونه‌های وراثت‌پذیر در یک محیط.',
    },
    example: {
      en: 'A favoured allele rises in frequency across generations.',
      fa: 'فراوانی الل مطلوب در طول نسل‌ها بالا می‌رود.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'phylogeny',
    term: { en: 'Phylogeny', fa: 'فیلوژنی' },
    definition: {
      en: 'The evolutionary history and branching relationships among organisms.',
      fa: 'تاریخ تکاملی و روابط شاخه‌ای میان جانداران.',
    },
    example: {
      en: 'A tree of life shows shared ancestors.',
      fa: 'درخت زندگی نیاهای مشترک را نشان می‌دهد.',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'fossil',
    term: { en: 'Fossil', fa: 'سنگواره' },
    definition: {
      en: 'Preserved remains or traces of an ancient organism.',
      fa: 'بازمانده یا اثر حفظ‌شده از جاندار کهن.',
    },
    example: {
      en: 'Tiktaalik is a transitional fossil around 375 Ma [Estimate].',
      fa: 'تیکتالیک سنگوارهٔ گذار حدود ۳۷۵ میلیون سال پیش است [تخمینی].',
    },
    source: BIO,
    label: 'Verified fact',
  },
  {
    id: 'trophic-level',
    term: { en: 'Trophic level', fa: 'سطح غذایی' },
    definition: {
      en: 'A feeding position in a food web, such as producer or predator.',
      fa: 'جایگاه تغذیه در شبکهٔ غذایی، مانند تولیدکننده یا شکارچی.',
    },
    example: {
      en: 'About 10% of energy passes to the next trophic level [Simplification].',
      fa: 'حدود ۱۰٪ انرژی به سطح غذایی بعد می‌رسد [ساده‌سازی].',
    },
    source: BIO,
    label: 'Simplification',
  },
  {
    id: 'tissue',
    term: { en: 'Tissue', fa: 'بافت' },
    definition: {
      en: 'A group of similar cells working together on a shared job.',
      fa: 'گروهی از سلول‌های مشابه که با هم کاری مشترک انجام می‌دهند.',
    },
    example: {
      en: 'Muscle tissue contracts to move the body.',
      fa: 'بافت ماهیچه‌ای منقبض می‌شود تا بدن حرکت کند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'epithelium',
    term: { en: 'Epithelium', fa: 'بافت پوششی' },
    definition: {
      en: 'A tightly packed sheet of cells that covers surfaces and lines cavities.',
      fa: 'لایه‌ای از سلول‌های نزدیک به هم که سطح‌ها را می‌پوشاند و حفره‌ها را مفروش می‌کند.',
    },
    example: {
      en: 'The skin surface is covered by epithelium.',
      fa: 'سطح پوست با بافت پوششی پوشیده شده است.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'muscle-tissue',
    term: { en: 'Muscle tissue', fa: 'بافت ماهیچه‌ای' },
    definition: {
      en: 'Tissue made of contractile fibers that shorten to produce force.',
      fa: 'بافتی از فیبرهای انقباضی که برای تولید نیرو کوتاه می‌شوند.',
    },
    example: {
      en: 'Skeletal muscle tissue moves bones at joints.',
      fa: 'بافت ماهیچه‌ای اسکلتی استخوان‌ها را در مفصل‌ها حرکت می‌دهد.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'nerve-tissue',
    term: { en: 'Nerve tissue', fa: 'بافت عصبی' },
    definition: {
      en: 'Tissue of neurons and supporting cells that carries electrical signals.',
      fa: 'بافتی از نورون‌ها و سلول‌های پشتیبان که پیام‌های الکتریکی را می‌برد.',
    },
    example: {
      en: 'Nerve tissue in the brain processes signals from the senses.',
      fa: 'بافت عصبی مغز پیام‌های حس‌ها را پردازش می‌کند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'blood-tissue',
    term: { en: 'Blood tissue', fa: 'بافت خون' },
    definition: {
      en: 'A liquid tissue of cells and plasma that transports substances around the body.',
      fa: 'بافتی مایع از سلول‌ها و پلاسما که مواد را در بدن جابه‌جا می‌کند.',
    },
    example: {
      en: 'Red blood cells in blood tissue carry oxygen.',
      fa: 'گلبول‌های قرمز در بافت خون اکسیژن می‌برند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'bone-tissue',
    term: { en: 'Bone tissue', fa: 'بافت استخوان' },
    definition: {
      en: 'Hard living tissue with a mineral matrix and remodelling cells.',
      fa: 'بافت زندهٔ سختی با زمینهٔ معدنی و سلول‌هایی که آن را بازسازی می‌کنند.',
    },
    example: {
      en: 'Spongy bone tissue forms a lattice of trabeculae.',
      fa: 'بافت استخوان اسفنجی شبکه‌ای از ترابکول‌ها می‌سازد.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'codominance',
    term: { en: 'Codominance', fa: 'هم\u200cغلبی' },
    definition: {
      en: 'Both alleles show fully in the phenotype at the same time.',
      fa: 'هر دو الل هم\u200cزمان و به\u200cطور کامل در فنوتیپ ظاهر می\u200cشوند.',
    },
    example: {
      en: 'In AB blood type, both A and B markers are present.',
      fa: 'در گروه خونی AB هم نشانگر A و هم B دیده می\u200cشود.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'carrier',
    term: { en: 'Carrier', fa: 'حامل' },
    definition: {
      en: 'A person with one recessive allele for a condition who usually has no symptoms.',
      fa: 'فردی که یک الل مغلوب یک صفت را دارد و معمولاً نشانه\u200cای ندارد.',
    },
    example: {
      en: 'Two carrier parents can have an affected child.',
      fa: 'دو والد حامل می\u200cتوانند فرزند مبتلا داشته باشند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'action-potential',
    term: { en: 'Action potential', fa: 'پتانسیل عمل' },
    definition: {
      en: 'A brief electrical change across a neuron membrane that travels as a signal.',
      fa: 'تغییر الکتریکی کوتاه در غشای نورون که به\u200cصورت پیام منتشر می\u200cشود.',
    },
    example: {
      en: 'Myelin helps action potentials travel faster.',
      fa: 'میلین به سریع\u200cتر حرکت کردن پتانسیل عمل کمک می\u200cکند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'synapse',
    term: { en: 'Synapse', fa: 'سیناپس' },
    definition: {
      en: 'The junction where one neuron passes a signal to another cell.',
      fa: 'محل اتصالی که یک نورون پیام را به سلول دیگری می\u200cرساند.',
    },
    example: {
      en: 'Signals cross most synapses using chemical messengers.',
      fa: 'پیام\u200cها در بیشتر سیناپس\u200cها با پیام\u200cرسان\u200cهای شیمیایی عبور می\u200cکنند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'antibiotic-resistance',
    term: { en: 'Antibiotic resistance', fa: 'مقاومت آنتی\u200cبیوتیکی' },
    definition: {
      en: 'When bacteria survive and grow despite antibiotics that would normally stop them.',
      fa: 'وقتی باکتری\u200cها با وجود آنتی\u200cبیوتیکی که معمولاً جلوی آن\u200cها را می\u200cگیرد زنده می\u200cمانند و رشد می\u200cکنند.',
    },
    example: {
      en: 'Using antibiotics only when needed helps slow resistance.',
      fa: 'مصرف آنتی\u200cبیوتیک فقط هنگام نیاز به کند شدن مقاومت کمک می\u200cکند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'microbiome',
    term: { en: 'Microbiome', fa: 'میکروبیوم' },
    definition: {
      en: 'The community of microbes living in a particular place, such as the gut.',
      fa: 'جامعهٔ میکروب\u200cهایی که در جایی خاص مانند روده زندگی می\u200cکنند.',
    },
    example: {
      en: 'Gut microbiome members help break down some food.',
      fa: 'اعضای میکروبیوم روده به تجزیهٔ برخی غذاها کمک می\u200cکنند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'carrying-capacity',
    term: { en: 'Carrying capacity', fa: 'ظرفیت برد' },
    definition: {
      en: 'The largest population an environment can support with its resources.',
      fa: 'بزرگ\u200cترین جمعیتی که یک محیط با منابع خود می\u200cتواند نگه دارد.',
    },
    example: {
      en: 'Food and space set a habitat’s carrying capacity.',
      fa: 'غذا و فضا ظرفیت برد یک زیستگاه را تعیین می\u200cکنند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'biodiversity',
    term: { en: 'Biodiversity', fa: 'تنوع زیستی' },
    definition: {
      en: 'The variety of species and ecosystems in an area.',
      fa: 'گوناگونی گونه\u200cها و زیست\u200cبوم\u200cها در یک منطقه.',
    },
    example: {
      en: 'More diverse ecosystems often recover better from disturbance.',
      fa: 'زیست\u200cبوم\u200cهای متنوع\u200cتر اغلب بهتر از آشفتگی بازمی\u200cگردند.',
    },
    source: ANA,
    label: 'Simplification',
  },
  {
    id: 'common-ancestor',
    term: { en: 'Common ancestor', fa: 'نیای مشترک' },
    definition: {
      en: 'An earlier species from which two or more later lineages evolved.',
      fa: 'گونه\u200cای کهن\u200cتر که دو یا چند تبار بعدی از آن تکامل یافته\u200cاند.',
    },
    example: {
      en: 'Shared traits can hint at a common ancestor.',
      fa: 'صفت\u200cهای مشترک می\u200cتوانند به نیای مشترک اشاره کنند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'genetic-drift',
    term: { en: 'Genetic drift', fa: 'رانش ژنتیکی' },
    definition: {
      en: 'Random change in allele frequencies, especially strong in small populations.',
      fa: 'تغییر تصادفی بسامد الل\u200cها که به\u200cویژه در جمعیت\u200cهای کوچک اثر زیادی دارد.',
    },
    example: {
      en: 'A small population can lose an allele by chance.',
      fa: 'جمعیت کوچک می\u200cتواند یک الل را تصادفی از دست بدهد.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'chlorophyll',
    term: { en: 'Chlorophyll', fa: 'کلروفیل' },
    definition: {
      en: 'The green pigment that absorbs light energy for photosynthesis.',
      fa: 'رنگدانهٔ سبزی که انرژی نور را برای فتوسنتز جذب می\u200cکند.',
    },
    example: {
      en: 'Chlorophyll is mainly in chloroplasts of plant cells.',
      fa: 'کلروفیل عمدتاً در کلروپلاست\u200cهای سلول\u200cهای گیاهی است.',
    },
    source: ANA,
    label: 'Verified fact',
  },
  {
    id: 'pollination',
    term: { en: 'Pollination', fa: 'گرده\u200cافشانی' },
    definition: {
      en: 'The transfer of pollen from an anther to a stigma.',
      fa: 'انتقال گرده از بساک به کلاله.',
    },
    example: {
      en: 'Bees can carry pollen between flowers.',
      fa: 'زنبورها می\u200cتوانند گرده را میان گل\u200cها ببرند.',
    },
    source: ANA,
    label: 'Verified fact',
  },
];
