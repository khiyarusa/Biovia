import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider } from '@/design/components';
import { homeostasisResponses, stepGlucose, type GlucoseState } from '@/sim/bodySystems';

export function EndocrineLab() {
  const { t } = useI18n();
  const [glucose, setGlucose] = useState<GlucoseState>({ glucose: 90, insulin: 10 });
  const [carbs, setCarbs] = useState(20);
  const [history, setHistory] = useState<GlucoseState[]>([{ glucose: 90, insulin: 10 }]);
  const [tsh, setTsh] = useState(2);
  const [temp, setTemp] = useState(37);
  const [homeoGlucose, setHomeoGlucose] = useState(95);
  const [water, setWater] = useState(60);

  const simulateMeal = () => {
    let s = glucose;
    const next: GlucoseState[] = [s];
    for (let i = 0; i < 8; i++) {
      s = stepGlucose(s, i < 2 ? carbs : 0, 3);
      next.push(s);
    }
    setGlucose(s);
    setHistory([...history, ...next].slice(-30));
  };
  const reset = () => {
    const s = { glucose: 90, insulin: 10 };
    setGlucose(s);
    setHistory([s]);
  };

  const path = useMemo(() => {
    if (history.length < 2) return '';
    return history
      .map((p, i) => {
        const x = 10 + (i / (history.length - 1)) * 280;
        const y = 120 - ((Math.min(300, p.glucose) - 40) / 260) * 100;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [history]);
  const insulinPath = useMemo(() => {
    if (history.length < 2) return '';
    return history
      .map((p, i) => {
        const x = 10 + (i / (history.length - 1)) * 280;
        const y = 120 - (p.insulin / 100) * 100;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [history]);

  const thyroidHormone = Math.min(100, Math.round(20 + tsh * 8));
  const homeo = homeostasisResponses(temp, homeoGlucose, water);

  return (
    <div className="stack">
      <Panel title={t('endo.glucoseTitle')}>
        <p>{t('endo.glucoseHint')}</p>
        <svg
          viewBox="0 0 300 130"
          role="img"
          aria-label={t('endo.graphLabel')}
          style={{
            inlineSize: 'min(320px, 100%)',
            background: 'var(--color-surface-2)',
            borderRadius: '1rem',
          }}
        >
          <polyline points={path} fill="none" stroke="#ef4444" strokeWidth="3" />
          <polyline
            points={insulinPath}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <text x="12" y="16" fontSize="9" fill="#ef4444">
            glucose
          </text>
          <text x="66" y="16" fontSize="9" fill="#3b82f6">
            insulin
          </text>
        </svg>
        <Slider
          label={t('endo.meal')}
          value={carbs}
          min={0}
          max={50}
          onChange={setCarbs}
          valueText={`${carbs}`}
        />
        <div className="row">
          <Button variant="primary" onClick={simulateMeal}>
            {t('endo.simulateMeal')}
          </Button>
          <Button onClick={reset}>{t('endo.reset')}</Button>
        </div>
        <div className="row" data-testid="glucose-result" aria-live="polite">
          <span className="badge">
            {t('endo.glucose')}: {glucose.glucose}
          </span>
          <span className="badge">
            {t('endo.insulin')}: {glucose.insulin}
          </span>
        </div>
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
          {t('endo.glucoseNote')}
        </p>
      </Panel>
      <Panel title={t('endo.thyroidTitle')}>
        <p>{t('endo.thyroidHint')}</p>
        <Slider
          label={t('endo.tsh')}
          value={tsh}
          min={0}
          max={10}
          step={0.5}
          onChange={setTsh}
          valueText={`${tsh}`}
        />
        <div className="row" data-testid="thyroid-result">
          <span className="badge">
            {t('endo.thyroidHormone')}: {thyroidHormone}%
          </span>
          <span className="badge">{t('endo.thyroidFeedback')}</span>
        </div>
        <p className="badge">{t('honesty.simplification')}</p>
      </Panel>
      <Panel title={t('homeo.title')}>
        <p>{t('homeo.hint')}</p>
        <Slider
          label={t('homeo.temp')}
          value={temp}
          min={35}
          max={40}
          step={0.1}
          onChange={setTemp}
          valueText={`${temp.toFixed(1)} °C`}
        />
        <Slider
          label={t('homeo.glucose')}
          value={homeoGlucose}
          min={50}
          max={200}
          onChange={setHomeoGlucose}
          valueText={`${homeoGlucose}`}
        />
        <Slider
          label={t('homeo.water')}
          value={water}
          min={20}
          max={90}
          onChange={setWater}
          valueText={`${water}%`}
        />
        <div className="state-card" data-testid="homeo-result" aria-live="polite">
          <p>
            <strong>{t('homeo.tempResponse')}:</strong>{' '}
            {t(homeo.tempKey as Parameters<typeof t>[0])}
          </p>
          <p>
            <strong>{t('homeo.glucoseResponse')}:</strong>{' '}
            {t(homeo.glucoseKey as Parameters<typeof t>[0])}
          </p>
          <p>
            <strong>{t('homeo.waterResponse')}:</strong>{' '}
            {t(homeo.waterKey as Parameters<typeof t>[0])}
          </p>
          <span className="badge">{t('honesty.notMedical')}</span>
        </div>
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
          {t('homeo.note')}
        </p>
      </Panel>
    </div>
  );
}
