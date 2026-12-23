export interface TourStep {
  entityId: string;
  title: { en: string; fa: string };
  body: { en: string; fa: string };
  label: 'Verified fact' | 'Simplification' | 'Illustrative';
  source: string;
}
export interface GuidedTour {
  id: string;
  title: { en: string; fa: string };
  summary: { en: string; fa: string };
  steps: TourStep[];
}

const SRC = 'OpenStax Anatomy & Physiology 2e';

export const GUIDED_TOURS: GuidedTour[] = [
  {
    id: 'heart-journey',
    title: { en: 'Heart Journey', fa: 'سفر قلب' },
    summary: {
      en: 'Follow one loop of blood through the heart and lungs.',
      fa: 'یک دور خون را در قلب و شش‌ها دنبال کن.',
    },
    steps: [
      {
        entityId: 'heart',
        title: { en: 'The pump', fa: 'تلمبه' },
        body: {
          en: 'The heart has four chambers. The right side sends blood to the lungs; the left side sends it to the body.',
          fa: 'قلب چهار حفره دارد. نیمهٔ راست خون را به شش‌ها و نیمهٔ چپ آن را به بدن می‌فرستد.',
        },
        label: 'Verified fact',
        source: SRC,
      },
      {
        entityId: 'lungs',
        title: { en: 'Pick up oxygen', fa: 'اکسیژن بگیر' },
        body: {
          en: 'In the lungs, blood picks up oxygen and drops off carbon dioxide.',
          fa: 'در شش‌ها، خون اکسیژن می‌گیرد و کربن‌دی‌اکسید را می‌گذارد.',
        },
        label: 'Verified fact',
        source: SRC,
      },
      {
        entityId: 'ribcage',
        title: { en: 'A bony shield', fa: 'سپر استخوانی' },
        body: {
          en: 'The ribcage surrounds and protects the heart and lungs.',
          fa: 'قفسهٔ سینه قلب و شش‌ها را در بر می‌گیرد و محافظت می‌کند.',
        },
        label: 'Verified fact',
        source: SRC,
      },
      {
        entityId: 'heart',
        title: { en: 'Back to the body', fa: 'بازگشت به بدن' },
        body: {
          en: 'Oxygen-rich blood returns to the left side of the heart and is pumped out to the rest of the body.',
          fa: 'خون پراکسیژن به نیمهٔ چپ قلب برمی‌گردد و به بقیهٔ بدن پمپ می‌شود.',
        },
        label: 'Simplification',
        source: SRC,
      },
    ],
  },
  {
    id: 'breath-path',
    title: { en: 'Breath Path', fa: 'مسیر نفس' },
    summary: {
      en: 'See how ribs and lungs move air and hand oxygen to blood.',
      fa: 'ببین دنده‌ها و شش‌ها چگونه هوا را جابه‌جا و اکسیژن را به خون می‌دهند.',
    },
    steps: [
      {
        entityId: 'ribcage',
        title: { en: 'Make room', fa: 'جا باز کن' },
        body: {
          en: 'Muscles lift the ribs when you breathe in, making the chest larger.',
          fa: 'هنگام دم، ماهیچه‌ها دنده‌ها را بالا می‌برند و سینه بزرگ‌تر می‌شود.',
        },
        label: 'Verified fact',
        source: SRC,
      },
      {
        entityId: 'lungs',
        title: { en: 'Air reaches the alveoli', fa: 'هوا به کیسه‌ها می‌رسد' },
        body: {
          en: 'Air travels down the airways to tiny air sacs called alveoli, where gas exchange happens.',
          fa: 'هوا از راه airways به کیسه‌های هوایی ریز به نام آلوئول می‌رسد و تبادل گاز آنجا رخ می‌دهد.',
        },
        label: 'Simplification',
        source: SRC,
      },
      {
        entityId: 'heart',
        title: { en: 'Oxygen joins the blood', fa: 'اکسیژن به خون می‌پیوندد' },
        body: {
          en: 'Oxygen crosses into the blood and the heart pumps that blood around the body.',
          fa: 'اکسیژن وارد خون می‌شود و قلب آن خون را در بدن پمپ می‌کند.',
        },
        label: 'Verified fact',
        source: SRC,
      },
    ],
  },
  {
    id: 'digestion-trip',
    title: { en: 'Digestion Trip', fa: 'سفر گوارش' },
    summary: {
      en: 'Follow food from the stomach to nutrient absorption.',
      fa: 'غذا را از معده تا جذب مواد مغذی دنبال کن.',
    },
    steps: [
      {
        entityId: 'abdominals',
        title: { en: 'The abdominal wall', fa: 'دیوارهٔ شکم' },
        body: {
          en: 'Abdominal muscles support the belly and help hold the organs in place.',
          fa: 'ماهیچه‌های شکم از شکم پشتیبانی می‌کنند و اندام‌ها را در جای خود نگه می‌دارند.',
        },
        label: 'Verified fact',
        source: SRC,
      },
      {
        entityId: 'stomach',
        title: { en: 'Acid and churning', fa: 'اسید و هم‌زدن' },
        body: {
          en: 'The stomach mixes food with acid and enzymes to break it into a liquid paste.',
          fa: 'معده غذا را با اسید و آنزیم می‌آمیزد تا به خمیر مایع تبدیل شود.',
        },
        label: 'Verified fact',
        source: SRC,
      },
      {
        entityId: 'liver',
        title: { en: 'The chemical kitchen', fa: 'آشپزخانهٔ شیمیایی' },
        body: {
          en: 'The liver processes nutrients arriving from the gut and helps clean the blood.',
          fa: 'کبد مواد مغذی رسیده از روده را پردازش و به پاک‌سازی خون کمک می‌کند.',
        },
        label: 'Simplification',
        source: SRC,
      },
      {
        entityId: 'intestines',
        title: { en: 'Absorb the nutrients', fa: 'جذب مواد مغذی' },
        body: {
          en: 'The small intestine absorbs nutrients, and the large intestine absorbs water.',
          fa: 'رودهٔ باریک مواد مغذی و رودهٔ بزرگ آب را جذب می‌کند.',
        },
        label: 'Verified fact',
        source: SRC,
      },
    ],
  },
];
