import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Tabs } from '@/design/components';
import { AmbientLife } from '@/design/AmbientLife';
import { HeartLab } from '@/features/physio/HeartLab';
import { BloodLab } from '@/features/physio/BloodLab';
import { NeuronLab } from '@/features/physio/NeuronLab';
import { SensesLab } from '@/features/physio/SensesLab';
import { SystemsLab } from '@/features/physio/SystemsLab';

type PhysioTab = 'heart' | 'blood' | 'neuron' | 'senses' | 'systems';

export function PhysiologyLab() {
  const { t } = useI18n();
  const [tab, setTab] = useState<PhysioTab>('heart');
  return (
    <section className="scene-v2 scene-physiology cell-explorer" data-testid="physiology-lab">
      <AmbientLife scene="physiology" />
      <Tabs
        label={t('physio.tabs')}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'heart', label: t('physio.tab.heart') },
          { id: 'blood', label: t('physio.tab.blood') },
          { id: 'neuron', label: t('physio.tab.neuron') },
          { id: 'senses', label: t('physio.tab.senses') },
          { id: 'systems', label: t('physio.tab.systems') },
        ]}
      />
      <div style={{ marginBlockStart: '0.75rem' }}>
        {tab === 'heart' && <HeartLab />}
        {tab === 'blood' && <BloodLab />}
        {tab === 'neuron' && <NeuronLab />}
        {tab === 'senses' && <SensesLab />}
        {tab === 'systems' && <SystemsLab />}
      </div>
    </section>
  );
}
