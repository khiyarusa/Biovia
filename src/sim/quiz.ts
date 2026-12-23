import { mulberry32 } from '@/lib/rng';
import type { QuizQuestion, QuizTopic } from '@/content/quizBank';

export type QuizMode = 'quick' | 'topic' | 'exam';

export interface QuizOptions {
  mode: QuizMode;
  topic?: QuizTopic;
  seed?: number;
  timed?: boolean;
}

export interface QuizRun {
  mode: QuizMode;
  questions: QuizQuestion[];
  timeLimitSeconds: number | null;
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

export function timeLimitFor(mode: QuizMode, timed: boolean): number | null {
  if (!timed) return null;
  if (mode === 'exam') return 600;
  if (mode === 'quick') return 180;
  return null;
}

/** Build a deterministic quiz run for quick 5, topic test or optional timed exam. */
export function buildQuiz(questions: QuizQuestion[], opts: QuizOptions): QuizRun {
  const rng = mulberry32(opts.seed ?? 7);
  let pool = questions;
  if (opts.mode === 'topic') {
    const topic = opts.topic ?? 'body';
    pool = questions.filter((q) => q.topic === topic);
  }
  const count = opts.mode === 'quick' ? 5 : opts.mode === 'topic' ? 10 : 20;
  const picked = shuffle(pool, rng).slice(0, Math.min(count, pool.length));
  return {
    mode: opts.mode,
    questions: picked,
    timeLimitSeconds: timeLimitFor(opts.mode, Boolean(opts.timed)),
  };
}

export interface QuizResult {
  total: number;
  answered: number;
  correct: number;
  percent: number;
  byTopic: Record<string, { correct: number; total: number }>;
}

export function scoreQuiz(answers: (number | null)[], questions: QuizQuestion[]): QuizResult {
  const byTopic: Record<string, { correct: number; total: number }> = {};
  let correct = 0;
  let answered = 0;
  questions.forEach((q, i) => {
    const topic = (byTopic[q.topic] ??= { correct: 0, total: 0 });
    topic.total++;
    const pick = answers[i];
    if (pick !== null && pick !== undefined) {
      answered++;
      if (pick === q.correctIndex) {
        correct++;
        topic.correct++;
      }
    }
  });
  return {
    total: questions.length,
    answered,
    correct,
    percent: questions.length ? Math.round((correct / questions.length) * 100) : 0,
    byTopic,
  };
}

export function answerFeedback(
  question: QuizQuestion,
  selectedIndex: number,
): { correct: boolean; explanation: QuizQuestion['explanation']; explorer: string } {
  return {
    correct: selectedIndex === question.correctIndex,
    explanation: question.explanation,
    explorer: question.explorer,
  };
}
