import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider } from '@/design/components';
import { runAntibioticCourse } from '@/sim/micro';

export function ResistanceTab() {
  const { t } = useI18n();
  const [dose, setDose] = useState(60);
  const [adherence, setAdherence] = useState(70);
  const [seed, setSeed] = useState(1);
  const [days, setDays] = useState(10);

  const history = useMemo(
    () => runAntibioticCourse({ dose: dose / 100, adherence: adherence / 100 }, days, seed),
    [dose, adherence, days, seed],
  );
  const last = history.at(-1)!;
  const path = history
    .map((h, i) => {
      const x = 20 + (i / Math.max(1, history.length - 1)) * 260;
      const y = 100 - h.resistantFraction * 90;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <Panel title={t('micro.resistance.title')}>
      <p>{t('micro.resistance.hint')}</p>
      <Slider
        label={t('micro.resistance.dose')}
        value={dose}
        min={0}
        max={100}
        onChange={setDose}
        valueText={`${dose}%`}
      />
      <Slider
        label={t('micro.resistance.adherence')}
        value={adherence}
        min={0}
        max={100}
        onChange={setAdherence}
        valueText={`${adherence}%`}
      />
      <Slider
        label={t('micro.resistance.days')}
        value={days}
        min={1}
        max={14}
        onChange={setDays}
        valueText={`${days}`}
      />
      <div className="row">
        <Button
          variant="ghost"
          onClick={() => {
            setDose(60);
            setAdherence(70);
            setDays(10);
            setSeed((s) => s + 1);
          }}
        >
          {t('evo.reset')}
        </Button>
      </div>
      <svg
        viewBox="0 0 300 120"
        role="img"
        aria-label={t('micro.resistance.chart')}
        data-testid="resistance-chart"
        style={{
          inlineSize: 'min(420px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <polyline points={path} fill="none" stroke="#b91c1c" strokeWidth="3" />
      </svg>
      <p className="badge" data-testid="resistance-result">
        {t('micro.resistance.result', {
          fraction: Math.round(last.resistantFraction * 100),
          total: Math.round(last.total * 100),
          day: last.day,
        })}
      </p>
      <p className="state-card" role="note">
        {t('micro.resistance.stewardship')} <span className="badge">{t('honesty.notMedical')}</span>
      </p>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('micro.resistance.note')} <span className="badge">{t('honesty.simplification')}</span>
      </p>
    </Panel>
  );
}
