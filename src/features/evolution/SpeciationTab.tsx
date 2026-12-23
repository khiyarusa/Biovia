import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Progress, Toggle } from '@/design/components';
import { initialSpeciation, speciationStep } from '@/sim/evolution';

export function SpeciationTab() {
  const { t } = useI18n();
  const [state, setState] = useState(initialSpeciation);
  const [isolated, setIsolated] = useState(true);

  const step = () => setState((s) => speciationStep(s, isolated));
  const meanA = 25 + state.alleleA * 75;
  const meanB = 25 + state.alleleB * 75;

  return (
    <Panel title={t('evo.speciation.title')}>
      <p>{t('evo.speciation.hint')}</p>
      <Toggle label={t('evo.speciation.isolated')} checked={isolated} onChange={setIsolated} />
      <p className="badge">
        {isolated ? t('evo.speciation.noMigration') : t('evo.speciation.migration')}
      </p>
      <div className="row">
        <Button variant="primary" onClick={step}>
          {t('evo.diverge')}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setState(initialSpeciation());
            setIsolated(true);
          }}
        >
          {t('evo.reset')}
        </Button>
      </div>
      <div className="row" data-testid="speciation-result" aria-live="polite">
        <span className="badge">
          {t('evo.popA')}: {meanA.toFixed(1)}
        </span>
        <span className="badge">
          {t('evo.popB')}: {meanB.toFixed(1)}
        </span>
        <span className="badge">
          {t('evo.generation')}: {state.steps}
        </span>
      </div>
      <p>
        {t('evo.isolation')}: {Math.round(state.isolation * 100)}%
      </p>
      <Progress value={state.isolation * 100} label={t('evo.isolation')} />
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('evo.speciation.note')}
      </p>
    </Panel>
  );
}
