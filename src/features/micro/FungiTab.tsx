import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { Button, Panel } from '@/design/components';
import { EmptyState } from '@/design/states/States';
import { FUNGUS_LIFECYCLE, FUNGUS_ROLES } from '@/content/micro';
import { decomposeStep, growHyphae, initialHyphae, microLod, type HyphaSegment } from '@/sim/micro';

export function FungiTab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const tier: QualityTier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const lod = microLod(tier);
  const [segments, setSegments] = useState<HyphaSegment[]>(initialHyphae);
  const [matter, setMatter] = useState(100);
  const [stage, setStage] = useState(0);

  const grow = () => setSegments((s) => growHyphae(s, 12, s.length + 1, lod.maxHyphaeSegments));
  const reset = () => {
    setSegments(initialHyphae());
    setMatter(100);
    setStage(0);
  };
  const active = FUNGUS_LIFECYCLE[stage] ?? FUNGUS_LIFECYCLE[0]!;

  return (
    <Panel title={t('micro.fungi.title')}>
      <p>{t('micro.fungi.hint')}</p>
      <div className="row">
        <Button variant="primary" onClick={grow}>
          {t('micro.fungi.grow')}
        </Button>
        <Button variant="ghost" onClick={reset}>
          {t('micro.fungi.reset')}
        </Button>
      </div>
      <svg
        viewBox="0 0 300 200"
        role="img"
        aria-label={t('micro.fungi.network')}
        data-testid="hyphae-network"
        style={{
          inlineSize: 'min(360px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        {segments.map((s, i) => (
          <line
            key={i}
            x1={s.x1}
            y1={s.y1}
            x2={s.x2}
            y2={s.y2}
            stroke="#a16207"
            strokeWidth={Math.max(1.5, 3.5 - s.depth * 0.3)}
            strokeLinecap="round"
          />
        ))}
      </svg>
      <p className="badge" data-testid="fungi-segments">
        {t('micro.fungi.segments')}: {segments.length}
      </p>
      <p className="badge" data-testid="fungi-matter">
        {t('micro.fungi.matter')}: {Math.round(matter)}%
      </p>
      {matter <= 0 ? (
        <EmptyState title={t('micro.fungi.emptyTitle')} body={t('micro.fungi.emptyBody')} />
      ) : (
        <Button onClick={() => setMatter((m) => decomposeStep(m, 0.6))}>
          {t('micro.fungi.decompose')}
        </Button>
      )}
      <h3>{t('micro.fungi.lifecycle')}</h3>
      <div className="state-card" data-testid="fungus-lifecycle" aria-live="polite">
        <strong>
          {stage + 1}/{FUNGUS_LIFECYCLE.length} —{' '}
          {locale === 'fa' ? active.name.fa : active.name.en}
        </strong>
        <p>{locale === 'fa' ? active.detail.fa : active.detail.en}</p>
      </div>
      <Button
        onClick={() => setStage((s) => Math.min(FUNGUS_LIFECYCLE.length - 1, s + 1))}
        disabled={stage === FUNGUS_LIFECYCLE.length - 1}
      >
        {t('micro.fungi.next')}
      </Button>
      {lod.showRoleCards && (
        <>
          <h3>{t('micro.fungi.roles')}</h3>
          <div className="kit-grid">
            {FUNGUS_ROLES.map((r) => (
              <article key={r.id} className="panel">
                <strong>{locale === 'fa' ? r.name.fa : r.name.en}</strong>
                <p style={{ fontSize: 'var(--text-small)' }}>
                  {locale === 'fa' ? r.detail.fa : r.detail.en}
                </p>
                <span className="badge">{r.label}</span>
              </article>
            ))}
          </div>
        </>
      )}
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('micro.fungi.note')} <span className="badge">{t('honesty.simplification')}</span>
      </p>
    </Panel>
  );
}
