import { clamp } from '@/lib/rng';

export interface HeartInputs {
  heartRate: number; // bpm
  strokeVolume: number; // mL
  stenosis: number; // 0..1 narrowing
  exercise: number; // 0..1
}

export interface HeartResult {
  heartRate: number;
  strokeVolume: number;
  cardiacOutputLMin: number;
  flowIndex: number;
  upstreamPressure: number;
  downstreamPressure: number;
  rhythmRegular: boolean;
}

export const DEFAULT_HEART: HeartInputs = {
  heartRate: 70,
  strokeVolume: 70,
  stenosis: 0,
  exercise: 0,
};

export function effectiveHeartRate(exercise: number): number {
  return Math.round(clamp(70 + clamp(exercise, 0, 1) * 80, 55, 190));
}

export function simulateHeart(inputs: HeartInputs): HeartResult {
  const hr = clamp(inputs.heartRate, 40, 200);
  const sv = clamp(inputs.strokeVolume, 30, 130);
  const stenosis = clamp(inputs.stenosis, 0, 0.9);
  const flowFactor = clamp(1 - stenosis * 1.1, 0.08, 1);
  const cardiacOutputLMin = Number(((hr * sv) / 1000).toFixed(2));
  const basePressure = 95;
  const upstream = Number((basePressure / flowFactor).toFixed(1));
  const downstream = Number((basePressure * flowFactor).toFixed(1));
  return {
    heartRate: hr,
    strokeVolume: sv,
    cardiacOutputLMin,
    flowIndex: Number(flowFactor.toFixed(2)),
    upstreamPressure: Math.min(upstream, 260),
    downstreamPressure: Math.max(downstream, 25),
    rhythmRegular: true,
  };
}

/** ECG-like stylised trace value (-1..1) for one beat phase 0..1. */
export function ecgSample(phase: number): number {
  const p = ((phase % 1) + 1) % 1;
  const g = (center: number, width: number, amp: number) =>
    amp * Math.exp(-((p - center) ** 2) / (2 * width ** 2));
  return clamp(
    g(0.16, 0.035, 0.16) -
      g(0.28, 0.012, 0.18) +
      g(0.31, 0.016, 1) -
      g(0.35, 0.014, 0.25) +
      g(0.56, 0.05, 0.26),
    -1,
    1,
  );
}

export function exercisePreset(level: number): HeartInputs {
  const lv = clamp(level, 0, 1);
  return {
    heartRate: effectiveHeartRate(lv),
    strokeVolume: Math.round(70 + lv * 35),
    stenosis: 0,
    exercise: lv,
  };
}
