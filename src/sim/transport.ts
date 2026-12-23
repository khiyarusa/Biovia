import { clamp } from '@/lib/rng';

export type TransportMode = 'diffusion' | 'osmosis' | 'facilitated' | 'active';

export interface TransportInputs {
  mode: TransportMode;
  /** Solute concentration outside / inside (arbitrary units 0..10). */
  outside: number;
  inside: number;
  /** Tonicity: -1 hypotonic (water outside mostly), 0 isotonic, +1 hypertonic (solute outside high). */
  tonicity: number;
  /** Available ATP 0..100 (%). */
  atp: number;
  /** Cell type affects osmosis outcome because of the cell wall. */
  hasCellWall: boolean;
}

export interface TransportResult {
  /** Net flow direction: -1 out of cell, 0 equilibrium, +1 into cell. */
  direction: -1 | 0 | 1;
  rate: number;
  atpUsed: number;
  cellVolume: number;
  statusKey: string;
  explanation: { en: string; fa: string };
}

export const DEFAULT_TRANSPORT: TransportInputs = {
  mode: 'diffusion',
  outside: 6,
  inside: 2,
  tonicity: 0,
  atp: 80,
  hasCellWall: false,
};

export function simulateTransport(input: TransportInputs): TransportResult {
  const outside = clamp(input.outside, 0, 10);
  const inside = clamp(input.inside, 0, 10);
  const atp = clamp(input.atp, 0, 100);
  const tonicity = clamp(input.tonicity, -1, 1);
  const diff = outside - inside;
  let rate = 0;
  let direction: -1 | 0 | 1 = 0;
  let atpUsed = 0;
  let cellVolume = 1;
  let statusKey = 'transport.equilibrium';
  let explanation = {
    en: 'No net movement: concentrations are balanced.',
    fa: 'حرکت خالصی نیست: غلظت‌ها متعادل‌اند.',
  };

  if (input.mode === 'diffusion') {
    if (Math.abs(diff) < 0.05)
      return { direction: 0, rate: 0, atpUsed: 0, cellVolume: 1, statusKey, explanation };
    direction = diff > 0 ? 1 : -1;
    rate = Math.abs(diff) * 0.9;
    statusKey = diff > 0 ? 'transport.diffusionIn' : 'transport.diffusionOut';
    explanation =
      diff > 0
        ? {
            en: 'Solute moves in by diffusion, down its concentration gradient. No ATP needed.',
            fa: 'ماده حل‌شونده با پخش، در جهت شیب غلظت به داخل می‌رود. ATP لازم نیست.',
          }
        : {
            en: 'Solute moves out by diffusion, down its concentration gradient. No ATP needed.',
            fa: 'ماده حل‌شونده با پخش، در جهت شیب غلظت به بیرون می‌رود. ATP لازم نیست.',
          };
  } else if (input.mode === 'osmosis') {
    if (Math.abs(tonicity) < 0.05)
      return { direction: 0, rate: 0, atpUsed: 0, cellVolume: 1, statusKey, explanation };
    // Hypertonic outside (+1) pulls water out; hypotonic outside (-1) pushes water in.
    direction = tonicity > 0 ? -1 : 1;
    rate = Math.abs(tonicity) * 10;
    cellVolume = clamp(1 - tonicity * 0.45, 0.45, 1.6);
    if (direction === 1) {
      statusKey = input.hasCellWall ? 'transport.turgid' : 'transport.swell';
      explanation = input.hasCellWall
        ? {
            en: 'Water enters. The cell wall pushes back, so the plant cell becomes firm (turgid) instead of bursting.',
            fa: 'آب وارد می‌شود. دیوارهٔ سلولی مقاومت می‌کند، پس سلول گیاهی به‌جای ترکیدن سفت (پُرآب) می‌شود.',
          }
        : {
            en: 'Water enters and the animal cell swells. Without a cell wall it can burst if the imbalance is large.',
            fa: 'آب وارد می‌شود و سلول جانوری باد می‌کند. بدون دیوارهٔ سلولی، در عدم تعادل شدید ممکن است بترکد.',
          };
    } else {
      statusKey = input.hasCellWall ? 'transport.plasmolysis' : 'transport.shrink';
      explanation = input.hasCellWall
        ? {
            en: 'Water leaves. In a plant cell the membrane pulls away from the wall (plasmolysis).',
            fa: 'آب خارج می‌شود. در سلول گیاهی غشا از دیواره فاصله می‌گیرد (پلاسمولیز).',
          }
        : {
            en: 'Water leaves and the animal cell shrinks.',
            fa: 'آب خارج می‌شود و سلول جانوری کوچک می‌شود.',
          };
    }
  } else if (input.mode === 'facilitated') {
    if (Math.abs(diff) < 0.05)
      return { direction: 0, rate: 0, atpUsed: 0, cellVolume: 1, statusKey, explanation };
    direction = diff > 0 ? 1 : -1;
    // Saturation: Michaelis-Menten-like carrier limit, no ATP, only down gradient.
    const magnitude = Math.abs(diff);
    rate = (4 * magnitude) / (2 + magnitude);
    statusKey = 'transport.facilitated';
    explanation = {
      en: 'Carrier proteins help the solute cross down its gradient. The rate levels off when carriers are busy. No ATP needed.',
      fa: 'پروتئین‌های ناقل به ماده کمک می‌کنند در جهت شیب غلظت رد شود. وقتی ناقل‌ها مشغول‌اند سرعت ثابت می‌ماند. ATP لازم نیست.',
    };
  } else {
    // active transport: pumps against the gradient, costs ATP
    if (atp <= 0) {
      return {
        direction: 0,
        rate: 0,
        atpUsed: 0,
        cellVolume: 1,
        statusKey: 'transport.noAtp',
        explanation: {
          en: 'No ATP is available, so the active pump stops.',
          fa: 'ATP در دسترس نیست، پس پمپ فعال متوقف می‌شود.',
        },
      };
    }
    if (Math.abs(diff) < 0.05) {
      // keep pumping to build a gradient (maintains it against leak), direction stays outward/inward based on default: pump out
      direction = -1;
    } else direction = diff > 0 ? -1 : 1;
    rate = 1.5 + (atp / 100) * 2.5;
    atpUsed = Math.min(100, 20 + rate * 10);
    statusKey = 'transport.active';
    explanation = {
      en: 'The pump moves solute against its gradient using ATP. Energy cost rises with pump activity.',
      fa: 'پمپ ماده را برخلاف شیب غلظت و با مصرف ATP جابه‌جا می‌کند. هزینهٔ انرژی با فعالیت پمپ بالا می‌رود.',
    };
  }

  if (Math.abs(rate) < 1e-6) {
    return { direction: 0, rate: 0, atpUsed, cellVolume, statusKey, explanation };
  }
  return {
    direction,
    rate: Number(rate.toFixed(2)),
    atpUsed: Number(atpUsed.toFixed(1)),
    cellVolume: Number(cellVolume.toFixed(2)),
    statusKey,
    explanation,
  };
}

/** Advance a single fixed step without frame-rate dependence. */
export function stepTransport(
  state: { inside: number; outside: number },
  inputs: TransportInputs,
  dtSeconds: number,
): { inside: number; outside: number } {
  const res = simulateTransport({ ...inputs, inside: state.inside, outside: state.outside });
  const step = clamp(dtSeconds, 0, 0.2) * res.rate * 0.08 * res.direction;
  const inside = clamp(state.inside + step, 0, 10);
  const outside = clamp(state.outside - step, 0, 10);
  return { inside, outside };
}
