import { useMemo, useState, useSyncExternalStore } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Progress } from '@/design/components';
import { QUESTION_BANK, QUIZ_TOPICS, type QuizQuestion, type QuizTopic } from '@/content/quizBank';
import { MISSIONS } from '@/content/missions';
import { answerFeedback, buildQuiz, scoreQuiz, type QuizMode } from '@/sim/quiz';
import { getQuizStore, masteryByTopic, saveQuizResults, subscribeQuizStore } from './quizStore';

const RECOMMENDED_MISSION: Record<string, string> = {
  body: 'curious-heart',
  cell: 'school-cell',
  genetics: 'school-genetics',
  dna: 'school-dna',
  physiology: 'school-heart',
  ecology: 'school-ecology',
  evolution: 'school-evolution',
  micro: 'school-micro',
  plants: 'school-photo',
};

function QuizRunner({
  questions,
  mode,
  timeLimitSeconds,
  onExit,
}: {
  questions: QuizQuestion[];
  mode: QuizMode;
  timeLimitSeconds: number | null;
  onExit: () => void;
}) {
  const { t, locale } = useI18n();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const q = questions[index]!;
  const store = useSyncExternalStore(subscribeQuizStore, getQuizStore, getQuizStore);
  const result = useMemo(() => scoreQuiz(answers, questions), [answers, questions]);
  const mastery = masteryByTopic(store);
  const weakTopics = Object.entries(result.byTopic)
    .filter(([, stats]) => stats.correct / Math.max(1, stats.total) < 0.6)
    .map(([topic]) => topic);
  const feedback = selected !== null ? answerFeedback(q, selected) : null;

  const choose = (option: number) => {
    if (selected !== null) return;
    setSelected(option);
    setAnswers((prev) => prev.map((a, i) => (i === index ? option : a)));
  };
  const next = () => {
    if (index + 1 >= questions.length) {
      saveQuizResults(scoreQuiz(answers, questions).byTopic);
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  if (done) {
    return (
      <Panel title={t('quiz.results.title')}>
        <div className="state-card" data-testid="quiz-results">
          <p>
            {t('quiz.results.score', { correct: result.correct, total: result.total })} ·{' '}
            {result.percent}%
          </p>
          <Progress
            value={result.percent}
            label={t('quiz.results.score', { correct: result.correct, total: result.total })}
          />
          <h3>{t('quiz.results.byTopic')}</h3>
          <ul>
            {Object.entries(result.byTopic).map(([topic, stats]) => (
              <li key={topic}>
                {t(`quiz.topic.${topic}` as Parameters<typeof t>[0])}: {stats.correct}/{stats.total}
              </li>
            ))}
          </ul>
          <h3>{t('quiz.results.mastery')}</h3>
          <ul data-testid="quiz-mastery">
            {Object.entries(mastery).map(([topic, pct]) => (
              <li key={topic}>
                {t(`quiz.topic.${topic}` as Parameters<typeof t>[0])}: {pct}%
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
            {t('quiz.results.statsNote')}
          </p>
          <h3>{t('quiz.results.weak')}</h3>
          {weakTopics.length === 0 ? (
            <p>{t('quiz.results.noWeak')}</p>
          ) : (
            <ul data-testid="quiz-weak-spots">
              {weakTopics.map((topic) => {
                const missionId = RECOMMENDED_MISSION[topic];
                const mission = MISSIONS.find((m) => m.id === missionId);
                return (
                  <li key={topic}>
                    {t(`quiz.topic.${topic}` as Parameters<typeof t>[0])} —{' '}
                    {mission ? (
                      <a href="#/missions">
                        {t('quiz.results.recommend')}: {mission.title[locale]}
                      </a>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <div className="row">
          <Button variant="primary" onClick={onExit}>
            {t('quiz.back')}
          </Button>
        </div>
      </Panel>
    );
  }

  return (
    <Panel
      title={t(`quiz.mode.${mode}` as Parameters<typeof t>[0])}
      onClose={onExit}
      closeLabel={t('quiz.back')}
    >
      <div className="row">
        <span className="badge" data-testid="quiz-progress">
          {t('quiz.questionOf', { current: index + 1, total: questions.length })}
        </span>
        <span className="badge">
          {t(`quiz.topic.${q.topic}` as Parameters<typeof t>[0])} ·{' '}
          {t(`quiz.difficulty.${q.difficulty}` as Parameters<typeof t>[0])}
        </span>
        {timeLimitSeconds && (
          <span className="badge">
            {t('quiz.timedLimit', { minutes: Math.round(timeLimitSeconds / 60) })}
          </span>
        )}
      </div>
      <h3>{locale === 'fa' ? q.prompt.fa : q.prompt.en}</h3>
      <div role="group" aria-label={locale === 'fa' ? q.prompt.fa : q.prompt.en}>
        {q.options.map((option, i) => {
          const isPicked = selected === i;
          const revealed = selected !== null;
          const isCorrect = i === q.correctIndex;
          return (
            <div key={i} style={{ marginBlockEnd: '0.5rem' }}>
              <Button
                variant={isPicked ? 'primary' : 'default'}
                aria-pressed={isPicked}
                disabled={revealed}
                data-testid={`quiz-option-${i}`}
                onClick={() => choose(i)}
              >
                {revealed ? (isCorrect ? '✓ ' : isPicked ? '✗ ' : '') : ''}
                {locale === 'fa' ? option.fa : option.en}
              </Button>
            </div>
          );
        })}
      </div>
      {feedback && (
        <div className="state-card" role="status" data-testid="quiz-feedback">
          <strong>{feedback.correct ? t('quiz.correct') : t('quiz.incorrect')}</strong>
          <p>{locale === 'fa' ? feedback.explanation.fa : feedback.explanation.en}</p>
          <a href={feedback.explorer}>{t('quiz.exploreLink')}</a>
          <div className="row">
            <Button variant="primary" onClick={next} data-testid="quiz-next">
              {index + 1 >= questions.length ? t('quiz.seeResults') : t('quiz.next')}
            </Button>
          </div>
        </div>
      )}
    </Panel>
  );
}

export function QuizSection() {
  const { t } = useI18n();
  const [mode, setMode] = useState<QuizMode>('quick');
  const [topic, setTopic] = useState<QuizTopic>('body');
  const [timed, setTimed] = useState(false);
  const [seed, setSeed] = useState(7);
  const [run, setRun] = useState<{
    questions: QuizQuestion[];
    timeLimitSeconds: number | null;
    mode: QuizMode;
  } | null>(null);

  const start = () => {
    const built = buildQuiz(QUESTION_BANK, { mode, topic, seed, timed });
    setRun({ questions: built.questions, timeLimitSeconds: built.timeLimitSeconds, mode });
  };

  if (run) {
    return (
      <QuizRunner
        questions={run.questions}
        mode={run.mode}
        timeLimitSeconds={run.timeLimitSeconds}
        onExit={() => setRun(null)}
      />
    );
  }

  return (
    <Panel title={t('quiz.title')}>
      <p>{t('quiz.hint')}</p>
      <div className="row" role="group" aria-label={t('quiz.modes')}>
        {(['quick', 'topic', 'exam'] as const).map((m) => (
          <Button
            key={m}
            variant={mode === m ? 'primary' : 'default'}
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            data-testid={`quiz-mode-${m}`}
          >
            {t(`quiz.mode.${m}` as Parameters<typeof t>[0])}
          </Button>
        ))}
      </div>
      {mode === 'topic' && (
        <label className="field">
          {t('quiz.topicLabel')}
          <select value={topic} onChange={(e) => setTopic(e.target.value as QuizTopic)}>
            {QUIZ_TOPICS.map((tp) => (
              <option key={tp} value={tp}>
                {t(`quiz.topic.${tp}` as Parameters<typeof t>[0])}
              </option>
            ))}
          </select>
        </label>
      )}
      {mode === 'exam' && (
        <label className="field">
          {t('quiz.timedLabel')}
          <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
        </label>
      )}
      <div className="row">
        <Button variant="primary" onClick={start} data-testid="quiz-start">
          {t('quiz.start', { count: mode === 'quick' ? 5 : mode === 'topic' ? 10 : 20 })}
        </Button>
        <Button variant="ghost" onClick={() => setSeed((s) => s + 1)}>
          {t('quiz.newSeed', { seed })}
        </Button>
      </div>
      <p className="badge">{t('quiz.bankSize', { count: QUESTION_BANK.length })}</p>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>{t('quiz.note')}</p>
    </Panel>
  );
}
