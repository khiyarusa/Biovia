import { describe, expect, it } from 'vitest';
import { GUIDED_TOURS } from '@/content/tours';
import { validateTours } from '@/content/toursSchema';
import { atlasItemById } from '@/content/atlas';

describe('guided tours data', () => {
  it('validates and includes the three hand-authored tours', () => {
    const tours = validateTours(GUIDED_TOURS);
    expect(tours.map((t) => t.id)).toEqual(['heart-journey', 'breath-path', 'digestion-trip']);
    for (const tour of tours) expect(tour.steps.length).toBeGreaterThanOrEqual(3);
  });
  it('every step points to an existing atlas part with both languages', () => {
    for (const tour of GUIDED_TOURS) {
      for (const step of tour.steps) {
        expect(atlasItemById(step.entityId), step.entityId).toBeDefined();
        expect(step.title.fa.length).toBeGreaterThan(0);
        expect(step.body.en.length).toBeGreaterThan(0);
      }
    }
  });
  it('rejects a tour with a missing part id', () => {
    expect(() =>
      validateTours([
        {
          id: 'x',
          title: { en: 'X', fa: 'ایکس' },
          summary: { en: 's', fa: 'س' },
          steps: [
            {
              entityId: 'nope',
              title: { en: 'a', fa: 'ا' },
              body: { en: 'b', fa: 'ب' },
              label: 'Verified fact',
              source: 'src',
            },
            {
              entityId: 'heart',
              title: { en: 'a', fa: 'ا' },
              body: { en: 'b', fa: 'ب' },
              label: 'Verified fact',
              source: 'src',
            },
          ],
        },
      ]),
    ).toThrow(/missing part/);
  });
});
