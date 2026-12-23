import { clamp } from '@/lib/rng';

export interface BloodFraction {
  id: 'plasma' | 'rbc' | 'buffy';
  percent: number;
  nameEn: string;
  nameFa: string;
  color: string;
}

export const BLOOD_FRACTIONS: BloodFraction[] = [
  { id: 'plasma', percent: 55, nameEn: 'Plasma', nameFa: 'پلاسما', color: '#fde68a' },
  { id: 'rbc', percent: 44, nameEn: 'Red blood cells', nameFa: 'گویچه‌های قرمز', color: '#ef4444' },
  {
    id: 'buffy',
    percent: 1,
    nameEn: 'White cells & platelets',
    nameFa: 'گویچه‌های سفید و پلاکت‌ها',
    color: '#93c5fd',
  },
];

export const BLOOD_COUNTS = {
  rbcPerMicroliter: {
    min: 4_500_000,
    max: 5_900_000,
    unit: '/µL',
    label: 'Estimate',
    source: 'OpenStax Anatomy & Physiology 2e',
  },
  wbcPerMicroliter: {
    min: 4_000,
    max: 11_000,
    unit: '/µL',
    label: 'Estimate',
    source: 'OpenStax Anatomy & Physiology 2e',
  },
  plateletsPerMicroliter: {
    min: 150_000,
    max: 450_000,
    unit: '/µL',
    label: 'Estimate',
    source: 'OpenStax Anatomy & Physiology 2e',
  },
};

export interface BpInputs {
  systolic: number;
  diastolic: number;
}

export interface BpResult {
  systolic: number;
  diastolic: number;
  pulsePressure: number;
  meanArterialPressure: number;
  cuffPhase: 'deflated' | 'inflated' | 'reading';
}

export const DEFAULT_BP: BpInputs = { systolic: 115, diastolic: 75 };

export function simulateBp(inputs: BpInputs): BpResult {
  const systolic = clamp(inputs.systolic, 70, 200);
  const diastolic = clamp(inputs.diastolic, 40, 130);
  const safeDiastolic = Math.min(diastolic, systolic - 5);
  const pulsePressure = systolic - safeDiastolic;
  const map = safeDiastolic + pulsePressure / 3;
  return {
    systolic,
    diastolic: safeDiastolic,
    pulsePressure,
    meanArterialPressure: Number(map.toFixed(1)),
    cuffPhase: 'deflated',
  };
}

/** Simple cuff animation phases for education UI. */
export function cuffState(
  pressure: number,
  systolic: number,
  diastolic: number,
): { phase: 'deflated' | 'inflated' | 'reading'; messageKey: string } {
  if (pressure >= systolic) return { phase: 'inflated', messageKey: 'bp.cuff.inflated' };
  if (pressure >= diastolic) return { phase: 'reading', messageKey: 'bp.cuff.reading' };
  return { phase: 'deflated', messageKey: 'bp.cuff.deflated' };
}

export function countRatioIntuition(): number {
  const rbcMid = (BLOOD_COUNTS.rbcPerMicroliter.min + BLOOD_COUNTS.rbcPerMicroliter.max) / 2;
  const wbcMid = (BLOOD_COUNTS.wbcPerMicroliter.min + BLOOD_COUNTS.wbcPerMicroliter.max) / 2;
  return Math.round(rbcMid / wbcMid);
}
