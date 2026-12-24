import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider, Tabs } from '@/design/components';
import { EndocrineLab } from '@/features/physio/EndocrineLab';
import {
  ANTIBODY_KEYS,
  ENZYMES,
  IMMUNE_TIMELINE,
  absorptionFraction,
  antibodyMatches,
  co2Response,
  enzymeActivity,
  immunePhaseAt,
  minuteVentilation,
  type EnzymeId,
} from '@/sim/bodySystems';

type SysTab = 'digestion' | 'breathing' | 'immune' | 'endocrine';

export function SystemsLab() {
  const { t, locale } = useI18n();
  const [tab, setTab] = useState<SysTab>('digestion');
  const [enzyme, setEnzyme] = useState<EnzymeId>('pepsin');
  const [ph, setPh] = useState(2);
  const [temp, setTemp] = useState(37);
  const [villi, setVilli] = useState(1);
  const [rate, setRate] = useState(14);
  const [tidal, setTidal] = useState(500);
  const [day, setDay] = useState(0);
  const [antigen, setAntigen] = useState('triangle');
  const [antibody, setAntibody] = useState('circle');
  const activity = enzymeActivity(enzyme, ph, temp);
  const absorption = absorptionFraction(villi);
  const mv = minuteVentilation(rate, tidal);
  const co2 = co2Response(rate);
  const immune = IMMUNE_TIMELINE.find((s) => s.day === day) ?? IMMUNE_TIMELINE[0]!;

  return (
    <section data-testid="systems-lab">
      <Tabs
        label={t('systems.tabs')}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'digestion', label: t('systems.tab.digestion') },
          { id: 'breathing', label: t('systems.tab.breathing') },
          { id: 'immune', label: t('systems.tab.immune') },
          { id: 'endocrine', label: t('systems.tab.endocrine') },
        ]}
      />
      <div style={{ marginBlockStart: '0.75rem' }}>
        {tab === 'digestion' && (
          <Panel title={t('digestion.title')}>
            <p>{t('digestion.hint')}</p>
            <div className="row" role="group" aria-label={t('digestion.enzyme')}>
              {(Object.keys(ENZYMES) as EnzymeId[]).map((id) => (
                <Button
                  key={id}
                  variant={enzyme === id ? 'primary' : 'default'}
                  aria-pressed={enzyme === id}
                  onClick={() => setEnzyme(id)}
                >
                  {locale === 'fa' ? ENZYMES[id].nameFa : ENZYMES[id].nameEn}
                </Button>
              ))}
            </div>
            <Slider
              label={t('digestion.ph')}
              value={ph}
              min={0}
              max={14}
              step={0.5}
              onChange={setPh}
              valueText={ph.toFixed(1)}
            />
            <Slider
              label={t('digestion.temp')}
              value={temp}
              min={10}
              max={60}
              onChange={setTemp}
              valueText={`${temp} °C`}
            />
            <Slider
              label={t('digestion.villi')}
              value={Math.round(villi * 100)}
              min={10}
              max={200}
              onChange={(v) => setVilli(v / 100)}
              valueText={`${Math.round(villi * 100)}%`}
            />
            <svg
              className="digestion-journey"
              viewBox="0 0 340 80"
              role="img"
              aria-label={t('digestion.title')}
              style={{ inlineSize: 'min(340px, 100%)', maxBlockSize: '5rem' }}
            >
              <path
                d="M20 40 Q90 10 170 40 T320 40"
                fill="none"
                stroke="#fdba74"
                strokeWidth="14"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path
                d="M30 40 Q90 16 170 40 T310 40"
                fill="none"
                stroke="#f97316"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="8 6"
                className="digestion-tract"
              />
              <circle className="digestion-bolus" cx="36" cy="38" r="8" fill="#b45309" />
              {[60, 170, 280].map((x, i) => (
                <circle
                  key={x}
                  className="digestion-enzyme"
                  style={{ animationDelay: `${i * 0.4}s` }}
                  cx={x}
                  cy={i === 1 ? 34 : 44}
                  r="4"
                  fill="#facc15"
                />
              ))}
            </svg>
            <div className="row" data-testid="digestion-result" aria-live="polite">
              <span className="badge">
                {t('digestion.activity')}: {Math.round(activity * 100)}%
              </span>
              <span className="badge">
                {t('digestion.absorption')}: {absorption}%
              </span>
            </div>
            <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
              {t('digestion.toyNote')} {t('part.source')}: {ENZYMES[enzyme].source}
            </p>
          </Panel>
        )}
        {tab === 'breathing' && (
          <Panel title={t('breathing.title')}>
            <p>{t('breathing.hint')}</p>
            <svg
              viewBox="0 0 320 130"
              role="img"
              aria-label={t('breathing.visual')}
              style={{
                inlineSize: 'min(320px, 100%)',
                background: 'var(--color-surface-2)',
                borderRadius: '1rem',
              }}
            >
              <ellipse
                cx="160"
                cy={70}
                rx={80 + rate}
                ry={34 + tidal / 25}
                fill="#fbcfe8"
                stroke="#be185d"
                strokeWidth="3"
              />
              <path d="M100 70 Q160 20 220 70" fill="none" stroke="#9d174d" strokeWidth="2" />
              <circle cx="160" cy="70" r={8 + (rate - 4) / 4} fill="#0d9488" opacity="0.7" />
            </svg>
            <Slider
              label={t('breathing.rate')}
              value={rate}
              min={4}
              max={40}
              onChange={setRate}
              valueText={`${rate} /min`}
            />
            <Slider
              label={t('breathing.tidal')}
              value={tidal}
              min={200}
              max={900}
              step={25}
              onChange={setTidal}
              valueText={`${tidal} mL`}
            />
            <div className="row" data-testid="breathing-result" aria-live="polite">
              <span className="badge">
                {t('breathing.ventilation')}: {mv} L/min
              </span>
              <span className="badge">
                {t('breathing.co2')}: {co2}
              </span>
            </div>
            <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
              {t('breathing.note')}
            </p>
          </Panel>
        )}
        {tab === 'immune' && (
          <Panel title={t('immune.title')}>
            <p>{t('immune.hint')}</p>
            <div className="row">
              <Slider
                label={t('immune.day')}
                value={day}
                min={0}
                max={21}
                onChange={setDay}
                valueText={t('immune.dayValue', { day })}
              />
              <span className="badge" data-testid="immune-phase">
                {t('immune.phase')}:{' '}
                {t(`immune.phase.${immunePhaseAt(day)}` as Parameters<typeof t>[0])}
              </span>
            </div>
            <svg
              className="immune-play"
              viewBox="0 0 260 64"
              role="img"
              aria-label={t('immune.title')}
              style={{ inlineSize: 'min(260px, 100%)', maxBlockSize: '4rem' }}
            >
              <circle
                cx="46"
                cy="32"
                r="18"
                fill="#bedbff"
                stroke="#2563eb"
                strokeWidth="3"
                className="immune-cell"
              />
              <text x="46" y="36" textAnchor="middle" fontSize="9" fill="#1e3a8a">
                B
              </text>
              <path
                d="M92 32 L130 32"
                stroke="#7c3aed"
                strokeWidth="3"
                strokeDasharray="5 4"
                className="immune-signal"
              />
              <rect
                x="146"
                y="14"
                width="36"
                height="36"
                rx="10"
                fill="#ddd6fe"
                stroke="#6d28d9"
                strokeWidth="3"
                className="immune-antibody"
              />
              <circle
                cx="228"
                cy="32"
                r="12"
                fill="#fde68a"
                stroke="#b45309"
                strokeWidth="3"
                className="immune-antigen"
              />
            </svg>
            <div className="state-card" data-testid="immune-timeline">
              <strong>{immune.titleEn && locale === 'fa' ? immune.titleFa : immune.titleEn}</strong>
              <p>{locale === 'fa' ? immune.detailFa : immune.detailEn}</p>
              <span className="badge">{t('honesty.simplification')}</span>
            </div>
            <div
              className="row"
              role="group"
              aria-label={t('immune.antigen')}
              style={{ marginBlockStart: '0.5rem' }}
            >
              {['triangle', 'circle', 'square'].map((shape) => (
                <Button
                  key={shape}
                  variant={antigen === shape ? 'primary' : 'default'}
                  aria-pressed={antigen === shape}
                  onClick={() => setAntigen(shape)}
                >
                  {t(`immune.shape.${shape}` as Parameters<typeof t>[0])}
                </Button>
              ))}
            </div>
            <div className="row" role="group" aria-label={t('immune.antibody')}>
              {ANTIBODY_KEYS.map((ab) => (
                <Button
                  key={ab.id}
                  variant={antibody === ab.shape ? 'primary' : 'default'}
                  aria-pressed={antibody === ab.shape}
                  onClick={() => setAntibody(ab.shape)}
                >
                  {t('immune.antibody')}: {t(`immune.shape.${ab.shape}` as Parameters<typeof t>[0])}
                </Button>
              ))}
            </div>
            <p className="badge" data-testid="antibody-result">
              {antibodyMatches(antibody, antigen) ? t('immune.matchYes') : t('immune.matchNo')}
            </p>
            <div className="state-card">
              <strong>{t('immune.vaccineTitle')}</strong>
              <p>{t('immune.vaccineText')}</p>
              <span className="badge">{t('honesty.simplification')}</span>
            </div>
            <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
              {t('immune.note')}
            </p>
          </Panel>
        )}
        {tab === 'endocrine' && <EndocrineLab />}
      </div>
    </section>
  );
}
