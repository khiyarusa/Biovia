export interface BrainRegion {
  id: string;
  name: { en: string; fa: string };
  function: { en: string; fa: string };
  label: 'Verified fact' | 'Simplification';
  source: string;
  position: [number, number];
  notMedicalAdvice?: boolean;
}
const S = 'OpenStax Anatomy & Physiology 2e';
export const BRAIN_REGIONS: BrainRegion[] = [
  {
    id: 'frontal',
    name: { en: 'Frontal lobe', fa: 'لوب پیشانی' },
    function: {
      en: 'Planning, decision-making and voluntary movement.',
      fa: 'برنامه‌ریزی، تصمیم‌گیری و حرکت ارادی.',
    },
    label: 'Simplification',
    source: S,
    position: [90, 55],
  },
  {
    id: 'parietal',
    name: { en: 'Parietal lobe', fa: 'لوب آهیانه' },
    function: {
      en: 'Processes touch, body position and spatial awareness.',
      fa: 'لمس، وضعیت بدن و آگاهی فضایی را پردازش می‌کند.',
    },
    label: 'Simplification',
    source: S,
    position: [190, 40],
  },
  {
    id: 'occipital',
    name: { en: 'Occipital lobe', fa: 'لوب پس‌سری' },
    function: {
      en: 'Processes visual information from the eyes.',
      fa: 'اطلاعات بینایی از چشم‌ها را پردازش می‌کند.',
    },
    label: 'Simplification',
    source: S,
    position: [250, 85],
  },
  {
    id: 'temporal',
    name: { en: 'Temporal lobe', fa: 'لوب گیجگاهی' },
    function: {
      en: 'Helps with hearing, language and memory.',
      fa: 'به شنیدن، زبان و حافظه کمک می‌کند.',
    },
    label: 'Simplification',
    source: S,
    position: [165, 110],
  },
  {
    id: 'cerebellum',
    name: { en: 'Cerebellum', fa: 'مخچه' },
    function: {
      en: 'Coordinates timing, balance and smooth movement.',
      fa: 'زمان‌بندی، تعادل و نرمی حرکت را هماهنگ می‌کند.',
    },
    label: 'Simplification',
    source: S,
    position: [250, 140],
  },
  {
    id: 'brainstem',
    name: { en: 'Brainstem', fa: 'ساقهٔ مغز' },
    function: {
      en: 'Controls automatic functions such as breathing and heart rate.',
      fa: 'کارکردهای خودکار مثل تنفس و ضربان قلب را کنترل می‌کند.',
    },
    label: 'Simplification',
    source: S,
    position: [170, 165],
  },
  {
    id: 'hippocampus',
    name: { en: 'Hippocampus', fa: 'هیپوکامپ' },
    function: {
      en: 'Important for forming new memories and spatial maps.',
      fa: 'برای ساخت حافظه‌های تازه و نقشه‌های فضایی مهم است.',
    },
    label: 'Simplification',
    source: S,
    position: [190, 125],
  },
  {
    id: 'amygdala',
    name: { en: 'Amygdala', fa: 'آمیگدال' },
    function: {
      en: 'Processes emotion and threat-related learning.',
      fa: 'هیجان و یادگیری مربوط به تهدید را پردازش می‌کند.',
    },
    label: 'Simplification',
    source: S,
    position: [155, 130],
  },
];
export function brainRegionById(id: string) {
  return BRAIN_REGIONS.find((r) => r.id === id);
}
