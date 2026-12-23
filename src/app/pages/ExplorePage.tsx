import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { EmptyState } from '@/design/states/States';
import { Button } from '@/design/components';
import { ModeRail } from '@/app/shell/ModeRail';
import { Inspector } from '@/app/shell/Inspector';

export function ExplorePage() {
  const { t } = useI18n();
  const [mode, setMode] = useState('body');
  const [showInspector, setShowInspector] = useState(true);
  const modes = [
    { id: 'body', label: t('level.body'), icon: '🧍' },
    { id: 'organ', label: t('level.organ'), icon: '🫀' },
    { id: 'tissue', label: t('level.tissue'), icon: '🧫' },
    { id: 'cell', label: t('level.cell'), icon: '🔬' },
    { id: 'organelle', label: t('level.organelle'), icon: '⚙️' },
    { id: 'dna', label: t('level.dna'), icon: '🧬' },
  ];
  return (
    <main id="main-content" tabIndex={-1} className="hero-canvas" data-testid="explore-canvas">
      <div className="stack" style={{ alignSelf: 'start' }}>
        <ModeRail items={modes} active={mode} onSelect={setMode} label={t('zoom.levelLabel')} />
      </div>
      <EmptyState
        title={t('empty.title')}
        body={t('empty.body')}
        action={<Button onClick={() => setShowInspector(true)}>{t('more.label')}</Button>}
      />
      {showInspector && (
        <Inspector
          title={t('home.explore')}
          onClose={() => setShowInspector(false)}
          closeLabel={t('settings.close')}
        >
          <p>{t('home.exploreHint')}</p>
          <p className="badge">
            {t('scale.label')}: {t('level.body')}
          </p>
        </Inspector>
      )}
    </main>
  );
}
