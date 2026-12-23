import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider } from '@/design/components';
import {
  REFLEX_STEPS,
  frequencyBand,
  pitchToBasilarPosition,
  reflexStepAt,
  reflexTotalMs,
  simulateEye,
} from '@/sim/senses';

export function SensesLab() {
  const { t } = useI18n();
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [distance, setDistance] = useState(1);
  const [accommodation, setAccommodation] = useState(0.5);
  const [freq, setFreq] = useState(1000);
  const reflex = reflexStepAt(elapsed);
  const activeStep = REFLEX_STEPS[reflex.index]!;
  const eye = simulateEye(distance, accommodation);
  const needed = Math.min(1, 1 / distance);
  const pos = pitchToBasilarPosition(freq);

  const tap = () => {
    setRunning(true);
    setElapsed(0);
  };
  const advance = () => {
    if (!running) return;
    const next = elapsed + 10;
    setElapsed(next);
    if (next >= reflexTotalMs()) setRunning(false);
  };

  return (
    <div className="stack">
      <Panel title={t('reflex.title')}>
        <p>{t('reflex.hint')}</p>
        <svg
          viewBox="0 0 520 140"
          role="img"
          aria-label={t('reflex.visual')}
          style={{
            inlineSize: '100%',
            maxBlockSize: '10rem',
            background: 'var(--color-surface-2)',
            borderRadius: '1rem',
          }}
        >
          {REFLEX_STEPS.map((s, i) => {
            const x = 40 + i * 105;
            return (
              <g key={s.id}>
                <circle
                  cx={x}
                  cy="70"
                  r="26"
                  fill={i === reflex.index && running ? '#0d9488' : 'var(--color-surface)'}
                  stroke="var(--color-border)"
                  strokeWidth="2"
                />
                <text
                  x={x}
                  y="74"
                  textAnchor="middle"
                  fontSize="9"
                  fill={i === reflex.index && running ? '#fff' : 'var(--color-text)'}
                >
                  {t(s.labelKey as Parameters<typeof t>[0])}
                </text>
                {i < REFLEX_STEPS.length - 1 && (
                  <line
                    x1={x + 28}
                    y1="70"
                    x2={x + 75}
                    y2="70"
                    stroke="var(--color-border)"
                    strokeWidth="3"
                  />
                )}
              </g>
            );
          })}
          <text x="260" y="128" textAnchor="middle" fontSize="9" fill="var(--color-muted)">
            {t('reflex.bypass')}
          </text>
        </svg>
        <div className="row">
          <Button variant="primary" onClick={tap}>
            {t('reflex.tapButton')}
          </Button>
          <Button onClick={advance} disabled={!running}>
            {t('reflex.advance')}
          </Button>
        </div>
        <div className="row" data-testid="reflex-result" aria-live="polite">
          <span className="badge">
            {t('reflex.time')}: {elapsed} ms / {reflexTotalMs()} ms
          </span>
          <span className="badge">
            {t('reflex.current')}: {t(activeStep.labelKey as Parameters<typeof t>[0])}
          </span>
          <span className="badge">
            {t('reflex.after')}: {reflex.done ? t('reflex.done') : t('reflex.inProgress')}
          </span>
        </div>
        <p className="badge">{t('honesty.simplification')}</p>
      </Panel>
      <Panel title={t('senses.title')}>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="stack" style={{ flex: '1 1 18rem' }}>
            <h3>{t('eye.title')}</h3>
            <Slider
              label={t('eye.distance')}
              value={distance}
              min={0.25}
              max={10}
              step={0.25}
              onChange={setDistance}
              valueText={`${distance} m`}
            />
            <Slider
              label={t('eye.accommodation')}
              value={Math.round(accommodation * 100)}
              min={0}
              max={100}
              onChange={(v) => setAccommodation(v / 100)}
              valueText={`${Math.round(accommodation * 100)}%`}
            />
            <Button onClick={() => setAccommodation(needed)}>{t('eye.autoFocus')}</Button>
            <div className="state-card" data-testid="eye-result">
              <svg
                viewBox="0 0 220 90"
                role="img"
                aria-label={t('eye.visual')}
                style={{ inlineSize: '100%' }}
              >
                <ellipse
                  cx="110"
                  cy="45"
                  rx="85"
                  ry="32"
                  fill="#eff6ff"
                  stroke="#1d4ed8"
                  strokeWidth="3"
                />
                <ellipse
                  cx="75"
                  cy="45"
                  rx="9"
                  ry={20 + accommodation * 14}
                  fill="#bfdbfe"
                  stroke="#1e40af"
                  strokeWidth="2"
                />
                <circle cx="130" cy="45" r="14" fill="#93c5fd" />
                <path
                  d={`M20 45 L${130 + eye.focusError * 120} ${45 - eye.focusError * 60}`}
                  stroke="#f59e0b"
                  strokeWidth="2"
                  opacity="0.7"
                />
              </svg>
              <span className="badge" data-testid="eye-state">
                {t(eye.stateKey as Parameters<typeof t>[0])}
              </span>
              <span className="badge">
                {t('eye.error')}: {eye.focusError}
              </span>
            </div>
          </div>
          <div className="stack" style={{ flex: '1 1 18rem' }}>
            <h3>{t('ear.title')}</h3>
            <Slider
              label={t('ear.frequency')}
              value={freq}
              min={20}
              max={20000}
              onChange={setFreq}
              valueText={`${freq} Hz`}
            />
            <svg
              viewBox="0 0 320 80"
              role="img"
              aria-label={t('ear.visual')}
              style={{ inlineSize: '100%' }}
            >
              <path
                d="M20 45 Q80 10 140 45 T260 45 L300 45"
                fill="none"
                stroke="#7c3aed"
                strokeWidth="4"
              />
              <circle cx={25 + pos * 260} cy="42" r="8" fill="#f59e0b" />
              <text x="25" y="72" fontSize="9" fill="var(--color-muted)">
                base (high)
              </text>
              <text x="245" y="72" fontSize="9" fill="var(--color-muted)">
                apex (low)
              </text>
            </svg>
            <div className="row" data-testid="ear-result">
              <span className="badge">
                {t('ear.position')}: {Math.round(pos * 100)}%
              </span>
              <span className="badge">
                {t('ear.band')}: {t(`ear.band.${frequencyBand(freq)}` as Parameters<typeof t>[0])}
              </span>
            </div>
            <div className="state-card">
              <strong>{t('taste.title')}</strong>
              <p style={{ marginBlock: '0.25rem' }}>{t('taste.myth')}</p>
              <p data-testid="taste-fact">{t('taste.fact')}</p>
              <span className="badge">{t('honesty.verified')}</span>
              <p style={{ fontSize: 'var(--text-small)' }}>{t('taste.source')}</p>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
