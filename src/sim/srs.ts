import { clamp } from '@/lib/rng';

export type Grade = 0 | 1 | 2 | 3; // again, hard, good, easy

export interface CardState {
  id: string;
  ease: number; // 1.3..2.8
  intervalDays: number; // 0..365
  due: number; // epoch ms
  reps: number;
  lapses: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function newCard(id: string, now: number): CardState {
  return { id, ease: 2.3, intervalDays: 0, due: now, reps: 0, lapses: 0 };
}

/** SM-2-lite scheduling: bounded ease and intervals, Again resets to due now. */
export function gradeCard(card: CardState, grade: Grade, now: number): CardState {
  const ease = clamp(card.ease, 1.3, 2.8);
  if (grade === 0) {
    return {
      ...card,
      ease: Number(Math.max(1.3, ease - 0.2).toFixed(2)),
      intervalDays: 0,
      due: now,
      reps: card.reps + 1,
      lapses: card.lapses + 1,
    };
  }
  let interval: number;
  if (grade === 1) interval = card.intervalDays <= 0 ? 1 : Math.max(1, card.intervalDays * 1.2);
  else if (grade === 2) interval = card.intervalDays <= 0 ? 1 : card.intervalDays * ease;
  else interval = card.intervalDays <= 0 ? 2 : card.intervalDays * ease * 1.3;
  interval = Number(clamp(interval, 1, 180).toFixed(2));
  const nextEase =
    grade === 1 ? Math.max(1.3, ease - 0.05) : grade === 3 ? Math.min(2.8, ease + 0.1) : ease;
  return {
    ...card,
    ease: Number(nextEase.toFixed(2)),
    intervalDays: interval,
    due: now + interval * DAY_MS,
    reps: card.reps + 1,
    lapses: card.lapses,
  };
}

export function dueCards(cards: CardState[], now: number): CardState[] {
  return cards
    .filter((c) => c.due <= now)
    .sort((a, b) => a.due - b.due || a.reps - b.reps || a.id.localeCompare(b.id));
}

export function reviewedToday(cards: CardState[], now: number): number {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  return cards.filter((c) => c.reps > 0 && c.due > start.getTime()).length;
}

export interface FlashcardLod {
  maxDue: number;
  showExtraHint: boolean;
}

export function flashcardLod(tier: 'ultra' | 'high' | 'medium' | 'low' | 'potato'): FlashcardLod {
  if (tier === 'potato') return { maxDue: 5, showExtraHint: false };
  if (tier === 'low') return { maxDue: 10, showExtraHint: false };
  if (tier === 'medium') return { maxDue: 20, showExtraHint: true };
  return { maxDue: 50, showExtraHint: true };
}
