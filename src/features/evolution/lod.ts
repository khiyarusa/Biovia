import type { QualityTier } from '@/features/quality/quality';

export interface EvolutionLod {
  histogramBars: number;
  treeLabelMode: 'minimal' | 'medium' | 'full';
  timelineMarkers: 'compact' | 'full';
}

const ORDER: QualityTier[] = ['potato', 'low', 'medium', 'high', 'ultra'];

/**
 * What each adaptive quality tier changes for the DOM/SVG evolution lab.
 * There is no WebGL here, so tiers trim SVG density and label clutter only.
 */
export function evolutionLod(tier: QualityTier): EvolutionLod {
  const rank = ORDER.indexOf(tier);
  if (rank <= 0) return { histogramBars: 6, treeLabelMode: 'minimal', timelineMarkers: 'compact' };
  if (rank === 1) return { histogramBars: 6, treeLabelMode: 'medium', timelineMarkers: 'compact' };
  if (rank === 2) return { histogramBars: 12, treeLabelMode: 'medium', timelineMarkers: 'full' };
  return { histogramBars: 12, treeLabelMode: 'full', timelineMarkers: 'full' };
}
