import { useMemo, useState, useSyncExternalStore } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { Button, Panel } from '@/design/components';
import { EmptyState } from '@/design/states/States';
import { QUESTION_BANK, type QuizQuestion } from '@/content/quizBank';
import { dueCards, flashcardLod, type CardState, type Grade } from '@/sim/srs';
import { cardFor, getQuizStore, gradeFlashcard, subscribeQuizStore } from './quizStore';

export function FlashcardsSection() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const tier: QualityTier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const lod = flashcardLod(tier);
  const store = useSyncExternalStore(subscribeQuizStore, getQuizStore, getQuizStore);
  const [now] = useState(() => Date.now());
  const [revealed, setRevealed] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  const allCards = useMemo(() => QUESTION_BANK.map((q) => cardFor(store, q.id, now)), [store, now]);
  const due = dueCards(allCards, Date.now()).slice(0, lod.maxDue);
  const active: CardState | undefined = due[0];
  const question: QuizQuestion | undefined = active
    ? QUESTION_BANK.find((q) => q.id === active.id)
    : undefined;

  if (!question || !active) {
    return (
      <Panel title={t('flash.title')}>
        <EmptyState
          title={t('flash.caughtUp')}
          body={t('flash.caughtUpBody', { count: lod.maxDue })}
        />
        <p className="badge">{t('flash.dueCount', { count: due.length })}</p>
      </Panel>
    );
  }

  const answer = question.options[question.correctIndex]!;
  const gradeLabels: [Grade, string][] = [
    [0, t('flash.grade.again')],
    [1, t('flash.grade.hard')],
    [2, t('flash.grade.good')],
    [3, t('flash.grade.easy')],
  ];

  const rate = (grade: Grade) => {
    gradeFlashcard(question.id, grade);
    setReviewed((r) => r + 1);
    setRevealed(false);
  };

  return (
    <Panel title={t('flash.title')}>
      <p>{t('flash.hint')}</p>
      <div className="row">
        <span className="badge" data-testid="flash-due">
          {t('flash.dueCount', { count: due.length })}
        </span>
        <span className="badge">
          {t(`quiz.topic.${question.topic}` as Parameters<typeof t>[0])}
        </span>
        <span className="badge">{t('flash.reviewed', { count: reviewed })}</span>
      </div>
      <div className="state-card" data-testid="flash-card" aria-live="polite">
        <h3>{locale === 'fa' ? question.prompt.fa : question.prompt.en}</h3>
        {revealed ? (
          <>
            <p>
              <strong>{locale === 'fa' ? answer.fa : answer.en}</strong>
            </p>
            <p>{locale === 'fa' ? question.explanation.fa : question.explanation.en}</p>
            <a href={question.explorer}>{t('quiz.exploreLink')}</a>
          </>
        ) : (
          <p>{t('flash.hidden')}</p>
        )}
      </div>
      {!revealed ? (
        <Button variant="primary" onClick={() => setRevealed(true)} data-testid="flash-reveal">
          {t('flash.showAnswer')}
        </Button>
      ) : (
        <div className="row" role="group" aria-label={t('flash.confidence')}>
          {gradeLabels.map(([grade, label]) => (
            <Button key={grade} onClick={() => rate(grade)} data-testid={`flash-grade-${grade}`}>
              {label}
            </Button>
          ))}
        </div>
      )}
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('flash.note')}
      </p>
    </Panel>
  );
}
