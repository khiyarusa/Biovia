import { useEffect, useState, useSyncExternalStore } from 'react';
import { useI18n } from '@/lib/i18n';
import { emitAppEvent } from '@/lib/events';
import { Button, Panel, Progress } from '@/design/components';
import { MISSIONS, MISSION_PATHS, type Mission, type MissionPathId } from '@/content/missions';
import {
  computeBadges,
  getProgress,
  isObjectiveDone,
  missionPercent,
  pathCompleted,
  resetProgress,
  selectMission,
  subscribeProgress,
} from './progress';

function MissionRunner({
  mission,
  onBack,
  locale,
  t,
}: {
  mission: Mission;
  onBack: () => void;
  locale: 'en' | 'fa';
  t: ReturnType<typeof useI18n>['t'];
}) {
  const state = useSyncExternalStore(subscribeProgress, getProgress, getProgress);
  const [hintTier, setHintTier] = useState(0);
  const [wrongAnswer, setWrongAnswer] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<Record<string, number>>({});
  const complete = state.completed.includes(mission.id);
  const pct = missionPercent(state, mission);

  const answerObjective = (
    objectiveId: string,
    target: string,
    correctIndex: number,
    optionIndex: number,
  ) => {
    const correct = optionIndex === correctIndex;
    setSelectedOption((s) => ({ ...s, [objectiveId]: optionIndex }));
    if (!correct) {
      setWrongAnswer(objectiveId);
      emitAppEvent({ type: 'answer', target, correct: false });
      return;
    }
    setWrongAnswer(null);
    emitAppEvent({ type: 'answer', target, correct: true });
  };

  return (
    <Panel
      title={`${locale === 'fa' ? mission.title.fa : mission.title.en}`}
      onClose={onBack}
      closeLabel={t('missions.backToPath')}
    >
      <p>{locale === 'fa' ? mission.goal.fa : mission.goal.en}</p>
      <p className="badge">
        {t('missions.xp')}: {mission.xp}
      </p>
      <Progress
        value={pct}
        label={t('missions.progressFor', {
          title: locale === 'fa' ? mission.title.fa : mission.title.en,
        })}
      />
      <h3>{t('missions.objectives')}</h3>
      <ul>
        {mission.objectives.map((o) => {
          const done = isObjectiveDone(state, mission.id, o.id);
          return (
            <li key={o.id} data-testid={`objective-${o.id}`}>
              <span aria-hidden="true">{done ? '✓' : '○'}</span>{' '}
              {done ? t('missions.done') : t('missions.todo')}:{' '}
              {locale === 'fa' ? o.label.fa : o.label.en}
              {o.kind === 'answer' && o.check && !done && (
                <div className="state-card" data-testid={`check-${o.id}`}>
                  <p>{locale === 'fa' ? o.check.question.fa : o.check.question.en}</p>
                  <div
                    className="row"
                    role="group"
                    aria-label={locale === 'fa' ? o.check.question.fa : o.check.question.en}
                  >
                    {o.check.options.map((opt, idx) => (
                      <Button
                        key={idx}
                        variant={selectedOption[o.id] === idx ? 'primary' : 'default'}
                        aria-pressed={selectedOption[o.id] === idx}
                        onClick={() => answerObjective(o.id, o.target, o.check!.correctIndex, idx)}
                      >
                        {locale === 'fa' ? opt.fa : opt.en}
                      </Button>
                    ))}
                  </div>
                  {wrongAnswer === o.id && <p role="status">{t('missions.answerWrong')}</p>}
                </div>
              )}
              {o.kind !== 'answer' && !done && (
                <div>
                  <Button
                    data-testid={`action-${o.id}`}
                    onClick={() =>
                      emitAppEvent({
                        type: o.kind === 'select-part' ? 'select-part' : 'run-sim',
                        target: o.target,
                      })
                    }
                  >
                    {o.kind === 'select-part'
                      ? t('missions.action.selectPart')
                      : t('missions.action.runSim')}
                    : {locale === 'fa' ? o.label.fa : o.label.en}
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="row">
        <Button
          variant="ghost"
          onClick={() => setHintTier((h) => Math.min(mission.hints.length, h + 1))}
        >
          {t('missions.showHint', {
            current: Math.min(mission.hints.length, hintTier + 1),
            total: mission.hints.length,
          })}
        </Button>
        {hintTier > 0 && (
          <Button variant="ghost" onClick={() => setHintTier(0)}>
            {t('missions.hideHints')}
          </Button>
        )}
      </div>
      {hintTier > 0 && (
        <ol data-testid="mission-hints">
          {mission.hints.slice(0, hintTier).map((h, i) => (
            <li key={i}>{locale === 'fa' ? h.fa : h.en}</li>
          ))}
        </ol>
      )}
      {complete && (
        <p className="state-card" role="status" data-testid="mission-complete">
          {t('missions.complete', { xp: mission.xp })}
        </p>
      )}
      <div className="row">
        <Button onClick={onBack}>{t('missions.backToPath')}</Button>
      </div>
    </Panel>
  );
}

export function MissionsPage() {
  const { t, locale } = useI18n();
  const state = useSyncExternalStore(subscribeProgress, getProgress, getProgress);
  const [pathId, setPathId] = useState<MissionPathId>('curious');
  const [activeId, setActiveId] = useState<string | null>(state.lastMissionId);
  const [showReset, setShowReset] = useState(false);
  const path = MISSION_PATHS.find((p) => p.id === pathId) ?? MISSION_PATHS[0]!;
  const active = activeId ? (MISSIONS.find((m) => m.id === activeId) ?? null) : null;
  const badges = computeBadges(state);
  const missions = path.missionIds
    .map((id) => MISSIONS.find((m) => m.id === id))
    .filter((m): m is Mission => Boolean(m));

  useEffect(() => {
    if (state.lastMissionId) setActiveId((cur) => cur ?? state.lastMissionId);
  }, [state.lastMissionId]);

  const open = (id: string) => {
    selectMission(id);
    setActiveId(id);
  };

  return (
    <main id="main-content" tabIndex={-1} className="cell-explorer" data-testid="missions">
      <div className="stack">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ marginBlockEnd: 0 }}>{t('missions.title')}</h2>
            <p style={{ margin: 0, color: 'var(--color-muted)' }}>{t('missions.subtitle')}</p>
          </div>
          <div className="row">
            <span className="badge" data-testid="mission-xp">
              {t('missions.xp')}: {state.xp}
            </span>
            <span className="badge" data-testid="mission-count">
              {state.completed.length}/{MISSIONS.length} {t('missions.completedLabel')}
            </span>
          </div>
        </div>
        <div className="row" data-testid="mission-badges" aria-label={t('missions.badges')}>
          <strong>{t('missions.badges')}:</strong>
          {badges.length === 0 ? (
            <span className="badge">{t('missions.noBadges')}</span>
          ) : (
            badges.map((b) => (
              <span key={b} className="badge">
                {t(`missions.badge.${b}` as Parameters<typeof t>[0])}
              </span>
            ))
          )}
        </div>
        {state.lastMissionId && !active && (
          <div>
            <Button variant="primary" onClick={() => open(state.lastMissionId!)}>
              {t('missions.resume')}:{' '}
              {MISSIONS.find((m) => m.id === state.lastMissionId)?.title[locale]}
            </Button>
          </div>
        )}

        {active ? (
          <MissionRunner mission={active} onBack={() => setActiveId(null)} locale={locale} t={t} />
        ) : (
          <>
            <div className="row" role="tablist" aria-label={t('missions.paths')}>
              {MISSION_PATHS.map((p) => (
                <Button
                  key={p.id}
                  role="tab"
                  aria-selected={pathId === p.id}
                  variant={pathId === p.id ? 'primary' : 'default'}
                  onClick={() => setPathId(p.id)}
                  data-testid={`path-tab-${p.id}`}
                >
                  {p.title[locale]} ({pathCompleted(state, p.id)}/{p.missionIds.length})
                </Button>
              ))}
            </div>
            <div className="state-card" data-testid="path-summary">
              <strong>
                {path.title[locale]} — {path.audience[locale]}
              </strong>
              <p>{path.summary[locale]}</p>
            </div>
            <div className="kit-grid" data-testid="mission-list">
              {missions.map((m) => {
                const done = state.completed.includes(m.id);
                const pct = missionPercent(state, m);
                return (
                  <article key={m.id} className="panel" data-testid={`mission-card-${m.id}`}>
                    <strong>
                      {done ? '✓ ' : ''}
                      {m.title[locale]}
                    </strong>
                    <p style={{ fontSize: 'var(--text-small)' }}>{m.goal[locale]}</p>
                    <p className="badge">
                      {t('missions.xp')}: {m.xp} · {pct}%
                    </p>
                    <Progress value={pct} label={m.title[locale]} />
                    <div>
                      <Button variant={done ? 'default' : 'primary'} onClick={() => open(m.id)}>
                        {done
                          ? t('missions.review')
                          : pct > 0
                            ? t('missions.continue')
                            : t('missions.start')}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
        <div className="row">
          {!showReset ? (
            <Button variant="ghost" onClick={() => setShowReset(true)}>
              {t('missions.reset')}
            </Button>
          ) : (
            <div className="state-card" role="alert">
              <p>{t('missions.resetConfirm')}</p>
              <div className="row">
                <Button
                  variant="danger"
                  onClick={() => {
                    resetProgress();
                    setActiveId(null);
                    setShowReset(false);
                  }}
                >
                  {t('missions.resetYes')}
                </Button>
                <Button onClick={() => setShowReset(false)}>{t('missions.resetCancel')}</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
