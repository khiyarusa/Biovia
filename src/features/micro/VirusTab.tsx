import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel } from '@/design/components';
import { VIRUS_CELL_COMPARE, VIRUS_CYCLE } from '@/content/micro';
import { nextVirusStep, prevVirusStep } from '@/sim/micro';

const VIRUS_POSITIONS: [number, number][] = [
  [190, 50],
  [170, 70],
  [140, 80],
  [130, 95],
  [220, 95],
];

export function VirusTab() {
  const { t, locale } = useI18n();
  const [step, setStep] = useState(0);
  const active = VIRUS_CYCLE[step] ?? VIRUS_CYCLE[0]!;
  const [vx, vy] = VIRUS_POSITIONS[step] ?? VIRUS_POSITIONS[0]!;

  return (
    <Panel title={t('micro.virus.title')}>
      <p>{t('micro.virus.hint')}</p>
      <div className="row" role="group" aria-label={t('micro.virus.controls')}>
        <Button onClick={() => setStep(prevVirusStep(step))} disabled={step === 0}>
          {t('micro.virus.prev')}
        </Button>
        <Button
          variant="primary"
          onClick={() => setStep(nextVirusStep(step, VIRUS_CYCLE.length))}
          disabled={step === VIRUS_CYCLE.length - 1}
        >
          {t('micro.virus.next')}
        </Button>
        <Button variant="ghost" onClick={() => setStep(0)}>
          {t('evo.reset')}
        </Button>
      </div>
      <svg
        viewBox="0 0 300 150"
        role="img"
        aria-label={t('micro.virus.diagram')}
        style={{
          inlineSize: 'min(420px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <circle cx={150} cy={85} r={55} fill="#e0f2fe" stroke="#0369a1" strokeWidth={3} />
        <ellipse cx={150} cy={85} rx={22} ry={16} fill="#bae6fd" stroke="#0284c7" />
        {Array.from({ length: step + 1 }, (_, i) => {
          const [x, y] = VIRUS_POSITIONS[Math.max(0, step === 0 ? 0 : i)] ?? [190, 50];
          return (
            <g key={i}>
              <circle cx={step === 0 ? 190 : x} cy={step === 0 ? 50 : y} r={6} fill="#b91c1c" />
              <polygon
                points={`${step === 0 ? 196 : x + 6},${step === 0 ? 50 : y} ${step === 0 ? 190 : x},${step === 0 ? 44 : y - 6} ${step === 0 ? 190 : x},${step === 0 ? 56 : y + 6}`}
                fill="#7c3aed"
              />
            </g>
          );
        })}
        {step >= 3 && (
          <g>
            <circle cx={vx} cy={vy} r={5} fill="#b91c1c" />
            <circle cx={vx - 16} cy={vy + 10} r={5} fill="#b91c1c" />
          </g>
        )}
      </svg>
      <div className="state-card" data-testid="virus-step" aria-live="polite">
        <strong>
          {step + 1}/{VIRUS_CYCLE.length} — {locale === 'fa' ? active.name.fa : active.name.en}
        </strong>
        <p>{locale === 'fa' ? active.detail.fa : active.detail.en}</p>
        {step === VIRUS_CYCLE.length - 1 && (
          <span className="badge" data-testid="virus-complete">
            {t('micro.virus.complete')}
          </span>
        )}
      </div>
      <div className="row" role="group" aria-label={t('micro.virus.steps')}>
        {VIRUS_CYCLE.map((s, i) => (
          <Button
            key={s.id}
            variant={i === step ? 'primary' : 'default'}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            {i + 1}. {locale === 'fa' ? s.name.fa : s.name.en}
          </Button>
        ))}
      </div>
      <h3>{t('micro.virus.compare')}</h3>
      <table className="compare-table">
        <thead>
          <tr>
            <th scope="col">{t('micro.virus.compareTrait')}</th>
            <th scope="col">{t('micro.virus.compareVirus')}</th>
            <th scope="col">{t('micro.virus.compareCell')}</th>
          </tr>
        </thead>
        <tbody>
          {VIRUS_CELL_COMPARE.map((row) => (
            <tr key={row.id}>
              <th scope="row">{locale === 'fa' ? row.trait.fa : row.trait.en}</th>
              <td>{locale === 'fa' ? row.virus.fa : row.virus.en}</td>
              <td>{locale === 'fa' ? row.cell.fa : row.cell.en}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('micro.virus.note')} <span className="badge">{t('honesty.simplification')}</span>
      </p>
    </Panel>
  );
}
