import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider } from '@/design/components';
import { useSettings } from '@/features/settings/useSettings';
import { DEFAULT_HEART, ecgSample, exercisePreset, simulateHeart } from '@/sim/heart';

export function HeartLab() {
  const { t } = useI18n();
  const settings = useSettings();
  const [hr, setHr] = useState(DEFAULT_HEART.heartRate);
  const [sv, setSv] = useState(DEFAULT_HEART.strokeVolume);
  const [stenosis, setStenosis] = useState(0);
  const [exercise, setExercise] = useState(0);
  const [followCell, setFollowCell] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (settings.reduceMotion) return;
    const id = window.setInterval(() => setPhase((p) => (p + 0.04) % 1), 60);
    return () => window.clearInterval(id);
  }, [settings.reduceMotion]);

  const result = simulateHeart({ heartRate: hr, strokeVolume: sv, stenosis, exercise });
  const ecg = useMemo(() => {
    return Array.from({ length: 140 }, (_, i) => {
      const beatPhase = ((i / 140 + phase * 0.3) * (result.heartRate / 60)) % 1;
      const x = (i / 139) * 320;
      const y = 40 - ecgSample(beatPhase) * 28;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  }, [phase, result.heartRate]);

  const applyExercise = (v: number) => {
    setExercise(v);
    const preset = exercisePreset(v);
    setHr(preset.heartRate);
    setSv(preset.strokeVolume);
  };

  const beatScale = 1 + Math.sin(phase * Math.PI * 2) * (settings.reduceMotion ? 0 : 0.06);

  return (
    <Panel title={t('heart.title')}>
      <p>{t('heart.hint')}</p>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <svg
          viewBox="0 0 360 220"
          role="img"
          aria-label={t('heart.visual')}
          style={{ flex: '1 1 20rem', background: 'var(--color-surface-2)', borderRadius: '1rem' }}
        >
          <g transform={`translate(180 105) scale(${beatScale}) translate(-180 -105)`}>
            <path
              d="M120 70 Q120 45 150 50 Q180 55 180 90 L180 125 Q140 150 110 120 Q95 100 120 70Z"
              fill="#fecdd3"
              stroke="#be123c"
              strokeWidth="3"
            />
            <path
              d="M180 90 Q180 55 210 50 Q240 45 240 70 Q265 100 250 120 Q220 150 180 125Z"
              fill="#fecdd3"
              stroke="#be123c"
              strokeWidth="3"
            />
            <path d="M150 60 Q165 80 160 100" fill="none" stroke="#9f1239" strokeWidth="2" />
            <path d="M210 60 Q195 80 200 100" fill="none" stroke="#9f1239" strokeWidth="2" />
            <text x="145" y="46" fontSize="9" fill="var(--color-text)">
              {t('heart.right')}
            </text>
            <text x="205" y="46" fontSize="9" fill="var(--color-text)">
              {t('heart.left')}
            </text>
          </g>
          <path
            d="M70 170 Q50 110 90 70"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="4"
            strokeDasharray="6 4"
            className="heart-vessel"
          />
          <path
            d="M290 25 Q320 90 270 140"
            fill="none"
            stroke="#ef4444"
            strokeWidth="4"
            strokeDasharray="6 4"
            className="heart-vessel"
          />
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={`flow-${i}`}
              className="heart-flow"
              style={{ animationDelay: `${i * 0.55}s` }}
              cx={72 + i * 5}
              cy={162 - i * 16}
              r="3.2"
              fill="#60a5fa"
              opacity="0.8"
            />
          ))}
          {followCell && (
            <circle
              className="heart-flow-cell"
              r="7"
              fill={phase < 0.5 ? '#3b82f6' : '#ef4444'}
              cx={phase < 0.5 ? 70 + phase * 2 * 220 : 290 - (phase - 0.5) * 2 * 220}
              cy={phase < 0.5 ? 170 - phase * 2 * 100 : 25 + (phase - 0.5) * 2 * 115}
            >
              <title>{t('heart.redCell')}</title>
            </circle>
          )}
          <polyline
            points={ecg}
            fill="none"
            stroke="#0d9488"
            strokeWidth="2"
            transform="translate(20 150)"
          />
          <text x="24" y="212" fontSize="9" fill="var(--color-muted)">
            ♫ {t('heart.lubDub')}
          </text>
        </svg>
        <div className="stack" style={{ flex: '1 1 18rem' }}>
          <Slider
            label={t('heart.rate')}
            value={hr}
            min={40}
            max={190}
            onChange={setHr}
            valueText={`${hr} bpm`}
          />
          <Slider
            label={t('heart.stroke')}
            value={sv}
            min={30}
            max={130}
            onChange={setSv}
            valueText={`${sv} mL`}
          />
          <Slider
            label={t('heart.exercise')}
            value={Math.round(exercise * 100)}
            min={0}
            max={100}
            onChange={(v) => applyExercise(v / 100)}
            valueText={`${Math.round(exercise * 100)}%`}
          />
          <Slider
            label={t('heart.stenosis')}
            value={Math.round(stenosis * 100)}
            min={0}
            max={80}
            onChange={(v) => setStenosis(v / 100)}
            valueText={`${Math.round(stenosis * 100)}%`}
          />
          <Button
            variant={followCell ? 'primary' : 'default'}
            aria-pressed={followCell}
            onClick={() => setFollowCell((v) => !v)}
          >
            {t('heart.follow')}
          </Button>
          <Button
            onClick={() => {
              setHr(70);
              setSv(70);
              setStenosis(0);
              setExercise(0);
            }}
          >
            {t('heart.reset')}
          </Button>
        </div>
      </div>
      <div
        className="row"
        data-testid="heart-result"
        aria-live="polite"
        style={{ marginBlockStart: '0.5rem' }}
      >
        <span className="badge">
          {result.heartRate} bpm · {t('heart.output')}: {result.cardiacOutputLMin} L/min
        </span>
        <span className="badge">
          {t('heart.flow')}: {Math.round(result.flowIndex * 100)}%
        </span>
        <span className="badge">
          {t('heart.upstream')}: {result.upstreamPressure}
        </span>
        <span className="badge">
          {t('heart.downstream')}: {result.downstreamPressure}
        </span>
      </div>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('heart.toyNote')}
      </p>
    </Panel>
  );
}
