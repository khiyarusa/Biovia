import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { formatNumber } from '@/features/settings/settings';
import { Button, Panel, Slider } from '@/design/components';
import {
  BLOOD_COUNTS,
  BLOOD_FRACTIONS,
  DEFAULT_BP,
  countRatioIntuition,
  cuffState,
  simulateBp,
} from '@/sim/blood';

export function BloodLab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const fmt = (v: number) =>
    formatNumber(v.toLocaleString('en-US'), locale, settings.persianNumerals);
  const [systolic, setSystolic] = useState(DEFAULT_BP.systolic);
  const [diastolic, setDiastolic] = useState(DEFAULT_BP.diastolic);
  const [cuffPressure, setCuffPressure] = useState(0);
  const [cuffOn, setCuffOn] = useState(false);
  const bp = simulateBp({ systolic, diastolic });
  const cuff = cuffState(cuffPressure, bp.systolic, bp.diastolic);
  const ratio = countRatioIntuition();

  const startCuff = () => {
    setCuffOn(true);
    setCuffPressure(bp.systolic + 20);
  };

  return (
    <div className="stack">
      <Panel title={t('blood.title')}>
        <p>{t('blood.hint')}</p>
        <div className="row" role="img" aria-label={t('blood.fractionsVisual')}>
          {BLOOD_FRACTIONS.map((f) => (
            <div key={f.id} className="stack" style={{ flex: f.percent, minInlineSize: '5rem' }}>
              <div
                style={{
                  blockSize: '2rem',
                  borderRadius: '0.5rem',
                  background: f.color,
                  inlineSize: `${Math.max(4, f.percent)}%`,
                }}
              />
              <span className="badge">
                {locale === 'fa' ? f.nameFa : f.nameEn}: ~{f.percent}%
              </span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
          {t('blood.fractionNote')}
        </p>
        <div className="row">
          <span className="badge">
            {t('blood.rbc')}: {fmt(BLOOD_COUNTS.rbcPerMicroliter.min)}–
            {fmt(BLOOD_COUNTS.rbcPerMicroliter.max)} {BLOOD_COUNTS.rbcPerMicroliter.unit} (
            {t('honesty.estimate')})
          </span>
          <span className="badge">
            {t('blood.wbc')}: {fmt(BLOOD_COUNTS.wbcPerMicroliter.min)}–
            {fmt(BLOOD_COUNTS.wbcPerMicroliter.max)} {BLOOD_COUNTS.wbcPerMicroliter.unit} (
            {t('honesty.estimate')})
          </span>
          <span className="badge">
            {t('blood.platelets')}: {fmt(BLOOD_COUNTS.plateletsPerMicroliter.min)}–
            {fmt(BLOOD_COUNTS.plateletsPerMicroliter.max)}{' '}
            {BLOOD_COUNTS.plateletsPerMicroliter.unit} ({t('honesty.estimate')})
          </span>
        </div>
        <p className="badge">
          {t('blood.ratio', { count: ratio })} {t('honesty.estimate')}
        </p>
        <details style={{ fontSize: 'var(--text-small)' }}>
          <summary>{t('part.source')}</summary>
          <p>{BLOOD_COUNTS.rbcPerMicroliter.source}</p>
        </details>
      </Panel>
      <Panel title={t('bp.title')}>
        <p>{t('bp.hint')}</p>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <svg
            viewBox="0 0 260 140"
            role="img"
            aria-label={t('bp.visual')}
            style={{
              flex: '1 1 14rem',
              background: 'var(--color-surface-2)',
              borderRadius: '1rem',
            }}
          >
            <rect
              x="60"
              y="35"
              width="90"
              height="80"
              rx="24"
              fill="#fecdd3"
              stroke="#be123c"
              strokeWidth="4"
            />
            <rect
              x="60"
              y={35 + (cuffOn ? Math.min(40, cuffPressure / 4) : 0)}
              width="90"
              height={cuffOn ? Math.max(12, 80 - cuffPressure / 4) : 80}
              rx="24"
              fill={
                cuff.phase === 'inflated'
                  ? '#fca5a5'
                  : cuff.phase === 'reading'
                    ? '#fde68a'
                    : '#fecdd3'
              }
              opacity="0.9"
            />
            <circle
              cx="200"
              cy="60"
              r="22"
              fill="var(--color-surface)"
              stroke="var(--color-text)"
              strokeWidth="2"
            />
            <text x="200" y="58" textAnchor="middle" fontSize="10" fill="var(--color-text)">
              {cuffOn ? Math.round(cuffPressure) : 0}
            </text>
            <text x="200" y="72" textAnchor="middle" fontSize="8" fill="var(--color-muted)">
              mmHg
            </text>
            <text x="105" y="130" textAnchor="middle" fontSize="9" fill="var(--color-muted)">
              {t(cuff.messageKey as Parameters<typeof t>[0])}
            </text>
          </svg>
          <div className="stack" style={{ flex: '1 1 16rem' }}>
            <Slider
              label={t('bp.systolic')}
              value={systolic}
              min={70}
              max={200}
              onChange={setSystolic}
              valueText={`${systolic} mmHg`}
            />
            <Slider
              label={t('bp.diastolic')}
              value={diastolic}
              min={40}
              max={130}
              onChange={setDiastolic}
              valueText={`${bp.diastolic} mmHg`}
            />
            <div className="row">
              <Button variant="primary" onClick={startCuff}>
                {t('bp.startCuff')}
              </Button>
              {cuffOn && (
                <Button
                  onClick={() => {
                    setCuffOn(false);
                    setCuffPressure(Math.max(0, cuffPressure - 20));
                  }}
                >
                  {t('bp.deflate')}
                </Button>
              )}
            </div>
          </div>
        </div>
        <div
          className="row"
          data-testid="bp-result"
          aria-live="polite"
          style={{ marginBlockStart: '0.5rem' }}
        >
          <span className="badge">
            {t('bp.reading')}: {bp.systolic}/{bp.diastolic} mmHg
          </span>
          <span className="badge">
            {t('bp.pulsePressure')}: {bp.pulsePressure} mmHg
          </span>
          <span className="badge">
            {t('bp.map')}: {bp.meanArterialPressure} mmHg
          </span>
        </div>
        <p className="badge">{t('honesty.notMedical')}</p>
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>{t('bp.note')}</p>
      </Panel>
    </div>
  );
}
