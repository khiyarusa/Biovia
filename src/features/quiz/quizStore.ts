import { z } from 'zod';
import { createSafeStorage, type SafeStorage } from '@/lib/storage';
import { QUESTION_BANK } from '@/content/quizBank';
import { newCard, type CardState, type Grade, gradeCard } from '@/sim/srs';

export const QUIZ_STORE_KEY = 'biovia:quiz';
export const QUIZ_STORE_VERSION = 1;

const cardSchema = z.object({
  id: z.string().min(1),
  ease: z.number().min(1.3).max(2.8),
  intervalDays: z.number().min(0).max(365),
  due: z.number(),
  reps: z.number().int().nonnegative(),
  lapses: z.number().int().nonnegative(),
});
const topicStatSchema = z.object({
  correct: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
});
const storeSchema = z.object({
  version: z.number().int(),
  cards: z.record(z.string(), cardSchema),
  topicStats: z.record(z.string(), topicStatSchema),
});
export type QuizStoreState = z.infer<typeof storeSchema>;

export function emptyQuizStore(): QuizStoreState {
  return { version: QUIZ_STORE_VERSION, cards: {}, topicStats: {} };
}

export function migrateQuizStore(raw: unknown): { state: QuizStoreState; recovered: boolean } {
  const parsed = storeSchema.safeParse(raw);
  if (!parsed.success || parsed.data.version > QUIZ_STORE_VERSION)
    return { state: emptyQuizStore(), recovered: true };
  const known = new Set(QUESTION_BANK.map((q) => q.id));
  const cards = Object.fromEntries(
    Object.entries(parsed.data.cards).filter(([id]) => known.has(id)),
  );
  return {
    state: {
      version: QUIZ_STORE_VERSION,
      cards,
      topicStats: parsed.data.topicStats,
    },
    recovered: false,
  };
}

export function loadQuizStore(storage: SafeStorage = createSafeStorage()): QuizStoreState {
  const raw = storage.get(QUIZ_STORE_KEY);
  if (!raw) return emptyQuizStore();
  try {
    const result = migrateQuizStore(JSON.parse(raw));
    if (result.recovered) {
      storage.set(`${QUIZ_STORE_KEY}:backup`, raw);
      storage.set(QUIZ_STORE_KEY, JSON.stringify(result.state));
    }
    return result.state;
  } catch {
    storage.set(`${QUIZ_STORE_KEY}:backup`, raw);
    const state = emptyQuizStore();
    storage.set(QUIZ_STORE_KEY, JSON.stringify(state));
    return state;
  }
}

export function saveQuizStore(state: QuizStoreState, storage: SafeStorage = createSafeStorage()) {
  return storage.set(QUIZ_STORE_KEY, JSON.stringify(state));
}

export function cardFor(state: QuizStoreState, id: string, now: number): CardState {
  return state.cards[id] ?? newCard(id, now);
}

export function recordGrade(
  state: QuizStoreState,
  id: string,
  grade: Grade,
  now: number,
): QuizStoreState {
  const card = gradeCard(cardFor(state, id, now), grade, now);
  return { ...state, cards: { ...state.cards, [id]: card } };
}

export function recordTopicResults(
  state: QuizStoreState,
  byTopic: Record<string, { correct: number; total: number }>,
): QuizStoreState {
  const topicStats = { ...state.topicStats };
  for (const [topic, stats] of Object.entries(byTopic)) {
    const prev = topicStats[topic] ?? { correct: 0, total: 0 };
    topicStats[topic] = { correct: prev.correct + stats.correct, total: prev.total + stats.total };
  }
  return { ...state, topicStats };
}

export function masteryByTopic(state: QuizStoreState): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [topic, stat] of Object.entries(state.topicStats)) {
    out[topic] = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
  }
  return out;
}

// Reactive store
let current: QuizStoreState = loadQuizStore();
const listeners = new Set<() => void>();
const storage = createSafeStorage();
function publish(next: QuizStoreState) {
  current = next;
  saveQuizStore(current, storage);
  listeners.forEach((l) => l());
}
export function getQuizStore(): QuizStoreState {
  return current;
}
export function gradeFlashcard(id: string, grade: Grade, now = Date.now()): void {
  publish(recordGrade(current, id, grade, now));
}
export function saveQuizResults(byTopic: Record<string, { correct: number; total: number }>): void {
  publish(recordTopicResults(current, byTopic));
}
export function resetQuizStore(): void {
  publish(emptyQuizStore());
}
export function subscribeQuizStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
