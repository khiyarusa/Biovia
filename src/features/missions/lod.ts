import type { QualityTier } from '@/features/quality/quality';

export interface MissionLod {
  compactCards: boolean;
  showPathSummary: boolean;
  showInProgressList: boolean;
}

/**
 * What adaptive quality changes for the DOM-only Missions screen:
 * potato/low collapse mission cards and the in-progress list to reduce DOM size;
 * medium and above keep the full layout. Nothing is removed from the mission runner.
 */
export function missionLod(tier: QualityTier): MissionLod {
  if (tier === 'potato')
    return { compactCards: true, showPathSummary: false, showInProgressList: false };
  if (tier === 'low')
    return { compactCards: true, showPathSummary: true, showInProgressList: false };
  return { compactCards: false, showPathSummary: true, showInProgressList: true };
}
