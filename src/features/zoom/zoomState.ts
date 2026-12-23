export const ZOOM_LEVELS = ['body', 'organ', 'tissue', 'cell', 'organelle', 'dna'] as const;
export type ZoomLevel = (typeof ZOOM_LEVELS)[number];

export interface ZoomFocus {
  id: string;
  /** Display key used by UI translation lookup. */
  labelKey: string;
  /** Typical real-world size label, localised in UI data. */
  scaleEn: string;
  scaleFa: string;
}

export interface BreadcrumbCrumb {
  level: ZoomLevel;
  focusId: string;
  labelKey: string;
}

export interface ZoomState {
  levelIndex: number;
  focus: ZoomFocus;
  breadcrumb: BreadcrumbCrumb[];
}

export const LEVEL_LABEL_KEYS: Record<ZoomLevel, string> = {
  body: 'level.body',
  organ: 'level.organ',
  tissue: 'level.tissue',
  cell: 'level.cell',
  organelle: 'level.organelle',
  dna: 'level.dna',
};

export function createZoomState(focus: ZoomFocus): ZoomState {
  return {
    levelIndex: 0,
    focus,
    breadcrumb: [{ level: 'body', focusId: focus.id, labelKey: focus.labelKey }],
  };
}

export function canZoomIn(state: ZoomState): boolean {
  return state.levelIndex < ZOOM_LEVELS.length - 1;
}

export function canZoomOut(state: ZoomState): boolean {
  return state.levelIndex > 0;
}

export function zoomIn(state: ZoomState, nextFocus: ZoomFocus): ZoomState {
  if (!canZoomIn(state)) return state;
  const levelIndex = state.levelIndex + 1;
  const level = ZOOM_LEVELS[levelIndex] as ZoomLevel;
  return {
    levelIndex,
    focus: nextFocus,
    breadcrumb: [
      ...state.breadcrumb,
      { level, focusId: nextFocus.id, labelKey: nextFocus.labelKey },
    ],
  };
}

export function zoomOut(state: ZoomState): ZoomState {
  if (!canZoomOut(state)) return state;
  const levelIndex = state.levelIndex - 1;
  const crumb = state.breadcrumb[levelIndex];
  if (!crumb) return state;
  return {
    levelIndex,
    focus: {
      id: crumb.focusId,
      labelKey: crumb.labelKey,
      scaleEn: state.focus.scaleEn,
      scaleFa: state.focus.scaleFa,
    },
    breadcrumb: state.breadcrumb.slice(0, levelIndex + 1),
  };
}

export function goToBreadcrumb(state: ZoomState, levelIndex: number): ZoomState {
  if (levelIndex < 0 || levelIndex > state.levelIndex) return state;
  const crumb = state.breadcrumb[levelIndex];
  if (!crumb) return state;
  return {
    levelIndex,
    focus: {
      id: crumb.focusId,
      labelKey: crumb.labelKey,
      scaleEn: state.focus.scaleEn,
      scaleFa: state.focus.scaleFa,
    },
    breadcrumb: state.breadcrumb.slice(0, levelIndex + 1),
  };
}

export function currentLevel(state: ZoomState): ZoomLevel {
  return ZOOM_LEVELS[state.levelIndex] ?? 'body';
}

export function breadcrumbAnnouncement(state: ZoomState, labels: Record<string, string>): string {
  return state.breadcrumb.map((b) => labels[b.labelKey] ?? b.labelKey).join(' → ');
}
