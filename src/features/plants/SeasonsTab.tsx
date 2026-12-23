import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Progress, Slider } from '@/design/components';
import { seasonState } from '@/sim/plants';

const PRESETS: { day: number; temp: number }[] = [
  { day: 15, temp: 24 },
  { day: 12, temp: 14 },
  { day: 9, temp: 10 },
  { day: 6, temp: -2 },
];

export function SeasonsTab() {
  const { t } = useI18n();
  const [day, setDay] = useState(15);
  const [temp, setTemp] = useState(22);
  const [preset, setPreset] = useState(0);
  const result = useMemo(() => seasonState({ dayHours: day, tempC: temp }), [day, temp]);
  const leafCount = result.leafDrop ? (result.season === 'autumn' ? 2 : 0) : 6;

  return (
    <Panel title={t('plant.seasons.title')}>
      <p>{t('plant.seasons.hint')}</p>
      <Slider
        label={t('plant.seasons.day')}
        value={day}
        min={4}
        max={20}
        onChange={setDay}
        valueText={`${day} h`}
      />
      <Slider
        label={t('plant.seasons.temp')}
        value={temp}
        min={-10}
        max={35}
        onChange={setTemp}
        valueText={`${temp} °C`}
      />
      <Button
        onClick={() => {
          const next = (preset + 1) % PRESETS.length;
          setPreset(next);
          setDay(PRESETS[next]!.day);
          setTemp(PRESETS[next]!.temp);
        }}
      >
        {t('plant.seasons.advance')}
      </Button>
      <svg
        viewBox="0 0 300 180"
        role="img"
        aria-label={t('plant.seasons.tree')}
        data-testid="seasons-svg"
        style={{
          inlineSize: 'min(360px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <rect x={130} y={95} width={40} height={75} rx={4} fill="#78350f" />
        {Array.from({ length: leafCount }, (_, i) => {
          const angle = (i / Math.max(1, leafCount)) * Math.PI * 2;
          return (
            <ellipse
              key={i}
              cx={150 + Math.cos(angle) * 42}
              cy={72 + Math.sin(angle) * 30}
              rx={28}
              ry={20}
              fill={result.season === 'autumn' ? '#d97706' : '#16a34a'}
              opacity={0.9}
            />
          );
        })}
        {result.leafDrop && (
          <g fill="#d97706">
            <ellipse cx={80} cy={150} rx={8} ry={4} />
            <ellipse cx={110} cy={165} rx={8} ry={4} />
            <ellipse cx={210} cy={158} rx={8} ry={4} />
          </g>
        )}
        {result.flowering && (
          <g>
            <circle cx={125} cy={62} r={7} fill="#f472b6" />
            <circle cx={170} cy={52} r={7} fill="#f472b6" />
            <circle cx={150} cy={78} r={7} fill="#f472b6" />
          </g>
        )}
      </svg>
      <div className="state-card" data-testid="seasons-result" aria-live="polite">
        <p>
          {t('plant.seasons.season')}:{' '}
          <strong>{t(`plant.seasons.${result.season}` as Parameters<typeof t>[0])}</strong>
        </p>
        <p>
          {t('plant.seasons.growth')}: {Math.round(result.growth * 100)}%
        </p>
        <Progress value={result.growth * 100} label={t('plant.seasons.growth')} />
        <p>
          {t('plant.seasons.flowering')}:{' '}
          {result.flowering ? t('plant.seasons.floweringYes') : t('plant.seasons.floweringNo')}
        </p>
        <p>
          {t('plant.seasons.leafDrop')}:{' '}
          {result.leafDrop ? t('plant.seasons.leafDropYes') : t('plant.seasons.leafDropNo')}
        </p>
      </div>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('plant.seasons.note')} <span className="badge">{t('honesty.simplification')}</span>
      </p>
    </Panel>
  );
}
