export type AtlasLayer = 'skeleton' | 'muscular' | 'organs' | 'skin';
export type BodySystem =
  'skeletal' | 'muscular' | 'cardiovascular' | 'respiratory' | 'digestive' | 'nervous' | 'urinary';
export const BODY_SYSTEMS: BodySystem[] = [
  'skeletal',
  'muscular',
  'cardiovascular',
  'respiratory',
  'digestive',
  'nervous',
  'urinary',
];
export type Difficulty = 'beginner' | 'school' | 'advanced';
export type AtlasLabel =
  | 'Verified fact'
  | 'Simplification'
  | 'Illustrative'
  | 'Estimate'
  | 'Not medical advice'
  | 'Planned';

export interface AtlasScene {
  geometry: 'sphere' | 'capsule' | 'box' | 'cylinder';
  position: [number, number, number];
  scale: [number, number, number];
  color: number;
  rotationZ?: number;
}

export interface AtlasItem {
  id: string;
  layer: AtlasLayer;
  systems: BodySystem[];
  plainName: { en: string; fa: string };
  scientificName: string;
  function: { en: string; fa: string; label: AtlasLabel; source: string };
  funFact: { en: string; fa: string };
  expert?: { en: string; fa: string; label: AtlasLabel; source: string };
  related: string[];
  difficulty: Difficulty;
  size?: { min: number; max: number; unit: string; label: AtlasLabel };
  scene?: AtlasScene;
}

const SOURCE_ANATOMY = 'OpenStax Anatomy & Physiology 2e (openstax.org)';
const SOURCE_MED = 'NIH MedlinePlus medical encyclopedia (medlineplus.gov)';
const SOURCE_KIDS = 'Nemours KidsHealth — How the Body Works';

export const ATLAS_ITEMS: AtlasItem[] = [
  {
    id: 'skin',
    layer: 'skin',
    systems: [],
    plainName: { en: 'Skin', fa: 'پوست' },
    scientificName: 'Integumentum commune',
    function: {
      en: 'Covers the body and helps protect it from germs, injury and water loss.',
      fa: 'بدن را می‌پوشاند و از آن در برابر میکروب‌ها، آسیب و از دست رفتن آب محافظت می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: { en: 'Skin is the body’s largest organ.', fa: 'پوست بزرگ‌ترین اندام بدن است.' },
    expert: {
      en: 'The skin has an outer epidermis and a thicker dermis containing blood vessels, nerves and glands. It helps control temperature and makes vitamin D with sunlight.',
      fa: 'پوست یک لایهٔ بیرونی به نام اپیدرم و لایهٔ ضخیم\u200cتر درم دارد که رگ\u200cها، اعصاب و غده\u200cها را در خود جای داده است. پوست به تنظیم دما کمک می\u200cکند و با نور خورشید ویتامین D می\u200cسازد.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['heart', 'skull'],
    difficulty: 'beginner',
    size: { min: 1.5, max: 2.0, unit: 'm²', label: 'Estimate' },
  },
  {
    id: 'skull',
    layer: 'skeleton',
    systems: ['skeletal'],
    plainName: { en: 'Skull', fa: 'جمجمه' },
    scientificName: 'Cranium',
    function: {
      en: 'Holds and protects the brain and shapes the face.',
      fa: 'مغز را نگه می‌دارد و محافظت می‌کند و شکل صورت را می‌سازد.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'The lower jaw is the only skull bone that moves a lot.',
      fa: 'آروارهٔ پایین تنها استخوان جمجمه است که زیاد حرکت می‌کند.',
    },
    expert: {
      en: 'The skull includes the cranium that surrounds the brain and the facial bones, including the movable lower jaw (mandible).',
      fa: 'جمجمه شامل کاسهٔ سر است که مغز را در بر می\u200cگیرد و استخوان\u200cهای صورت، از جمله آروارهٔ پایین متحرک (مندبول).',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['brain', 'spine'],
    difficulty: 'beginner',
    scene: {
      geometry: 'sphere',
      position: [0, 1.78, 0],
      scale: [0.27, 0.29, 0.27],
      color: 0xe8e2cf,
    },
  },
  {
    id: 'spine',
    layer: 'skeleton',
    systems: ['skeletal', 'nervous'],
    plainName: { en: 'Spine', fa: 'ستون مهره‌ها' },
    scientificName: 'Columna vertebralis',
    function: {
      en: 'Supports the body and protects the spinal cord.',
      fa: 'بدن را نگه می‌دارد و از نخاع محافظت می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'The spine is made of many small bones called vertebrae.',
      fa: 'ستون مهره‌ها از استخوان‌های کوچک بسیاری به نام مهره ساخته شده است.',
    },
    expert: {
      en: 'The spine is a column of vertebrae separated by discs. Its curves help balance the body, and the canal through the vertebrae protects the spinal cord.',
      fa: 'ستون مهره\u200cها ستونی از مهره\u200cها است که با دیسک\u200cها از هم جدا شده\u200cاند. خمیدگی\u200cهای آن به تعادل بدن کمک می\u200cکند و کانال میان مهره\u200cها از نخاع محافظت می\u200cکند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['skull', 'brain'],
    difficulty: 'beginner',
    scene: {
      geometry: 'cylinder',
      position: [0, 1.22, -0.14],
      scale: [0.09, 1.0, 0.09],
      color: 0xd9d2bd,
    },
  },
  {
    id: 'ribcage',
    layer: 'skeleton',
    systems: ['skeletal', 'respiratory'],
    plainName: { en: 'Ribcage', fa: 'قفسهٔ سینه' },
    scientificName: 'Cavea thoracis',
    function: {
      en: 'Forms a cage that protects the heart and lungs.',
      fa: 'قفسی می‌سازد که از قلب و شش‌ها محافظت می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'Ribs move a little as you breathe.',
      fa: 'دنده‌ها هنگام تنفس کمی حرکت می‌کنند.',
    },
    expert: {
      en: 'Ribs connect at the back to the thoracic vertebrae and in front mostly to the sternum by cartilage. They protect the heart and lungs and lift during breathing.',
      fa: 'دنده\u200cها در پشت به مهره\u200cهای سینه\u200cای و در جلو بیشتر با غضروف به جناغ می\u200cچسبند. از قلب و شش\u200cها محافظت می\u200cکنند و هنگام تنفس بالا می\u200cروند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['heart', 'lungs'],
    difficulty: 'beginner',
    scene: {
      geometry: 'cylinder',
      position: [0, 1.3, 0],
      scale: [0.36, 0.42, 0.25],
      color: 0xe8e2cf,
    },
  },
  {
    id: 'pelvis',
    layer: 'skeleton',
    systems: ['skeletal', 'urinary', 'digestive'],
    plainName: { en: 'Pelvis', fa: 'لگن' },
    scientificName: 'Pelvis',
    function: {
      en: 'Connects the spine to the legs and supports lower organs.',
      fa: 'ستون مهره‌ها را به پاها وصل می‌کند و از اندام‌های پایین شکم پشتیبانی می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'The pelvis is a ring of bones, not one bone.',
      fa: 'لگن یک حلقه از استخوان‌هاست، نه یک استخوان.',
    },
    expert: {
      en: 'The pelvis is a ring of bones linking the spine to the legs. It supports the lower trunk and protects organs such as the bladder.',
      fa: 'لگن حلقه\u200cای از استخوان\u200cها است که ستون مهره\u200cها را به پاها وصل می\u200cکند. تنهٔ پایینی را نگه می\u200cدارد و از اندام\u200cهایی مانند مثانه محافظت می\u200cکند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['spine', 'femur', 'kidneys'],
    difficulty: 'beginner',
    scene: { geometry: 'box', position: [0, 0.72, 0], scale: [0.42, 0.16, 0.26], color: 0xddd6c2 },
  },
  {
    id: 'femur',
    layer: 'skeleton',
    systems: ['skeletal'],
    plainName: { en: 'Thigh bone', fa: 'استخوان ران' },
    scientificName: 'Femur',
    function: {
      en: 'Carries weight from the hip to the knee.',
      fa: 'وزن را از لگن به زانو منتقل می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'The femur is the longest bone in a typical adult body.',
      fa: 'استخوان ران بلندترین استخوان بدن بزرگسال است.',
    },
    expert: {
      en: 'The femur is the thigh bone and the longest bone in the body. Its head fits into the hip socket and its lower end meets the tibia at the knee.',
      fa: 'استخوان ران بلندترین استخوان بدن است. سر آن در حفرهٔ لگن می\u200cنشیند و انتهای پایینی\u200cاش در زانو به درشت\u200cنی می\u200cرسد.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['pelvis'],
    difficulty: 'beginner',
    scene: {
      geometry: 'cylinder',
      position: [0.19, 0.4, 0],
      scale: [0.08, 0.75, 0.08],
      color: 0xe4ddc9,
    },
  },
  {
    id: 'humerus',
    layer: 'skeleton',
    systems: ['skeletal'],
    plainName: { en: 'Upper arm bone', fa: 'استخوان بازو' },
    scientificName: 'Humerus',
    function: {
      en: 'Connects the shoulder to the elbow.',
      fa: 'شانه را به آرنج وصل می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'Muscles pull on it to bend and straighten the elbow.',
      fa: 'ماهیچه‌ها آن را می‌کشند تا آرنج خم و راست شود.',
    },
    expert: {
      en: 'The humerus is the upper arm bone. It joins the shoulder blade at the shoulder and the radius and ulna at the elbow.',
      fa: 'استخوان بازو استخوان بالای بازو است. در شانه به کتف و در آرنج به زند زبرین و زیرین وصل می\u200cشود.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['biceps'],
    difficulty: 'school',
    scene: {
      geometry: 'cylinder',
      position: [0.54, 1.15, 0],
      scale: [0.06, 0.72, 0.06],
      color: 0xe4ddc9,
      rotationZ: -0.18,
    },
  },
  {
    id: 'pectorals',
    layer: 'muscular',
    systems: ['muscular'],
    plainName: { en: 'Chest muscles', fa: 'ماهیچه‌های سینه' },
    scientificName: 'Pectoralis major',
    function: {
      en: 'Help move the upper arms and pull them toward the chest.',
      fa: 'به حرکت بازوها کمک می‌کند و آن‌ها را به سمت سینه می‌کشد.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'These are the large fan-shaped muscles of the chest.',
      fa: 'این‌ها ماهیچه‌های بزرگ بادبزنی‌شکل سینه هستند.',
    },
    expert: {
      en: 'The pectoralis major is a broad chest muscle that moves the upper arm at the shoulder, for example when pushing or lifting the arm forward.',
      fa: 'ماهیچهٔ سینه\u200cای بزرگ ماهیچه\u200cای پهن در سینه است که بازو را در مفصل شانه حرکت می\u200cدهد؛ مثلاً هنگام هل دادن یا بالا بردن بازو به جلو.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['humerus'],
    difficulty: 'beginner',
    scene: {
      geometry: 'sphere',
      position: [0, 1.38, 0.24],
      scale: [0.32, 0.16, 0.08],
      color: 0xb8574f,
    },
  },
  {
    id: 'biceps',
    layer: 'muscular',
    systems: ['muscular'],
    plainName: { en: 'Biceps', fa: 'ماهیچهٔ دوسر بازو' },
    scientificName: 'Biceps brachii',
    function: {
      en: 'Bends the elbow and helps turn the forearm.',
      fa: 'آرنج را خم می‌کند و به چرخش ساعد کمک می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'Its name means “two heads” because it attaches at two places.',
      fa: 'نامش یعنی «دو سر» چون در دو نقطه می‌چسبد.',
    },
    expert: {
      en: 'The biceps brachii spans the shoulder and elbow. It bends the elbow and also helps rotate the forearm palm-up.',
      fa: 'ماهیچهٔ دوسر بازو از شانه تا آرنج کشیده شده است. آرنج را خم می\u200cکند و به چرخش ساعد به\u200cسمت کف دست رو به بالا کمک می\u200cکند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['humerus'],
    difficulty: 'beginner',
    scene: {
      geometry: 'capsule',
      position: [0.54, 1.22, 0.05],
      scale: [0.9, 0.55, 0.9],
      color: 0xc26a5e,
      rotationZ: -0.18,
    },
  },
  {
    id: 'abdominals',
    layer: 'muscular',
    systems: ['muscular', 'digestive'],
    plainName: { en: 'Abdominal muscles', fa: 'ماهیچه‌های شکم' },
    scientificName: 'Rectus abdominis',
    function: {
      en: 'Support the trunk and help bend it forward.',
      fa: 'تنه را نگه می‌دارند و به خم شدن به جلو کمک می‌کنند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'They help hold the abdominal organs in place.',
      fa: 'به نگه‌داشتن اندام‌های شکم در جای خود کمک می‌کنند.',
    },
    expert: {
      en: 'The abdominal wall muscles support the trunk, bend it forward and help raise pressure inside the abdomen during breathing out and coughing.',
      fa: 'ماهیچه\u200cهای دیوارهٔ شکم تنه را نگه می\u200cدارند، آن را به جلو خم می\u200cکنند و هنگام بازدم و سرفه به بالا بردن فشار درون شکم کمک می\u200cکنند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['stomach', 'intestines'],
    difficulty: 'beginner',
    scene: {
      geometry: 'box',
      position: [0, 1.05, 0.26],
      scale: [0.3, 0.34, 0.05],
      color: 0xc26a5e,
    },
  },
  {
    id: 'quadriceps',
    layer: 'muscular',
    systems: ['muscular'],
    plainName: { en: 'Thigh muscles', fa: 'ماهیچه‌های ران' },
    scientificName: 'Quadriceps femoris',
    function: {
      en: 'Straighten the knee and help lift the thigh.',
      fa: 'زانو را صاف می‌کنند و به بلند کردن ران کمک می‌کنند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'This group has four parts, which is what “quadriceps” means.',
      fa: 'این گروه چهار بخش دارد و معنی «کوادریسپس» همین است.',
    },
    expert: {
      en: 'The quadriceps is a group of four thigh muscles at the front. They straighten the knee and help stabilize the knee joint.',
      fa: 'ماهیچهٔ چهارسر گروهی از چهار ماهیچهٔ جلوی ران است. زانو را صاف می\u200cکنند و به پایداری مفصل زانو کمک می\u200cکنند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['femur'],
    difficulty: 'school',
    scene: {
      geometry: 'capsule',
      position: [0.19, 0.44, 0.06],
      scale: [1.1, 0.62, 1.1],
      color: 0xc26a5e,
    },
  },
  {
    id: 'brain',
    layer: 'organs',
    systems: ['nervous'],
    plainName: { en: 'Brain', fa: 'مغز' },
    scientificName: 'Encephalon',
    function: {
      en: 'Controls the body, thoughts and senses.',
      fa: 'بدن، اندیشه و حس‌ها را کنترل می‌کند.',
      label: 'Verified fact',
      source: SOURCE_MED,
    },
    funFact: {
      en: 'It uses about a fifth of the body’s resting energy.',
      fa: 'حدود یک‌پنجم انرژی بدن در حالت استراحت را مصرف می‌کند.',
    },
    expert: {
      en: 'Neurons communicate at junctions called synapses, mainly with chemical signals. The brain also has glial cells that support and insulate neurons.',
      fa: 'نورون‌ها در محل‌هایی به نام سیناپس، عمدتاً با پیام‌های شیمیایی، با هم ارتباط برقرار می‌کنند. مغز همچنین نوروگلیا دارد که از نورون‌ها پشتیبانی و عایق‌بندی می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['skull', 'spine'],
    difficulty: 'beginner',
    size: { min: 1.3, max: 1.5, unit: 'kg', label: 'Estimate' },
    scene: {
      geometry: 'sphere',
      position: [0, 1.78, 0.02],
      scale: [0.23, 0.21, 0.23],
      color: 0xc9a7e8,
    },
  },
  {
    id: 'heart',
    layer: 'organs',
    systems: ['cardiovascular'],
    plainName: { en: 'Heart', fa: 'قلب' },
    scientificName: 'Cor',
    function: {
      en: 'Pumps blood through the whole body.',
      fa: 'خون را در سراسر بدن پمپ می‌کند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    funFact: {
      en: 'A resting heart beats roughly 60 to 100 times a minute.',
      fa: 'قلب در حال استراحت حدود ۶۰ تا ۱۰۰ بار در دقیقه می‌تپد.',
    },
    expert: {
      en: 'The heart has four chambers. The right side pumps blood to the lungs and the left side pumps blood to the rest of the body; valves keep blood moving one way.',
      fa: 'قلب چهار حفره دارد. سمت راست خون را به شش‌ها و سمت چپ خون را به بقیهٔ بدن می‌فرستد؛ دریچه‌ها خون را در یک جهت نگه می‌دارند.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['lungs', 'ribcage'],
    difficulty: 'beginner',
    size: { min: 600, max: 1000, unit: 'cm³', label: 'Estimate' },
    scene: {
      geometry: 'sphere',
      position: [0.14, 1.24, 0.1],
      scale: [0.14, 0.18, 0.14],
      color: 0xd94b5b,
    },
  },
  {
    id: 'lungs',
    layer: 'organs',
    systems: ['respiratory'],
    plainName: { en: 'Lungs', fa: 'شش‌ها' },
    scientificName: 'Pulmones',
    function: {
      en: 'Takes in oxygen and lets carbon dioxide out.',
      fa: 'اکسیژن می‌گیرد و کربن‌دی‌اکسید را بیرون می‌دهد.',
      label: 'Verified fact',
      source: SOURCE_MED,
    },
    funFact: {
      en: 'The left lung is a little smaller to make room for the heart.',
      fa: 'شش چپ کمی کوچک‌تر است تا جای قلب باز شود.',
    },
    expert: {
      en: 'Hundreds of millions of tiny air sacs called alveoli give the lungs a huge surface for gas exchange with nearby capillaries. The exact count varies between people.',
      fa: 'صدها میلیون کیسهٔ هوایی کوچک به نام آلوئول سطح بسیار بزرگی برای تبادل گاز با مویرگ‌های اطراف فراهم می‌کند. تعداد دقیق در افراد مختلف متفاوت است.',
      label: 'Estimate',
      source: SOURCE_ANATOMY,
    },
    related: ['heart', 'ribcage'],
    difficulty: 'beginner',
    scene: {
      geometry: 'sphere',
      position: [-0.15, 1.3, -0.02],
      scale: [0.14, 0.24, 0.16],
      color: 0xf2a6b8,
    },
  },
  {
    id: 'liver',
    layer: 'organs',
    systems: ['digestive'],
    plainName: { en: 'Liver', fa: 'کبد' },
    scientificName: 'Hepar',
    function: {
      en: 'Processes nutrients and cleans the blood.',
      fa: 'مواد مغذی را پردازش و خون را پاک‌سازی می‌کند.',
      label: 'Verified fact',
      source: SOURCE_MED,
    },
    funFact: {
      en: 'It can break down many substances the body needs to remove.',
      fa: 'می‌تواند بسیاری از مواد لازم برای پاک‌سازی بدن را تجزیه کند.',
    },
    expert: {
      en: 'Liver cells are arranged in lobules that receive nutrient-rich blood from the digestive tract and process it before it returns to general circulation. This is a simplified picture of a complex organ.',
      fa: 'سلول‌های کبد در لوبول‌هایی چیده شده‌اند که خون غنی از مواد مغذی را از دستگاه گوارش می‌گیرند و پیش از بازگشت به گردش عمومی پردازش می‌کنند. این تصویری ساده‌شده از اندامی پیچیده است.',
      label: 'Simplification',
      source: SOURCE_ANATOMY,
    },
    related: ['stomach', 'intestines'],
    difficulty: 'beginner',
    scene: {
      geometry: 'sphere',
      position: [-0.12, 1.05, 0.08],
      scale: [0.2, 0.1, 0.14],
      color: 0x9a5b3b,
    },
  },
  {
    id: 'kidneys',
    layer: 'organs',
    systems: ['urinary'],
    plainName: { en: 'Kidneys', fa: 'کلیه‌ها' },
    scientificName: 'Renes',
    function: {
      en: 'Filter blood and make urine.',
      fa: 'خون را صاف می‌کنند و ادرار می‌سازند.',
      label: 'Verified fact',
      source: SOURCE_MED,
    },
    funFact: {
      en: 'Each kidney is about the size of a fist.',
      fa: 'هر کلیه حدود اندازهٔ یک مشت است.',
    },
    expert: {
      en: 'Each kidney contains roughly a million nephrons, tiny filtering units that clean blood and adjust water and salts. This number is an approximation.',
      fa: 'هر کلیه حدود یک میلیون نفرون دارد؛ واحدهای تصفیهٔ کوچکی که خون را پاک می‌کنند و آب و نمک‌ها را تنظیم می‌کنند. این عدد تقریبی است.',
      label: 'Estimate',
      source: SOURCE_ANATOMY,
    },
    related: ['pelvis'],
    difficulty: 'beginner',
    size: { min: 10, max: 12, unit: 'cm', label: 'Estimate' },
    scene: {
      geometry: 'sphere',
      position: [0, 0.9, -0.08],
      scale: [0.22, 0.09, 0.08],
      color: 0x8f4d7a,
    },
  },
  {
    id: 'stomach',
    layer: 'organs',
    systems: ['digestive'],
    plainName: { en: 'Stomach', fa: 'معده' },
    scientificName: 'Gaster',
    function: {
      en: 'Breaks food down with acid and enzymes.',
      fa: 'غذا را با اسید و آنزیم تجزیه می‌کند.',
      label: 'Verified fact',
      source: SOURCE_MED,
    },
    funFact: {
      en: 'Its lining makes a new layer of mucus to protect itself from acid.',
      fa: 'دیوارهٔ آن لایهٔ تازه‌ای از مخاط می‌سازد تا از خود در برابر اسید محافظت کند.',
    },
    expert: {
      en: 'The stomach is a muscular sac with an acidic lining. Its walls churn food into chyme and its lining renews itself to resist acid.',
      fa: 'معده کیسه\u200cای ماهیچه\u200cای با پوشش اسیدی است. دیوارهٔ آن غذا را به کیموس تبدیل می\u200cکند و پوشش آن برای مقاومت در برابر اسید بازسازی می\u200cشود.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['liver', 'intestines'],
    difficulty: 'beginner',
    scene: {
      geometry: 'sphere',
      position: [0.13, 0.92, 0.09],
      scale: [0.13, 0.13, 0.1],
      color: 0xe0a55a,
    },
  },
  {
    id: 'intestines',
    layer: 'organs',
    systems: ['digestive'],
    plainName: { en: 'Intestines', fa: 'روده‌ها' },
    scientificName: 'Intestinum tenue et crassum',
    function: {
      en: 'Absorbs nutrients and water from food.',
      fa: 'مواد مغذی و آب را از غذا جذب می‌کند.',
      label: 'Verified fact',
      source: SOURCE_KIDS,
    },
    funFact: {
      en: 'The small intestine is long and folded so more nutrients can be absorbed.',
      fa: 'رودهٔ باریک بلند و چین‌خورده است تا مواد مغذی بیشتری جذب شود.',
    },
    expert: {
      en: 'The small intestine absorbs most nutrients through folds and villi; the large intestine absorbs water and salts and forms stool.',
      fa: 'رودهٔ باریک بیشتر مواد مغذی را از طریق چین\u200cها و پرزها جذب می\u200cکند؛ رودهٔ بزرگ آب و نمک\u200cها را جذب و مدفوع را شکل می\u200cدهد.',
      label: 'Verified fact',
      source: SOURCE_ANATOMY,
    },
    related: ['stomach', 'liver'],
    difficulty: 'beginner',
    scene: {
      geometry: 'sphere',
      position: [0, 0.78, 0.08],
      scale: [0.24, 0.15, 0.13],
      color: 0xe9c19a,
    },
  },
];

export function atlasItemById(id: string): AtlasItem | undefined {
  return ATLAS_ITEMS.find((item) => item.id === id);
}
