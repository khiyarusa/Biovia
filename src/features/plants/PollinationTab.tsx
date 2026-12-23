import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { Button, Panel, Slider, Toggle } from '@/design/components';
import { EmptyState } from '@/design/states/States';
import { FLOWER_PARTS, SEED_DISPERSAL } from '@/content/plants';
import { plantLod, pollinationOutcome } from '@/sim/plants';

export function PollinationTab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const tier: QualityTier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const lod = plantLod(tier);
  const [flowers, setFlowers] = useState(4);
  const [bees, setBees] = useState(2);
  const [covered, setCovered] = useState(false);
  const [beePos, setBeePos] = useState(0);
  const [resets, setResets] = useState(0);
  const safeFlowers = Math.min(flowers, 8);
  const safeBees = Math.min(bees, lod.maxBees);
  const outcome = pollinationOutcome({ flowers: safeFlowers, bees: safeBees, covered });

  return (
    <Panel title={t('plant.pollination.title')}>
      <p>{t('plant.pollination.hint')}</p>
      <Slider
        label={t('plant.pollination.flowers')}
        value={safeFlowers}
        min={1}
        max={8}
        onChange={setFlowers}
        valueText={`${safeFlowers}`}
      />
      <Slider
        label={t('plant.pollination.bees')}
        value={safeBees}
        min={0}
        max={lod.maxBees}
        onChange={setBees}
        valueText={`${safeBees}`}
      />
      <Toggle label={t('plant.pollination.covered')} checked={covered} onChange={setCovered} />
      <div className="row">
        <Button
          variant="primary"
          onClick={() => setBeePos((p) => (p + 1) % Math.max(1, safeFlowers))}
        >
          {t('plant.pollination.send')}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setFlowers(4);
            setBees(2);
            setCovered(false);
            setBeePos(0);
            setResets((r) => r + 1);
          }}
        >
          {t('plant.pollination.reset')}
        </Button>
      </div>
      <svg
        viewBox="0 0 320 150"
        role="img"
        aria-label={t('plant.pollination.diagram')}
        data-testid="pollination-svg"
        style={{
          inlineSize: 'min(440px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        {Array.from({ length: safeFlowers }, (_, i) => {
          const x = 30 + (i * 260) / Math.max(1, safeFlowers - 1 || 1);
          const pollinated = i < outcome.pollinated;
          return (
            <g key={i}>
              <line x1={x} y1={130} x2={x} y2={85} stroke="#15803d" strokeWidth={3} />
              <circle cx={x} cy={75} r={14} fill={pollinated ? '#f59e0b' : '#f472b6'} />
              <circle cx={x} cy={75} r={5} fill="#facc15" />
              {lod.showFlowerLabels && (
                <text x={x} y={145} fontSize={10} textAnchor="middle" fill="currentColor">
                  {pollinated ? '✓' : i + 1}
                </text>
              )}
            </g>
          );
        })}
        <g
          style={{
            transform: `translateX(${30 + (beePos * 260) / Math.max(1, safeFlowers - 1 || 1) - 30}px)`,
            transition: 'transform 0.3s ease',
          }}
        >
          <ellipse cx={30} cy={55} rx={8} ry={5} fill="#111827" />
          <rect x={28} y={51} width={7} height={5} fill="#facc15" />
          <ellipse cx={22} cy={52} rx={5} ry={3} fill="#ffffff" opacity={0.8} />
        </g>
        {covered && (
          <rect x={10} y={50} width={300} height={70} rx={12} fill="#94a3b8" opacity={0.35} />
        )}
      </svg>
      <p className="badge" data-testid="pollination-result" aria-live="polite">
        {t('plant.pollination.result', {
          pollinated: outcome.pollinated,
          seeds: outcome.seeds,
        })}
      </p>
      {outcome.seeds === 0 && (
        <EmptyState
          title={t('plant.pollination.emptyTitle')}
          body={t('plant.pollination.emptyBody')}
        />
      )}
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('plant.pollination.note')} · {resets >= 0 ? '' : ''}
        <span className="badge">{t('honesty.simplification')}</span>
      </p>

      <h3>{t('plant.pollination.anatomy')}</h3>
      <div className="kit-grid">
        {FLOWER_PARTS.map((p) => (
          <article key={p.id} className="panel" data-testid={`flower-part-${p.id}`}>
            <strong>{locale === 'fa' ? p.name.fa : p.name.en}</strong>
            <p style={{ fontSize: 'var(--text-small)' }}>
              {locale === 'fa' ? p.role.fa : p.role.en}
            </p>
          </article>
        ))}
      </div>
      <h3>{t('plant.pollination.dispersal')}</h3>
      <div className="kit-grid">
        {SEED_DISPERSAL.map((d) => (
          <article key={d.id} className="panel" data-testid={`dispersal-${d.id}`}>
            <strong>{locale === 'fa' ? d.name.fa : d.name.en}</strong>
            <p style={{ fontSize: 'var(--text-small)' }}>
              {locale === 'fa' ? d.detail.fa : d.detail.en}
            </p>
            <span className="badge">{locale === 'fa' ? d.example.fa : d.example.en}</span>
          </article>
        ))}
      </div>
    </Panel>
  );
}
