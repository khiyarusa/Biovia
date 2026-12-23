import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Panel, Progress, Slider } from '@/design/components';
import { stomataState } from '@/sim/plants';

export function StomataTab() {
  const { t } = useI18n();
  const [light, setLight] = useState(70);
  const [water, setWater] = useState(60);
  const [co2, setCo2] = useState(40);
  const result = useMemo(() => stomataState({ light, water, co2 }), [light, water, co2]);
  const gap = 4 + result.openness * 26;

  return (
    <Panel title={t('plant.stomata.title')}>
      <p>{t('plant.stomata.hint')}</p>
      <Slider
        label={t('plant.photo.light')}
        value={light}
        min={0}
        max={100}
        onChange={setLight}
        valueText={`${light}%`}
      />
      <Slider
        label={t('plant.photo.water')}
        value={water}
        min={0}
        max={100}
        onChange={setWater}
        valueText={`${water}%`}
      />
      <Slider
        label={t('plant.photo.co2')}
        value={co2}
        min={0}
        max={100}
        onChange={setCo2}
        valueText={`${co2}%`}
      />
      <svg
        viewBox="0 0 300 150"
        role="img"
        aria-label={t('plant.stomata.diagram')}
        data-testid="stomata-svg"
        style={{
          inlineSize: 'min(420px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <rect
          x={150 - gap / 2 - 80}
          y={40}
          width={80}
          height={70}
          rx={30}
          fill="#86efac"
          stroke="#166534"
          strokeWidth={3}
        />
        <rect
          x={150 + gap / 2}
          y={40}
          width={80}
          height={70}
          rx={30}
          fill="#86efac"
          stroke="#166534"
          strokeWidth={3}
        />
        <ellipse cx={128} cy={75} rx={10} ry={16} fill="#166534" />
        <ellipse cx={172} cy={75} rx={10} ry={16} fill="#166534" />
        {result.openness > 0.25 && (
          <path
            d={`M ${150 - gap / 2} 62 Q 150 ${75 - result.openness * 18} ${150 + gap / 2} 62`}
            fill="none"
            stroke="#0d9488"
            strokeWidth={2}
          />
        )}
      </svg>
      <div className="state-card" data-testid="stomata-result" aria-live="polite">
        <p>
          {t('plant.stomata.state')}:{' '}
          <strong>{t(`plant.stomata.${result.state}` as Parameters<typeof t>[0])}</strong>
        </p>
        <p className="badge">
          {t('plant.stomata.opening')}: {Math.round(result.openness * 100)}%
        </p>
        <p className="badge">
          {t('plant.stomata.transpiration')}: {result.transpiration}
        </p>
        <Progress value={result.openness * 100} label={t('plant.stomata.opening')} />
      </div>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('plant.stomata.note')} <span className="badge">{t('honesty.simplification')}</span>
      </p>
    </Panel>
  );
}
