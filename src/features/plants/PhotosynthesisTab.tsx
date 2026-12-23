import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Panel, Slider } from '@/design/components';
import { photosynthesis } from '@/sim/plants';

export function PhotosynthesisTab() {
  const { t } = useI18n();
  const [light, setLight] = useState(70);
  const [co2, setCo2] = useState(50);
  const [water, setWater] = useState(70);

  const result = useMemo(() => photosynthesis({ light, co2, water }), [light, co2, water]);
  const curve = Array.from({ length: 21 }, (_, i) => {
    const x = i * 5;
    const r = photosynthesis({
      light: result.limitingFactor === 'light' ? x : light,
      co2: result.limitingFactor === 'co2' ? x : co2,
      water: result.limitingFactor === 'water' ? x : water,
    });
    return { x, gross: r.gross };
  });
  const path = curve
    .map((p) => `${20 + (p.x / 100) * 260},${100 - (p.gross / 100) * 80}`)
    .join(' ');
  const factors = result.factors;

  return (
    <Panel title={t('plant.photo.title')}>
      <p>{t('plant.photo.hint')}</p>
      <Slider
        label={t('plant.photo.light')}
        value={light}
        min={0}
        max={100}
        onChange={setLight}
        valueText={`${light}%`}
      />
      <Slider
        label={t('plant.photo.co2')}
        value={co2}
        min={0}
        max={100}
        onChange={setCo2}
        valueText={`${co2}%`}
      />
      <Slider
        label={t('plant.photo.water')}
        value={water}
        min={0}
        max={100}
        onChange={setWater}
        valueText={`${water}%`}
      />
      <div className="state-card" data-testid="photosynthesis-result" aria-live="polite">
        <p className="badge">
          {t('plant.photo.net')}: {result.net}
        </p>
        <p className="badge">
          {t('plant.photo.o2')}: {result.o2}
        </p>
        <p className="badge">
          {t('plant.photo.glucose')}: {result.glucose}
        </p>
        <p>
          {t('plant.photo.limiting')}:{' '}
          <strong>
            {t(`plant.photo.factor.${result.limitingFactor}` as Parameters<typeof t>[0])}
          </strong>
        </p>
        {light === 0 && <p>{t('plant.photo.darkness')}</p>}
      </div>
      <div className="row" role="img" aria-label={t('plant.photo.factorBars')}>
        {(['light', 'co2', 'water'] as const).map((f) => (
          <div key={f} className="field" style={{ flexDirection: 'column' }}>
            <span>
              {t(`plant.photo.factor.${f}` as Parameters<typeof t>[0])}:{' '}
              {Math.round(factors[f] * 100)}%
            </span>
            <div className="progress-track" style={{ inlineSize: '8rem' }}>
              <div className="progress-fill" style={{ inlineSize: `${factors[f] * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <h3>{t('plant.photo.graph')}</h3>
      <svg
        viewBox="0 0 300 120"
        role="img"
        aria-label={t('plant.photo.graph')}
        data-testid="photosynthesis-graph"
        style={{
          inlineSize: 'min(420px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <polyline points={path} fill="none" stroke="#15803d" strokeWidth="3" />
      </svg>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('plant.photo.note')} <span className="badge">{t('honesty.simplification')}</span>
      </p>
    </Panel>
  );
}
