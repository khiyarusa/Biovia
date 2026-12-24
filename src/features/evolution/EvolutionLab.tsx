import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Tabs } from '@/design/components';
import { AmbientLife } from '@/design/AmbientLife';
import { SelectionTab } from './SelectionTab';
import { SpeciationTab } from './SpeciationTab';
import { TreeTab } from './TreeTab';
import { FossilsTab } from './FossilsTab';
import { MythsTab } from './MythsTab';

type EvoTab = 'selection' | 'speciation' | 'tree' | 'fossils' | 'myths';

export function EvolutionLab() {
  const { t } = useI18n();
  const [tab, setTab] = useState<EvoTab>('selection');
  return (
    <section className="scene-v2 scene-evolution cell-explorer" data-testid="evolution-lab">
      <AmbientLife scene="evolution" />
      <Tabs
        label={t('evo.tabs')}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'selection', label: t('evo.tab.selection') },
          { id: 'speciation', label: t('evo.tab.speciation') },
          { id: 'tree', label: t('evo.tab.tree') },
          { id: 'fossils', label: t('evo.tab.fossils') },
          { id: 'myths', label: t('evo.tab.myths') },
        ]}
      />
      <div style={{ marginBlockStart: '0.75rem' }}>
        {tab === 'selection' && <SelectionTab />}
        {tab === 'speciation' && <SpeciationTab />}
        {tab === 'tree' && <TreeTab />}
        {tab === 'fossils' && <FossilsTab />}
        {tab === 'myths' && <MythsTab />}
      </div>
    </section>
  );
}
