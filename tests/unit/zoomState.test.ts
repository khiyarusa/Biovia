import { describe, expect, it } from 'vitest';
import {
  breadcrumbAnnouncement,
  canZoomIn,
  canZoomOut,
  createZoomState,
  currentLevel,
  goToBreadcrumb,
  zoomIn,
  zoomOut,
} from '@/features/zoom/zoomState';

const body = { id: 'body', labelKey: 'level.body', scaleEn: '1.7 m', scaleFa: '۱٫۷ متر' };
const heart = { id: 'heart', labelKey: 'level.organ', scaleEn: '12 cm', scaleFa: '۱۲ سانتی‌متر' };
const tissue = {
  id: 'cardiac',
  labelKey: 'level.tissue',
  scaleEn: '~20 µm',
  scaleFa: '~۲۰ میکرومتر',
};

describe('zoom state model', () => {
  it('starts at the body level with one breadcrumb', () => {
    const s = createZoomState(body);
    expect(currentLevel(s)).toBe('body');
    expect(s.breadcrumb).toHaveLength(1);
    expect(canZoomOut(s)).toBe(false);
    expect(canZoomIn(s)).toBe(true);
  });
  it('builds a breadcrumb trail as it zooms in', () => {
    const s = zoomIn(zoomIn(createZoomState(body), heart), tissue);
    expect(currentLevel(s)).toBe('tissue');
    expect(s.breadcrumb.map((b) => b.focusId)).toEqual(['body', 'heart', 'cardiac']);
  });
  it('zooming out returns to the parent focus', () => {
    const s = zoomOut(zoomIn(zoomIn(createZoomState(body), heart), tissue));
    expect(currentLevel(s)).toBe('organ');
    expect(s.breadcrumb.map((b) => b.focusId)).toEqual(['body', 'heart']);
  });
  it('breadcrumb tap returns to exact level and truncates the trail', () => {
    const s = goToBreadcrumb(zoomIn(zoomIn(createZoomState(body), heart), tissue), 1);
    expect(currentLevel(s)).toBe('organ');
    expect(s.breadcrumb).toHaveLength(2);
  });
  it('does not zoom past DNA or before body', () => {
    let s = createZoomState(body);
    for (let i = 0; i < 10; i++) s = zoomIn(s, heart);
    expect(currentLevel(s)).toBe('dna');
    expect(canZoomIn(s)).toBe(false);
    expect(zoomIn(s, heart)).toBe(s);
  });
  it('announces the full path for screen readers', () => {
    const s = zoomIn(createZoomState(body), heart);
    expect(breadcrumbAnnouncement(s, { 'level.body': 'Body', 'level.organ': 'Heart' })).toBe(
      'Body → Heart',
    );
  });
});
