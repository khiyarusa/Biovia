export type Localized = { en: string; fa: string };
export type MissionPathId = 'curious' | 'school' | 'deep';
export type ObjectiveKind = 'select-part' | 'run-sim' | 'answer';

export interface MissionCheck {
  question: Localized;
  options: Localized[];
  correctIndex: number;
}

export interface MissionObjective {
  id: string;
  kind: ObjectiveKind;
  target: string;
  label: Localized;
  check?: MissionCheck;
}

export interface Mission {
  id: string;
  path: MissionPathId;
  topic: string;
  title: Localized;
  goal: Localized;
  xp: number;
  hints: Localized[];
  objectives: MissionObjective[];
}

export interface MissionPath {
  id: MissionPathId;
  title: Localized;
  audience: Localized;
  summary: Localized;
  missionIds: string[];
}

const L = (en: string, fa: string): Localized => ({ en, fa });
const part = (id: string, target: string, en: string, fa: string): MissionObjective => ({
  id,
  kind: 'select-part',
  target,
  label: L(en, fa),
});
const sim = (id: string, target: string, en: string, fa: string): MissionObjective => ({
  id,
  kind: 'run-sim',
  target,
  label: L(en, fa),
});
const answer = (
  id: string,
  target: string,
  en: string,
  fa: string,
  question: [string, string],
  options: [string, string][],
  correctIndex: number,
): MissionObjective => ({
  id,
  kind: 'answer',
  target,
  label: L(en, fa),
  check: {
    question: L(...question),
    options: options.map((o) => L(...o)),
    correctIndex,
  },
});

export const MISSION_PATHS: MissionPath[] = [
  {
    id: 'curious',
    title: L('Curious Kid', 'کودک کنجکاو'),
    audience: L('Ages 9–12', '۹ تا ۱۲ سال'),
    summary: L(
      'Short, playful missions with one clear click each.',
      'مأموریت‌های کوتاه و بازیگوش با یک کار روشن در هر گام.',
    ),
    missionIds: [],
  },
  {
    id: 'school',
    title: L('School', 'مدرسه'),
    audience: L('Ages 13–18', '۱۳ تا ۱۸ سال'),
    summary: L(
      'Textbook-linked missions across body, cell, DNA and ecology.',
      'مأموریت‌های پیوسته به کتاب درسی در بدن، سلول، DNA و بوم‌شناسی.',
    ),
    missionIds: [],
  },
  {
    id: 'deep',
    title: L('Deep Diver', 'کاوشگر ژرف'),
    audience: L('Adults and advanced learners', 'بزرگسالان و یادگیرندگان پیشرفته'),
    summary: L(
      'Deeper models, trade-offs and evidence checks.',
      'مدل‌های عمیق‌تر، بده‌بستان‌ها و بررسی شواهد.',
    ),
    missionIds: [],
  },
];

const RAW: Mission[] = [
  // Curious Kid (10)
  {
    id: 'curious-heart',
    path: 'curious',
    topic: 'body',
    title: L('Find the heart', 'قلب را پیدا کن'),
    goal: L(
      'Tap the heart in the body atlas and hear what it does.',
      'در اطلس بدن روی قلب بزن و بشنو چه کار می‌کند.',
    ),
    xp: 10,
    hints: [
      L('Look in the chest, slightly to the left.', 'در قفسهٔ سینه، کمی متمایل به چپ نگاه کن.'),
      L('It sits between the lungs.', 'میان دو شش قرار دارد.'),
    ],
    objectives: [
      part('o1', 'heart', 'Select the heart in the body atlas', 'قلب را در اطلس بدن انتخاب کن'),
      sim('o2', 'heart-ecg', 'Run the heart rhythm demo', 'نمایش ضربان قلب را اجرا کن'),
    ],
  },
  {
    id: 'curious-lungs',
    path: 'curious',
    topic: 'body',
    title: L('Breathing helpers', 'کمک‌کننده‌های تنفس'),
    goal: L(
      'Find the lungs and run a breathing demo.',
      'شش‌ها را پیدا کن و نمایش تنفس را اجرا کن.',
    ),
    xp: 10,
    hints: [
      L('Two soft bags sit beside the heart.', 'دو کیسهٔ نرم کنار قلب هستند.'),
      L('They fill with air.', 'از هوا پر می‌شوند.'),
    ],
    objectives: [
      part('o1', 'lungs', 'Select the lungs', 'شش‌ها را انتخاب کن'),
      sim('o2', 'breathing-co2', 'Run the breathing CO₂ demo', 'نمایش CO₂ تنفس را اجرا کن'),
    ],
  },
  {
    id: 'curious-brain',
    path: 'curious',
    topic: 'body',
    title: L('Meet the brain', 'با مغز آشنا شو'),
    goal: L(
      'Select the brain and answer one quick check.',
      'مغز را انتخاب کن و یک پرسش کوتاه را پاسخ بده.',
    ),
    xp: 10,
    hints: [
      L('It lives inside the skull.', 'درون جمجمه قرار دارد.'),
      L('It controls thoughts and movement.', 'فکر و حرکت را کنترل می‌کند.'),
    ],
    objectives: [
      part('o1', 'brain', 'Select the brain', 'مغز را انتخاب کن'),
      answer(
        'o2',
        'answer-brain',
        'Answer the brain check',
        'پرسش مغز را پاسخ بده',
        ['What protects the brain?', 'چه چیزی از مغز محافظت می‌کند؟'],
        [
          ['Skull', 'جمجمه'],
          ['Femur', 'استخوان ران'],
          ['Liver', 'کبد'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'curious-cell',
    path: 'curious',
    topic: 'cell',
    title: L('Plant and animal cells', 'سلول گیاهی و جانوری'),
    goal: L(
      'Run the cell explorer and spot a chloroplast.',
      'کاوش سلول را اجرا کن و یک کلروپلاست پیدا کن.',
    ),
    xp: 10,
    hints: [
      L('Chloroplasts are green and capture light.', 'کلروپلاست‌ها سبزند و نور می‌گیرند.'),
      L('Animal cells do not have cell walls.', 'سلول‌های جانوری دیوارهٔ سلولی ندارند.'),
    ],
    objectives: [
      sim(
        'o1',
        'cell-explore',
        'Open a cell and pick an organelle',
        'یک سلول را باز کن و اندامک را برگزین',
      ),
    ],
  },
  {
    id: 'curious-micro',
    path: 'curious',
    topic: 'micro',
    title: L('Tiny bacteria', 'باکتری‌های ریز'),
    goal: L('Watch bacteria grow by binary fission.', 'رشد باکتری با شکافت دوتایی را تماشا کن.'),
    xp: 10,
    hints: [
      L('Find the Micro lab inside Explore.', 'آزمایشگاه میکروب را در کاوش پیدا کن.'),
      L('Doubling time controls the curve.', 'زمان دو برابر شدن منحنی را کنترل می‌کند.'),
    ],
    objectives: [
      sim('o1', 'micro-growth', 'Run the bacterial growth curve', 'منحنی رشد باکتری را اجرا کن'),
    ],
  },
  {
    id: 'curious-plant',
    path: 'curious',
    topic: 'plants',
    title: L('Make oxygen with leaves', 'با برگ‌ها اکسیژن بساز'),
    goal: L(
      'Run the photosynthesis lab and see oxygen output.',
      'آزمایشگاه فتوسنتز را اجرا کن و خروجی اکسیژن را ببین.',
    ),
    xp: 10,
    hints: [
      L('Plants need light, water and CO₂.', 'گیاهان به نور، آب و CO₂ نیاز دارند.'),
      L('In darkness they only respire.', 'در تاریکی فقط تنفس می‌کنند.'),
    ],
    objectives: [
      sim(
        'o1',
        'plant-photosynthesis',
        'Run the photosynthesis lab',
        'آزمایشگاه فتوسنتز را اجرا کن',
      ),
    ],
  },
  {
    id: 'curious-tree',
    path: 'curious',
    topic: 'evolution',
    title: L('Family tree of life', 'درخت خانوادهٔ زندگی'),
    goal: L(
      'Find two groups that share a common ancestor.',
      'دو گروه پیدا کن که نیای مشترک دارند.',
    ),
    xp: 10,
    hints: [
      L('Plants and animals are both eukaryotes.', 'گیاهان و جانوران هر دو یوکاریوت‌اند.'),
      L('Use the Tree of life tab.', 'از زبانهٔ درخت زندگی استفاده کن.'),
    ],
    objectives: [
      sim(
        'o1',
        'evolution-tree',
        'Pick two groups in the tree of life',
        'دو گروه را در درخت زندگی برگزین',
      ),
    ],
  },
  {
    id: 'curious-dna',
    path: 'curious',
    topic: 'dna',
    title: L('DNA is a recipe', 'DNA یک دستور پخت است'),
    goal: L(
      'Run transcription and see RNA made from DNA.',
      'رونویسی را اجرا کن و ساخت RNA از DNA را ببین.',
    ),
    xp: 10,
    hints: [
      L('Open DNA & protein in Explore.', 'در کاوش بخش DNA و پروتئین را باز کن.'),
      L('A pairs with T, C pairs with G.', 'A با T و C با G جفت می‌شود.'),
    ],
    objectives: [sim('o1', 'dna-transcribe', 'Run transcription', 'رونویسی را اجرا کن')],
  },
  {
    id: 'curious-stomata',
    path: 'curious',
    topic: 'plants',
    title: L('Leaf windows', 'پنجره‌های برگ'),
    goal: L('Open and close the leaf stomata.', 'روزنه‌های برگ را باز و بسته کن.'),
    xp: 10,
    hints: [
      L('More light opens guard cells.', 'نور بیشتر سلول‌های نگهبان را باز می‌کند.'),
      L('Dry conditions close them.', 'خشکی آن‌ها را می‌بندد.'),
    ],
    objectives: [
      sim('o1', 'plant-stomata', 'Open the leaf stomata simulator', 'شبیه‌ساز روزنهٔ برگ را باز کن'),
    ],
  },
  {
    id: 'curious-germs',
    path: 'curious',
    topic: 'micro',
    title: L('Hands and germs', 'دست‌ها و میکروب‌ها'),
    goal: L(
      'Watch how taking all doses changes bacteria in a toy model.',
      'در یک مدل اسباب‌بازی ببین مصرف کامل دوزها باکتری‌ها را چگونه تغییر می‌دهد.',
    ),
    xp: 10,
    hints: [
      L('Open the antibiotic resistance tab.', 'زبانهٔ مقاومت آنتی‌بیوتیکی را باز کن.'),
      L('This is not medical advice.', 'این توصیهٔ پزشکی نیست.'),
    ],
    objectives: [
      sim('o1', 'micro-resistance', 'Run the resistance simulator', 'شبیه‌ساز مقاومت را اجرا کن'),
    ],
  },

  // School (10)
  {
    id: 'school-heart',
    path: 'school',
    topic: 'physiology',
    title: L('Four chambers, one pump', 'چهار حفره، یک تلمبه'),
    goal: L(
      'Trace blood through the heart model and check the four chambers.',
      'خون را در مدل قلب دنبال کن و چهار حفره را بررسی کن.',
    ),
    xp: 20,
    hints: [
      L('The right side sends blood to the lungs.', 'سمت راست خون را به شش‌ها می‌فرستد.'),
      L('The left side sends it to the body.', 'سمت چپ آن را به بدن می‌فرستد.'),
    ],
    objectives: [
      part('o1', 'heart', 'Select the heart', 'قلب را انتخاب کن'),
      sim('o2', 'heart-ecg', 'Run the ECG demo', 'نمایش نوار قلب را اجرا کن'),
      answer(
        'o3',
        'answer-heart',
        'Answer the chamber check',
        'پرسش حفره‌ها را پاسخ بده',
        ['How many chambers does the human heart have?', 'قلب انسان چند حفره دارد؟'],
        [
          ['Two', 'دو'],
          ['Three', 'سه'],
          ['Four', 'چهار'],
        ],
        2,
      ),
    ],
  },
  {
    id: 'school-kidney',
    path: 'school',
    topic: 'physiology',
    title: L('Kidneys filter blood', 'کلیه‌ها خون را پالایش می‌کنند'),
    goal: L(
      'Find the kidneys and explain what they remove.',
      'کلیه‌ها را پیدا کن و توضیح بده چه چیزهایی را جدا می‌کنند.',
    ),
    xp: 20,
    hints: [
      L('They sit at the back of the abdomen.', 'در پشت شکم قرار دارند.'),
      L('They make urine from filtered blood.', 'از خون پالایش‌شده ادرار می‌سازند.'),
    ],
    objectives: [
      part('o1', 'kidneys', 'Select the kidneys', 'کلیه‌ها را انتخاب کن'),
      sim('o2', 'kidney-filter', 'Run the filter demo', 'نمایش پالایش را اجرا کن'),
    ],
  },
  {
    id: 'school-cell',
    path: 'school',
    topic: 'cell',
    title: L('Organelles and jobs', 'اندامک‌ها و کارها'),
    goal: L(
      'Compare plant and animal cells and name a shared organelle.',
      'سلول گیاهی و جانوری را مقایسه کن و یک اندامک مشترک را نام ببر.',
    ),
    xp: 20,
    hints: [
      L('Mitochondria release energy from food.', 'میتوکندری انرژی غذا را آزاد می‌کند.'),
      L('Ribosomes build proteins.', 'ریبوزوم‌ها پروتئین می‌سازند.'),
    ],
    objectives: [
      sim('o1', 'cell-explore', 'Inspect both cell types', 'هر دو نوع سلول را بررسی کن'),
      answer(
        'o2',
        'answer-cell',
        'Answer the organelle check',
        'پرسش اندامک را پاسخ بده',
        ['Which organelle builds proteins?', 'کدام اندامک پروتئین می‌سازد؟'],
        [
          ['Ribosome', 'ریبوزوم'],
          ['Lysosome', 'لیزوزوم'],
          ['Vacuole', 'واکوئل'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'school-dna',
    path: 'school',
    topic: 'dna',
    title: L('From gene to protein', 'از ژن تا پروتئین'),
    goal: L(
      'Transcribe a gene and translate the mRNA into amino acids.',
      'یک ژن را رونویسی کن و mRNA را به آمینواسیدها ترجمه کن.',
    ),
    xp: 25,
    hints: [
      L('Transcription happens in the nucleus.', 'رونویسی در هسته رخ می‌دهد.'),
      L('Ribosomes read codons three bases at a time.', 'ریبوزوم کدون‌ها را سه‌تایی می‌خواند.'),
    ],
    objectives: [
      sim('o1', 'dna-transcribe', 'Run transcription', 'رونویسی را اجرا کن'),
      sim('o2', 'dna-translate', 'Run translation', 'ترجمه را اجرا کن'),
    ],
  },
  {
    id: 'school-genetics',
    path: 'school',
    topic: 'genetics',
    title: L('Punnett predictions', 'پیش‌بینی با مربع پانت'),
    goal: L(
      'Cross a heterozygous pair and read the ratio.',
      'یک جفت ناخالص را آمیزش بده و نسبت را بخوان.',
    ),
    xp: 20,
    hints: [
      L('Aa × Aa gives 3:1 dominant to recessive.', 'Aa × Aa نسبت ۳ به ۱ غالب به مغلوب می‌دهد.'),
      L('Use the Punnett tab in Genetics.', 'از زبانهٔ پانت در ژنتیک استفاده کن.'),
    ],
    objectives: [
      sim('o1', 'genetics-punnett', 'Run a Punnett cross', 'آمیزش پانت را اجرا کن'),
      answer(
        'o2',
        'answer-genetics',
        'Answer the ratio check',
        'پرسش نسبت را پاسخ بده',
        [
          'Aa × Aa: what fraction shows the recessive trait?',
          'Aa × Aa: چه کسری صفت مغلوب را نشان می‌دهد؟',
        ],
        [
          ['1/4', '۱/۴'],
          ['1/2', '۱/۲'],
          ['3/4', '۳/۴'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'school-ecology',
    path: 'school',
    topic: 'ecology',
    title: L('Energy pyramid', 'هرم انرژی'),
    goal: L(
      'Build a valid food web and read the 10% rule.',
      'یک شبکهٔ غذایی معتبر بساز و قانون ۱۰٪ را بخوان.',
    ),
    xp: 20,
    hints: [
      L('Every web needs a producer.', 'هر شبکه به یک تولیدکننده نیاز دارد.'),
      L('Only about 10% moves to the next level.', 'فقط حدود ۱۰٪ به سطح بعد می‌رسد.'),
    ],
    objectives: [
      sim('o1', 'ecology-logistic', 'Run a population simulation', 'شبیه‌سازی جمعیت را اجرا کن'),
      answer(
        'o2',
        'answer-ecology',
        'Answer the energy check',
        'پرسش انرژی را پاسخ بده',
        [
          'Roughly how much energy passes to the next trophic level?',
          'حدوداً چه مقدار انرژی به سطح غذایی بعد می‌رسد؟',
        ],
        [
          ['10%', '۱۰٪'],
          ['50%', '۵۰٪'],
          ['90%', '۹۰٪'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'school-photo',
    path: 'school',
    topic: 'plants',
    title: L('Limiting factors', 'عامل‌های محدودکننده'),
    goal: L(
      'Make water the limiting factor in the photosynthesis lab.',
      'در آزمایشگاه فتوسنتز آب را عامل محدودکننده کن.',
    ),
    xp: 20,
    hints: [
      L(
        'Lower one resource while the others stay high.',
        'یک منبع را کم کن و بقیه را بالا نگه دار.',
      ),
      L('The lowest factor caps the rate.', 'پایین‌ترین عامل آهنگ را محدود می‌کند.'),
    ],
    objectives: [
      sim(
        'o1',
        'plant-photosynthesis',
        'Explore the photosynthesis lab',
        'آزمایشگاه فتوسنتز را کاوش کن',
      ),
    ],
  },
  {
    id: 'school-evolution',
    path: 'school',
    topic: 'evolution',
    title: L('Selection in action', 'انتخاب در عمل'),
    goal: L(
      'Run selection for 50 generations and explain the shift.',
      'انتخاب را برای ۵۰ نسل اجرا کن و جابه‌جایی را توضیح بده.',
    ),
    xp: 25,
    hints: [
      L(
        'Heritability controls how fast the mean shifts.',
        'وراثت‌پذیری سرعت جابه‌جایی میانگین را کنترل می‌کند.',
      ),
      L('Drift is stronger in small populations.', 'رانش در جمعیت‌های کوچک قوی‌تر است.'),
    ],
    objectives: [
      sim('o1', 'evolution-selection', 'Run the selection simulator', 'شبیه‌ساز انتخاب را اجرا کن'),
      answer(
        'o2',
        'answer-evolution',
        'Answer the selection check',
        'پرسش انتخاب را پاسخ بده',
        ['What happens to a favoured allele under selection?', 'الل مطلوب زیر انتخاب چه می‌شود؟'],
        [
          ['Its frequency rises', 'فراوانی‌اش بالا می‌رود'],
          ['It disappears immediately', 'فوراً ناپدید می‌شود'],
          ['Nothing changes', 'هیچ چیز عوض نمی‌شود'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'school-micro',
    path: 'school',
    topic: 'micro',
    title: L('Virus or cell?', 'ویروس یا سلول؟'),
    goal: L(
      'Step through the virus cycle and compare it with a cell.',
      'چرخهٔ ویروس را گام‌به‌گام ببین و با سلول مقایسه کن.',
    ),
    xp: 20,
    hints: [
      L(
        'Viruses need a living host to replicate.',
        'ویروس‌ها برای تکثیر به میزبان زنده نیاز دارند.',
      ),
      L('Antibiotics do not kill viruses.', 'آنتی‌بیوتیک‌ها ویروس‌ها را نمی‌کشند.'),
    ],
    objectives: [
      sim('o1', 'micro-virus', 'Complete the virus cycle', 'چرخهٔ ویروس را کامل کن'),
      answer(
        'o2',
        'answer-micro',
        'Answer the virus check',
        'پرسش ویروس را پاسخ بده',
        ['Can antibiotics kill viruses?', 'آیا آنتی‌بیوتیک‌ها ویروس‌ها را می‌کشند؟'],
        [
          ['Yes', 'بله'],
          ['No', 'خیر'],
        ],
        1,
      ),
    ],
  },
  {
    id: 'school-seasons',
    path: 'school',
    topic: 'plants',
    title: L('Why leaves fall', 'چرا برگ‌ها می‌ریزند'),
    goal: L(
      'Set short cold days and see the deciduous tree drop leaves.',
      'روزهای کوتاه و سرد را تنظیم کن و ریزش برگ درخت را ببین.',
    ),
    xp: 20,
    hints: [
      L('Winter has short days and low temperature.', 'زمستان روزهای کوتاه و دمای پایین دارد.'),
      L('Less light and cold slow growth.', 'نور کم و سرما رشد را کند می‌کند.'),
    ],
    objectives: [sim('o1', 'plant-seasons', 'Change the season', 'فصل را تغییر بده')],
  },

  // Deep Diver (10)
  {
    id: 'deep-drift',
    path: 'deep',
    topic: 'evolution',
    title: L('Drift versus selection', 'رانش در برابر انتخاب'),
    goal: L(
      'Compare small and large populations with selection off.',
      'جمعیت کوچک و بزرگ را با انتخاب خاموش مقایسه کن.',
    ),
    xp: 30,
    hints: [
      L(
        'Sampling error is larger with fewer individuals.',
        'خطای نمونه‌برداری با افراد کمتر بزرگ‌تر است.',
      ),
      L('Drift is random, selection is directional.', 'رانش تصادفی و انتخاب جهت‌دار است.'),
    ],
    objectives: [
      sim('o1', 'evolution-selection', 'Run the selection simulator', 'شبیه‌ساز انتخاب را اجرا کن'),
      answer(
        'o2',
        'answer-drift',
        'Answer the drift check',
        'پرسش رانش را پاسخ بده',
        ['Where is genetic drift strongest?', 'رانش ژنی در کجا قوی‌تر است؟'],
        [
          ['Small populations', 'جمعیت‌های کوچک'],
          ['Large populations', 'جمعیت‌های بزرگ'],
          ['Only in fossils', 'فقط در سنگواره‌ها'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'deep-speciation',
    path: 'deep',
    topic: 'evolution',
    title: L('Isolation and divergence', 'جدایی و واگرایی'),
    goal: L(
      'Step divergence with isolation on, then test gene flow.',
      'واگرایی را با جدایی روشن پیش ببر، سپس جریان ژنی را بیازما.',
    ),
    xp: 30,
    hints: [
      L('Isolation lets populations diverge.', 'جدایی اجازه می‌دهد جمعیت‌ها واگرا شوند.'),
      L(
        'Migration pulls allele frequencies together.',
        'مهاجرت فراوانی الل‌ها را به هم نزدیک می‌کند.',
      ),
    ],
    objectives: [
      sim(
        'o1',
        'evolution-speciation',
        'Run the speciation toy',
        'اسباب‌بازی گونه‌زایی را اجرا کن',
      ),
    ],
  },
  {
    id: 'deep-resistance',
    path: 'deep',
    topic: 'micro',
    title: L('Resistance trade-offs', 'بده‌بستان مقاومت'),
    goal: L(
      'Run the resistance model with and without drug selection.',
      'مدل مقاومت را با و بدون انتخاب دارویی اجرا کن.',
    ),
    xp: 30,
    hints: [
      L('Without the drug, resistance has a fitness cost.', 'بدون دارو، مقاومت هزینهٔ برازش دارد.'),
      L('Adherence changes the burden and selection.', 'پایبندی بار و انتخاب را تغییر می‌دهد.'),
    ],
    objectives: [
      sim('o1', 'micro-resistance', 'Run the resistance simulator', 'شبیه‌ساز مقاومت را اجرا کن'),
      answer(
        'o2',
        'answer-resistance',
        'Answer the resistance check',
        'پرسش مقاومت را پاسخ بده',
        [
          'Why can resistant bacteria fall without antibiotics?',
          'چرا باکتری‌های مقاوم بدون آنتی‌بیوتیک کم می‌شوند؟',
        ],
        [
          ['They pay a fitness cost', 'هزینهٔ برازش می‌پردازند'],
          ['They turn into viruses', 'به ویروس تبدیل می‌شوند'],
          ['They stop dividing forever', 'برای همیشه تقسیم را متوقف می‌کنند'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'deep-photo',
    path: 'deep',
    topic: 'plants',
    title: L('Light response saturation', 'اشباع پاسخ به نور'),
    goal: L(
      'Explain why extra light stops raising the rate after saturation.',
      'توضیح بده چرا نور اضافه پس از اشباع آهنگ را بالا نمی‌برد.',
    ),
    xp: 30,
    hints: [
      L('Another factor becomes limiting.', 'عامل دیگری محدودکننده می‌شود.'),
      L(
        'Curve flattens when the enzyme system saturates.',
        'وقتی سامانهٔ آنزیمی اشباع شود منحنی صاف می‌شود.',
      ),
    ],
    objectives: [
      sim(
        'o1',
        'plant-photosynthesis',
        'Run the photosynthesis lab',
        'آزمایشگاه فتوسنتز را اجرا کن',
      ),
      answer(
        'o2',
        'answer-photo',
        'Answer the limiting-factor check',
        'پرسش عامل محدودکننده را پاسخ بده',
        [
          'When the response curve flattens, what changed?',
          'وقتی منحنی پاسخ صاف می‌شود چه تغییر کرده است؟',
        ],
        [
          ['A different factor limits the rate', 'عامل دیگری آهنگ را محدود می‌کند'],
          ['Plants stop respiring', 'گیاهان تنفس را متوقف می‌کنند'],
          ['Water becomes infinite', 'آب بی‌نهایت می‌شود'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'deep-heart',
    path: 'deep',
    topic: 'physiology',
    title: L('Flow and pressure', 'جریان و فشار'),
    goal: L(
      'Relate vessel narrowing to flow in the heart lab and read the pressure explainer.',
      'در آزمایشگاه قلب باریک‌شدن رگ را به جریان ربط بده و توضیح فشار را بخوان.',
    ),
    xp: 30,
    hints: [
      L('Narrower vessels increase resistance.', 'رگ باریک‌تر مقاومت را بیشتر می‌کند.'),
      L('This is education, not diagnosis.', 'این آموزش است، نه تشخیص.'),
    ],
    objectives: [
      sim('o1', 'heart-stenosis', 'Explore the flow toy', 'اسباب‌بازی جریان را کاوش کن'),
      answer(
        'o2',
        'answer-flow',
        'Answer the flow check',
        'پرسش جریان را پاسخ بده',
        [
          'Narrowing an artery mostly increases what?',
          'باریک‌شدن سرخرگ بیشتر چه چیزی را افزایش می‌دهد؟',
        ],
        [
          ['Resistance to flow', 'مقاومت جریان'],
          ['Blood oxygen forever', 'اکسیژن خون برای همیشه'],
          ['Heart valve count', 'شمار دریچه‌های قلب'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'deep-brain',
    path: 'deep',
    topic: 'physiology',
    title: L('Caffeine and synapses', 'کافئین و سیناپس‌ها'),
    goal: L(
      'Use the neuron lab to explain why caffeine makes people feel alert.',
      'از آزمایشگاه نورون استفاده کن و توضیح بده چرا کافئین بیداری می‌آورد.',
    ),
    xp: 30,
    hints: [
      L(
        'Caffeine blocks adenosine receptors in this teaching model.',
        'کافئین در این مدل آموزشی گیرنده‌های آدنوزین را می‌بندد.',
      ),
      L('It is not a dose recommendation.', 'این توصیهٔ دوز نیست.'),
    ],
    objectives: [
      sim('o1', 'neuron-caffeine', 'Run the neuron demo', 'نمایش نورون را اجرا کن'),
      answer(
        'o2',
        'answer-caffeine',
        'Answer the caffeine check',
        'پرسش کافئین را پاسخ بده',
        [
          'What does caffeine block in this teaching model?',
          'کافئین در این مدل آموزشی چه چیزی را می‌بندد؟',
        ],
        [
          ['Adenosine receptors', 'گیرنده‌های آدنوزین'],
          ['Red blood cells', 'گویچه‌های سرخ'],
          ['Ribosomes', 'ریبوزوم‌ها'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'deep-dna',
    path: 'deep',
    topic: 'dna',
    title: L('Mutations and protein shape', 'جهش و شکل پروتئین'),
    goal: L(
      'Use the DNA mutation lab to see how a base change can alter an amino acid.',
      'از آزمایشگاه جهش DNA استفاده کن و ببین تغییر یک باز چگونه آمینواسید را عوض می‌کند.',
    ),
    xp: 30,
    hints: [
      L('Some changes are silent.', 'برخی تغییرها خاموش‌اند.'),
      L(
        'A codon change can change the amino acid sequence.',
        'تغییر کدون می‌تواند ترتیب آمینواسیدها را عوض کند.',
      ),
    ],
    objectives: [
      sim('o1', 'dna-mutation', 'Run the mutation lab', 'آزمایشگاه جهش را اجرا کن'),
      answer(
        'o2',
        'answer-mutation',
        'Answer the mutation check',
        'پرسش جهش را پاسخ بده',
        ['What is a silent mutation?', 'جهش خاموش چیست؟'],
        [
          ['A base change with no amino acid change', 'تغییر باز بدون تغییر آمینواسید'],
          ['Deleting a whole chromosome', 'حذف کل کروموزوم'],
          ['A type of virus', 'نوعی ویروس'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'deep-ecology',
    path: 'deep',
    topic: 'ecology',
    title: L('Diversity and stability', 'تنوع و پایداری'),
    goal: L(
      'Relate an even species balance to a higher Shannon index.',
      'تعادل یکنواخت گونه‌ها را به شاخص شانون بالاتر ربط بده.',
    ),
    xp: 30,
    hints: [
      L('Even shares raise the Shannon index.', 'سهم‌های یکنواخت شاخص شانون را بالا می‌برند.'),
      L(
        'The health score is a simplified teaching metric.',
        'امتیاز سلامت یک معیار آموزشی ساده‌شده است.',
      ),
    ],
    objectives: [
      sim(
        'o1',
        'ecology-climate',
        'Explore the climate and biodiversity tab',
        'زبانهٔ اقلیم و تنوع زیستی را کاوش کن',
      ),
      answer(
        'o2',
        'answer-diversity',
        'Answer the diversity check',
        'پرسش تنوع را پاسخ بده',
        [
          'Which shares give the highest Shannon diversity?',
          'کدام سهم‌ها بیشترین تنوع شانون را می‌دهند؟',
        ],
        [
          ['Even shares', 'سهم‌های یکنواخت'],
          ['One species at 100%', 'یک گونه با ۱۰۰٪'],
          ['Only two equal species', 'فقط دو گونهٔ مساوی'],
        ],
        0,
      ),
    ],
  },
  {
    id: 'deep-fungi',
    path: 'deep',
    topic: 'micro',
    title: L('Fungal networks', 'شبکه‌های قارچی'),
    goal: L(
      'Grow hyphae, decompose litter and connect fungi to nutrient cycling.',
      'ریسه را رشد بده، برگ‌ریزه را تجزیه کن و قارچ‌ها را به چرخهٔ مواد مغذی وصل کن.',
    ),
    xp: 30,
    hints: [
      L('Hyphae branch by tip growth.', 'ریسه‌ها با رشد نوک شاخه می‌زنند.'),
      L('Decomposers recycle nutrients.', 'تجزیه‌کننده‌ها مواد مغذی را بازیافت می‌کنند.'),
    ],
    objectives: [sim('o1', 'micro-fungi', 'Grow a hyphae network', 'شبکهٔ ریسه را رشد بده')],
  },
  {
    id: 'deep-systems',
    path: 'deep',
    topic: 'physiology',
    title: L('Homeostasis feedback loops', 'حلقه‌های بازخورد هومئوستاز'),
    goal: L(
      'Run the glucose-insulin loop and identify the negative feedback.',
      'حلقهٔ گلوکز-انسولین را اجرا کن و بازخورد منفی را شناسایی کن.',
    ),
    xp: 30,
    hints: [
      L('Insulin lowers blood glucose.', 'انسولین گلوکز خون را پایین می‌آورد.'),
      L('Negative feedback opposes the change.', 'بازخورد منفی با تغییر مخالفت می‌کند.'),
    ],
    objectives: [
      sim('o1', 'endocrine-glucose', 'Run the glucose loop', 'حلقهٔ گلوکز را اجرا کن'),
      answer(
        'o2',
        'answer-homeostasis',
        'Answer the feedback check',
        'پرسش بازخورد را پاسخ بده',
        [
          'A loop that opposes a change is called what?',
          'حلقه‌ای که با تغییر مخالفت می‌کند چه نام دارد؟',
        ],
        [
          ['Negative feedback', 'بازخورد منفی'],
          ['Positive feedback', 'بازخورد مثبت'],
          ['Random drift', 'رانش تصادفی'],
        ],
        0,
      ),
    ],
  },
];

for (const mission of RAW) {
  const path = MISSION_PATHS.find((p) => p.id === mission.path);
  path?.missionIds.push(mission.id);
}

export const MISSIONS: Mission[] = RAW;
export const KNOWN_PART_TARGETS = [
  'skin',
  'skull',
  'spine',
  'ribcage',
  'pelvis',
  'femur',
  'humerus',
  'pectorals',
  'biceps',
  'abdominals',
  'quadriceps',
  'brain',
  'heart',
  'lungs',
  'liver',
  'kidneys',
  'stomach',
  'intestines',
] as const;
export const KNOWN_SIM_TARGETS = [
  'heart-ecg',
  'breathing-co2',
  'cell-explore',
  'micro-growth',
  'plant-photosynthesis',
  'evolution-tree',
  'dna-transcribe',
  'plant-stomata',
  'micro-resistance',
  'kidney-filter',
  'dna-translate',
  'genetics-punnett',
  'ecology-logistic',
  'evolution-selection',
  'micro-virus',
  'plant-seasons',
  'evolution-speciation',
  'heart-stenosis',
  'neuron-caffeine',
  'dna-mutation',
  'ecology-climate',
  'micro-fungi',
  'endocrine-glucose',
] as const;
