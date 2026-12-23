import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Tabs } from '@/design/components';
import { BacteriaTab } from './BacteriaTab';
import { VirusTab } from './VirusTab';
import { ResistanceTab } from './ResistanceTab';

type MicroTab = 'bacteria' | 'virus' | 'resistance';

export function MicroLab() {
  const { t } = useI18n();
  const [tab, setTab] = useState<MicroTab>('bacteria');
  return (
    <section className="cell-explorer" data-testid="micro-lab">
      <Tabs
        label={t('micro.tabs')}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'bacteria', label: t('micro.tab.bacteria') },
          { id: 'virus', label: t('micro.tab.virus') },
          { id: 'resistance', label: t('micro.tab.resistance') },
        ]}
      />
      <div style={{ marginBlockStart: '0.75rem' }}>
        {tab === 'bacteria' && <BacteriaTab />}
        {tab === 'virus' && <VirusTab />}
        {tab === 'resistance' && <ResistanceTab />}
      </div>
    </section>
  );
}
