import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Panel, Progress, Slider } from '@/design/components';
import { microbiomeOutcome } from '@/sim/micro';

export function MicrobiomeTab() {
  const { t } = useI18n();
  const [fiber, setFiber] = useState(60);
  const [antibiotics, setAntibiotics] = useState(20);
  const [diversity, setDiversity] = useState(70);

  const outcome = useMemo(
    () => microbiomeOutcome({ fiber, antibiotics, diversity }),
    [fiber, antibiotics, diversity],
  );

  return (
    <Panel title={t('micro.microbiome.title')}>
      <p>{t('micro.microbiome.hint')}</p>
      <Slider
        label={t('micro.microbiome.fiber')}
        value={fiber}
        min={0}
        max={100}
        onChange={setFiber}
        valueText={`${fiber}%`}
      />
      <Slider
        label={t('micro.microbiome.antibiotics')}
        value={antibiotics}
        min={0}
        max={100}
        onChange={setAntibiotics}
        valueText={`${antibiotics}%`}
      />
      <Slider
        label={t('micro.microbiome.diversity')}
        value={diversity}
        min={0}
        max={100}
        onChange={setDiversity}
        valueText={`${diversity}%`}
      />
      <div data-testid="microbiome-result" aria-live="polite">
        <p className="badge">
          {t('micro.microbiome.good')}: {Math.round(outcome.goodShare * 100)}%
        </p>
        <p className="badge">
          {t('micro.microbiome.index')}: {Math.round(outcome.diversityScore * 100)}%
        </p>
        <p>
          {t('micro.microbiome.state')}:{' '}
          <strong>
            {outcome.state === 'balanced'
              ? t('micro.microbiome.balanced')
              : t('micro.microbiome.disturbed')}
          </strong>
        </p>
      </div>
      <Progress value={outcome.goodShare * 100} label={t('micro.microbiome.good')} />
      <Progress value={outcome.diversityScore * 100} label={t('micro.microbiome.index')} />
      <ul>
        {fiber < 30 && <li>{t('micro.microbiome.lowFiber')}</li>}
        {fiber >= 60 && <li>{t('micro.microbiome.goodFiber')}</li>}
        {antibiotics >= 60 && <li>{t('micro.microbiome.highAntibiotics')}</li>}
      </ul>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('micro.microbiome.note')} <span className="badge">{t('honesty.notMedical')}</span>{' '}
        <span className="badge">{t('honesty.simplification')}</span>
      </p>
    </Panel>
  );
}
