import { useMemo } from 'react';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, QUALITY_PRESETS } from '@/features/quality/quality';

export type AmbientScene = 'micro' | 'plants' | 'ecology' | 'evolution' | 'physiology' | 'genetics';

const PALETTES: Record<AmbientScene, string[]> = {
  micro: ['#2dd4bf', '#60a5fa', '#a78bfa', '#34d399'],
  plants: ['#fde68a', '#86efac', '#bbf7d0', '#fbbf24'],
  ecology: ['#7dd3fc', '#38bdf8', '#a5f3fc', '#34d399'],
  evolution: ['#c4b5fd', '#a78bfa', '#f0abfc', '#93c5fd'],
  physiology: ['#fb7185', '#38bdf8', '#a78bfa', '#fbbf24'],
  genetics: ['#f472b6', '#a78bfa', '#34d399', '#fbbf24'],
};

/** Tier-capped decorative ambient particle count for SVG labs. */
export function ambientParticleCount(labelDensity: number): number {
  return Math.max(6, Math.min(28, Math.round(labelDensity * 30)));
}

/**
 * Decorative ambient life layer for the SVG/DOM labs (spores, pollen, plankton,
 * luminous dust). Purely aria-hidden, pointer-events none, tier-capped, and
 * frozen by the global reduce-motion CSS rule.
 */
export function AmbientLife({ scene }: { scene: AmbientScene }) {
  const settings = useSettings();
  const tier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const count = ambientParticleCount(QUALITY_PRESETS[tier].labelDensity);
  const palette = PALETTES[scene];
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: 4 + ((i * 37) % 92),
        y: 6 + ((i * 53) % 88),
        r: 1.2 + (i % 4) * 0.7,
        color: palette[i % palette.length]!,
        delay: (i % 9) * 0.6,
        duration: 7 + (i % 5) * 1.8,
      })),
    [count, palette],
  );
  return (
    <svg
      className="ambient-life"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      data-testid={`ambient-${scene}`}
      data-count={count}
    >
      {dots.map((d, i) => (
        <circle
          key={i}
          className={`ambient-dot ambient-${scene}`}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={d.color}
          style={{ animationDelay: `${d.delay}s`, animationDuration: `${d.duration}s` }}
        />
      ))}
    </svg>
  );
}
