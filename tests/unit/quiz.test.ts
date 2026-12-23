import { describe, expect, it } from 'vitest';
import { QUESTION_BANK, QUIZ_TOPICS } from '@/content/quizBank';
import { validateQuizBank } from '@/content/quizSchema';
import { answerFeedback, buildQuiz, scoreQuiz, timeLimitFor } from '@/sim/quiz';

describe('quiz bank and validator', () => {
  it('has at least 300 hand-curated questions with all topics tagged', () => {
    const { questions, byTopic } = validateQuizBank(QUESTION_BANK, 300);
    expect(questions.length).toBeGreaterThanOrEqual(300);
    for (const topic of QUIZ_TOPICS) expect(byTopic.get(topic)).toBeGreaterThanOrEqual(10);
    for (const q of questions) {
      expect(q.prompt.en.trim()).not.toBe('');
      expect(q.prompt.fa.trim()).not.toBe('');
      expect(q.explanation.en.trim()).not.toBe('');
      expect(q.explorer).toMatch(/^#\/explore\//);
    }
  });

  it('validator catches duplicate ids, bad correctIndex and duplicate options', () => {
    const base = QUESTION_BANK[0]!;
    expect(() => validateQuizBank([base], 0)).toThrow(/body needs at least 10/);
    const pool = QUESTION_BANK.slice(0, 400);
    expect(() => validateQuizBank([...pool, base], 0)).toThrow(/Duplicate question/);
    expect(() => validateQuizBank([{ ...pool[0]!, correctIndex: 9 }, ...pool.slice(1)], 0)).toThrow(
      /correctIndex/,
    );
    expect(() =>
      validateQuizBank(
        [{ ...pool[0]!, options: [pool[0]!.options[0]!, pool[0]!.options[0]!] }, ...pool.slice(1)],
        0,
      ),
    ).toThrow(/duplicate options/);
  });
});

describe('quiz modes and scoring', () => {
  it('builds deterministic quick 5, topic 10 and optional timed exam 20', () => {
    const quick = buildQuiz(QUESTION_BANK, { mode: 'quick', seed: 3 });
    expect(quick.questions).toHaveLength(5);
    expect(quick.timeLimitSeconds).toBeNull();
    expect(buildQuiz(QUESTION_BANK, { mode: 'quick', seed: 3 }).questions.map((q) => q.id)).toEqual(
      quick.questions.map((q) => q.id),
    );
    const topic = buildQuiz(QUESTION_BANK, { mode: 'topic', topic: 'evolution', seed: 3 });
    expect(topic.questions).toHaveLength(10);
    expect(topic.questions.every((q) => q.topic === 'evolution')).toBe(true);
    const exam = buildQuiz(QUESTION_BANK, { mode: 'exam', timed: true, seed: 3 });
    expect(exam.questions).toHaveLength(20);
    expect(exam.timeLimitSeconds).toBe(600);
    expect(timeLimitFor('quick', true)).toBe(180);
  });

  it('scores answers per topic and returns explanation + explorer link', () => {
    const run = buildQuiz(QUESTION_BANK, { mode: 'quick', seed: 5 });
    const answers = run.questions.map((q, i) => (i === 0 ? q.correctIndex : null));
    const result = scoreQuiz(answers, run.questions);
    expect(result.total).toBe(5);
    expect(result.answered).toBe(1);
    expect(result.correct).toBe(1);
    expect(result.percent).toBe(20);
    const fb = answerFeedback(run.questions[0]!, run.questions[0]!.correctIndex);
    expect(fb.correct).toBe(true);
    expect(fb.explorer).toMatch(/^#\/explore\//);
    expect(fb.explanation.en.length).toBeGreaterThan(3);
  });
});
