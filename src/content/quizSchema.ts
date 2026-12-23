import { z } from 'zod';

const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });

export const quizQuestionSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  topic: z.enum([
    'body',
    'cell',
    'genetics',
    'dna',
    'physiology',
    'ecology',
    'evolution',
    'micro',
    'plants',
  ]),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  misconception: z.string().min(1).optional(),
  prompt: localized,
  options: z.array(localized).min(2).max(5),
  correctIndex: z.number().int().nonnegative(),
  explanation: localized,
  explorer: z.string().regex(/^#\/explore\//),
});

export function validateQuizBank(raw: unknown, minQuestions = 300) {
  const questions = z.array(quizQuestionSchema).parse(raw);
  const ids = new Set<string>();
  const byTopic = new Map<string, number>();
  for (const q of questions) {
    if (ids.has(q.id)) throw new Error(`Duplicate question id: ${q.id}`);
    ids.add(q.id);
    if (q.correctIndex >= q.options.length)
      throw new Error(`Question ${q.id} has correctIndex outside options`);
    const seenOptions = new Set(q.options.map((o) => `${o.en}|${o.fa}`));
    if (seenOptions.size !== q.options.length)
      throw new Error(`Question ${q.id} has duplicate options`);
    byTopic.set(q.topic, (byTopic.get(q.topic) ?? 0) + 1);
  }
  if (questions.length < minQuestions)
    throw new Error(`Expected at least ${minQuestions} questions, found ${questions.length}`);
  const topics = [
    'body',
    'cell',
    'genetics',
    'dna',
    'physiology',
    'ecology',
    'evolution',
    'micro',
    'plants',
  ];
  for (const topic of topics)
    if ((byTopic.get(topic) ?? 0) < 10)
      throw new Error(`Topic ${topic} needs at least 10 questions`);
  return { questions, byTopic };
}
