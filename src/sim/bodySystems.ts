import { clamp } from '@/lib/rng';

export type EnzymeId = 'pepsin' | 'amylase' | 'lipase';
export interface EnzymeProfile {
  optimalPh: number;
  optimalTemp: number;
  nameEn: string;
  nameFa: string;
  source: string;
}
export const ENZYMES: Record<EnzymeId, EnzymeProfile> = {
  pepsin: {
    optimalPh: 2,
    optimalTemp: 37,
    nameEn: 'Pepsin (stomach)',
    nameFa: 'پپسین (معده)',
    source: 'OpenStax Anatomy & Physiology 2e — Digestive enzymes',
  },
  amylase: {
    optimalPh: 7,
    optimalTemp: 37,
    nameEn: 'Amylase (mouth/saliva)',
    nameFa: 'آمیلاز (دهان/بزاق)',
    source: 'OpenStax Anatomy & Physiology 2e — Digestive enzymes',
  },
  lipase: {
    optimalPh: 7,
    optimalTemp: 37,
    nameEn: 'Lipase (fat digestion)',
    nameFa: 'لیپاز (گوارش چربی)',
    source: 'OpenStax Anatomy & Physiology 2e — Digestive enzymes',
  },
};

export function enzymeActivity(enzyme: EnzymeId, ph: number, tempC: number): number {
  const p = ENZYMES[enzyme];
  const phFactor = Math.exp(-((clamp(ph, 0, 14) - p.optimalPh) ** 2) / (2 * 1.1 ** 2));
  const tempFactor = Math.exp(-((clamp(tempC, 0, 60) - p.optimalTemp) ** 2) / (2 * 8 ** 2));
  // Above ~48C many human enzymes denature sharply in this toy model.
  const denature = tempC > 48 ? Math.max(0, 1 - (tempC - 48) / 10) : 1;
  return Number((phFactor * tempFactor * denature).toFixed(3));
}

export function absorptionFraction(villiFactor: number): number {
  const v = clamp(villiFactor, 0.1, 2);
  return Number((clamp((v * 0.4) / (1 + v * 0.3), 0, 0.92) * 100).toFixed(1));
}

export function minuteVentilation(rate: number, tidalMl: number): number {
  return Number(((clamp(rate, 4, 40) * clamp(tidalMl, 200, 900)) / 1000).toFixed(2)); // L/min
}

export function co2Response(rate: number): number {
  // Toy: alveolar ventilation rises with breathing rate and blows more CO2 out, approaching a floor.
  const r = clamp(rate, 4, 40);
  const co2 = 46 - 16 * (1 - Math.exp(-(r - 4) / 14));
  return Number(clamp(co2, 25, 60).toFixed(1));
}

export type ImmunePhase = 'none' | 'innate' | 'adaptive' | 'memory';
export const IMMUNE_TIMELINE = [
  {
    day: 0,
    phase: 'innate' as ImmunePhase,
    titleEn: 'Innate response starts',
    titleFa: 'پاسخ ذاتی آغاز می‌شود',
    detailEn:
      'Barriers, phagocytes and inflammation act within hours; they are fast but not specific.',
    detailFa: 'سدها، بیگانه‌خوارها و التهاب در چند ساعت فعال می‌شوند؛ سریع‌اند اما اختصاصی نیستند.',
  },
  {
    day: 2,
    phase: 'innate' as ImmunePhase,
    titleEn: 'Antigen presentation',
    titleFa: 'عرضهٔ آنتی‌ژن',
    detailEn: 'Dendritic cells carry pieces of the pathogen to lymph nodes to brief T cells.',
    detailFa:
      'سلول‌های دندریتی تکه‌هایی از پاتوژن را به غدد لنفاوی می‌برند تا به سلول‌های T نشان دهند.',
  },
  {
    day: 5,
    phase: 'adaptive' as ImmunePhase,
    titleEn: 'Adaptive response builds',
    titleFa: 'پاسخ سازگاری ساخته می‌شود',
    detailEn: 'Selected B and T cells multiply; B cells make antibodies that fit the antigen.',
    detailFa:
      'سلول‌های B و T انتخاب‌شده تکثیر می‌شوند؛ سلول‌های B پادتن‌های متناسب با آنتی‌ژن می‌سازند.',
  },
  {
    day: 10,
    phase: 'adaptive' as ImmunePhase,
    titleEn: 'Antibodies clear the pathogen',
    titleFa: 'پادتن‌ها پاتوژن را پاک می‌کنند',
    detailEn: 'Antibodies mark pathogens for destruction and neutralise them.',
    detailFa: 'پادتن‌ها پاتوژن‌ها را برای نابودی علامت می‌زنند و خنثی می‌کنند.',
  },
  {
    day: 21,
    phase: 'memory' as ImmunePhase,
    titleEn: 'Memory cells remain',
    titleFa: 'سلول‌های حافظه می‌مانند',
    detailEn:
      'Long-lived memory cells respond faster next time the same antigen appears — the basis of vaccination.',
    detailFa: 'سلول‌های حافظهٔ ماندگار بار بعد سریع‌تر پاسخ می‌دهند — پایهٔ واکسیناسیون.',
  },
];

export const ANTIBODY_KEYS = [
  { id: 'a', shape: 'triangle', matches: 'triangle-antigen' },
  { id: 'b', shape: 'circle', matches: 'circle-antigen' },
  { id: 'c', shape: 'square', matches: 'square-antigen' },
];

export function antibodyMatches(antibodyShape: string, antigenShape: string): boolean {
  return antibodyShape === antigenShape;
}

export function immunePhaseAt(day: number): ImmunePhase {
  if (day < 0) return 'none';
  if (day < 2) return 'innate';
  if (day < 21) return 'adaptive';
  return 'memory';
}

export interface GlucoseState {
  glucose: number;
  insulin: number;
}
export function stepGlucose(state: GlucoseState, meal: number, dt: number): GlucoseState {
  const g = clamp(state.glucose + clamp(meal, 0, 50) * dt - state.insulin * 0.35 * dt, 40, 300);
  const targetInsulin = clamp((g - 90) * 0.9, 0, 80);
  const insulin = clamp(
    state.insulin + (targetInsulin - state.insulin) * clamp(dt * 0.4, 0, 1),
    0,
    100,
  );
  return { glucose: Number(g.toFixed(1)), insulin: Number(insulin.toFixed(1)) };
}

export function homeostasisResponses(
  tempC: number,
  glucose: number,
  water: number,
): { tempKey: string; glucoseKey: string; waterKey: string } {
  const tempKey = tempC < 36.1 ? 'homeo.tempLow' : tempC > 37.5 ? 'homeo.tempHigh' : 'homeo.tempOk';
  const glucoseKey =
    glucose < 70 ? 'homeo.glucoseLow' : glucose > 140 ? 'homeo.glucoseHigh' : 'homeo.glucoseOk';
  const waterKey = water < 40 ? 'homeo.waterLow' : water > 80 ? 'homeo.waterHigh' : 'homeo.waterOk';
  return { tempKey, glucoseKey, waterKey };
}
