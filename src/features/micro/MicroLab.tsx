import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Tabs } from '@/design/components';
import { AmbientLife } from '@/design/AmbientLife';
import { BacteriaTab } from './BacteriaTab';
import { VirusTab } from './VirusTab';
import { ResistanceTab } from './ResistanceTab';
import { FungiTab } from './FungiTab';
import { MicrobiomeTab } from './MicrobiomeTab';

type MicroTab = 'bacteria' | 'virus' | 'resistance' | 'fungi' | 'microbiome';

export function MicroLab() {
  const { t } = useI18n();
  const [tab, setTab] = useState<MicroTab>('bacteria');
  return (
    <section className="scene-v2 scene-micro cell-explorer" data-testid="micro-lab">
      <AmbientLife scene="micro" />
      <Tabs
        label={t('micro.tabs')}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'bacteria', label: t('micro.tab.bacteria') },
          { id: 'virus', label: t('micro.tab.virus') },
          { id: 'resistance', label: t('micro.tab.resistance') },
          { id: 'fungi', label: t('micro.tab.fungi') },
          { id: 'microbiome', label: t('micro.tab.microbiome') },
        ]}
      />
      <div style={{ marginBlockStart: '0.75rem' }}>
        {tab === 'bacteria' && <BacteriaTab />}
        {tab === 'virus' && <VirusTab />}
        {tab === 'resistance' && <ResistanceTab />}
        {tab === 'fungi' && <FungiTab />}
        {tab === 'microbiome' && <MicrobiomeTab />}
      </div>
    </section>
  );
}
