import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { EmptyState } from '@/design/states/States';
import { Button } from '@/design/components';
import { SettingsPanel } from '@/features/settings/SettingsPanel';

export function LibraryPage({ standaloneSettings = false }: { standaloneSettings?: boolean }) {
  const { t } = useI18n();
  const [settingsOpen, setSettingsOpen] = useState(standaloneSettings);
  return (
    <main id="main-content" tabIndex={-1} className="hero-canvas">
      <div className="stack" style={{ width: 'min(42rem, 100%)' }}>
        <EmptyState
          title={t('empty.title')}
          body={t('empty.body')}
          action={<Button onClick={() => setSettingsOpen(true)}>{t('settings.title')}</Button>}
        />
        {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
      </div>
    </main>
  );
}
