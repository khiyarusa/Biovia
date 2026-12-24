import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Tabs } from '@/design/components';
import { AmbientLife } from '@/design/AmbientLife';
import { PhotosynthesisTab } from './PhotosynthesisTab';
import { GrowthTab } from './GrowthTab';
import { StomataTab } from './StomataTab';
import { PollinationTab } from './PollinationTab';
import { SeasonsTab } from './SeasonsTab';

type PlantTab = 'photosynthesis' | 'growth' | 'stomata' | 'pollination' | 'seasons';

export function PlantsLab() {
  const { t } = useI18n();
  const [tab, setTab] = useState<PlantTab>('photosynthesis');
  return (
    <section className="scene-v2 scene-plants cell-explorer" data-testid="plants-lab">
      <AmbientLife scene="plants" />
      <Tabs
        label={t('plant.tabs')}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'photosynthesis', label: t('plant.tab.photosynthesis') },
          { id: 'growth', label: t('plant.tab.growth') },
          { id: 'stomata', label: t('plant.tab.stomata') },
          { id: 'pollination', label: t('plant.tab.pollination') },
          { id: 'seasons', label: t('plant.tab.seasons') },
        ]}
      />
      <div style={{ marginBlockStart: '0.75rem' }}>
        {tab === 'photosynthesis' && <PhotosynthesisTab />}
        {tab === 'growth' && <GrowthTab />}
        {tab === 'stomata' && <StomataTab />}
        {tab === 'pollination' && <PollinationTab />}
        {tab === 'seasons' && <SeasonsTab />}
      </div>
    </section>
  );
}
