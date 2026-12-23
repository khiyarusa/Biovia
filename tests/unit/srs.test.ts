import { describe, expect, it } from 'vitest';
import { createSafeStorage } from '@/lib/storage';
import { dueCards, flashcardLod, gradeCard, newCard, reviewedToday } from '@/sim/srs';
import {
  emptyQuizStore,
  getQuizStore,
  gradeFlashcard,
  masteryByTopic,
  migrateQuizStore,
  recordGrade,
  recordTopicResults,
  saveQuizStore,
  loadQuizStore,
} from '@/features/quiz/quizStore';

const NOW = 1_700_000_000_000;

describe('SM-2-lite scheduling', () => {
  it('Again resets to due now with a lapse and lowers ease', () => {
    const card = newCard('q1', NOW);
    const graded = gradeCard(card, 0, NOW + 1000);
    expect(graded.intervalDays).toBe(0);
    expect(graded.due).toBe(NOW + 1000);
    expect(graded.lapses).toBe(1);
    expect(graded.ease).toBeLessThan(card.ease);
  });

  it('Good and Easy grow intervals and stay bounded; ease clamped 1.3..2.8', () => {
    let card = newCard('q1', NOW);
    card = gradeCard(card, 2, NOW);
    expect(card.intervalDays).toBe(1);
    card = gradeCard(card, 2, NOW + 2 * 86400000);
    expect(card.intervalDays).toBeGreaterThan(1);
    const easy = gradeCard(newCard('q2', NOW), 3, NOW);
    expect(easy.intervalDays).toBe(2);
    expect(easy.ease).toBeGreaterThan(2.3);
    let low = { ...newCard('q3', NOW), ease: 1.3 };
    for (let i = 0; i < 20; i++) low = gradeCard(low, 0, NOW);
    expect(low.ease).toBeGreaterThanOrEqual(1.3);
    let high = { ...newCard('q4', NOW), ease: 2.8 };
    for (let i = 0; i < 20; i++) high = gradeCard(high, 3, NOW);
    expect(high.ease).toBeLessThanOrEqual(2.8);
    expect(high.intervalDays).toBeLessThanOrEqual(180);
  });

  it('due queue only includes cards due now; rating moves card out of queue', () => {
    const a = gradeCard(newCard('a', NOW), 2, NOW);
    const b = newCard('b', NOW);
    expect(dueCards([a, b], NOW).map((c) => c.id)).toEqual(['b']);
    const later = gradeCard(b, 2, NOW);
    expect(dueCards([a, later], NOW)).toEqual([]);
    expect(dueCards([a, later], NOW + 86400000).map((c) => c.id)).toEqual(['a', 'b']);
    expect(reviewedToday([a, later], NOW + 1000)).toBe(2);
  });

  it('flashcard lod caps the due queue on weak tiers', () => {
    expect(flashcardLod('potato').maxDue).toBeLessThan(flashcardLod('high').maxDue);
    expect(flashcardLod('medium').showExtraHint).toBe(true);
  });
});

describe('quiz store persistence', () => {
  it('records grades and topic mastery, persists to safe storage', () => {
    let state = emptyQuizStore();
    state = recordGrade(state, 'gen-1', 2, NOW);
    expect(state.cards['gen-1']!.reps).toBe(1);
    state = recordTopicResults(state, { genetics: { correct: 3, total: 4 } });
    expect(masteryByTopic(state).genetics).toBe(75);
    const storage = createSafeStorage();
    saveQuizStore(state, storage);
    const loaded = loadQuizStore(storage);
    expect(loaded.cards['gen-1']!.reps).toBe(1);
    expect(loaded.topicStats.genetics!.total).toBe(4);
  });

  it('recovers from corrupt or future storage and drops unknown card ids', () => {
    expect(migrateQuizStore({ version: 99 }).recovered).toBe(true);
    const mixed = migrateQuizStore({
      version: 1,
      cards: { unknown: newCard('unknown', NOW), 'gen-1': newCard('gen-1', NOW) },
      topicStats: {},
    });
    expect(mixed.recovered).toBe(false);
    expect(Object.keys(mixed.state.cards)).toEqual(['gen-1']);
    const storage = createSafeStorage();
    storage.set('biovia:quiz', '{bad');
    const loaded = loadQuizStore(storage);
    expect(loaded.version).toBe(1);
    expect(storage.get('biovia:quiz:backup')).toBe('{bad');
  });

  it('reactive store survives a grade call', () => {
    const before = getQuizStore();
    gradeFlashcard('gen-1', 2, NOW);
    expect(getQuizStore().cards['gen-1']?.reps).toBeGreaterThan(before.cards['gen-1']?.reps ?? 0);
  });
});
