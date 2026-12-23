import { lazy, Suspense, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings, updateSettings } from '@/features/settings/useSettings';
import { Button } from '@/design/components';
import { appVersion } from '@/lib/version';
const GlobalSearch = lazy(() =>
  import('@/features/search/GlobalSearch').then((m) => ({ default: m.GlobalSearch })),
);

export function TopBar({ onHome }: { onHome: () => void }) {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const [searchOpen, setSearchOpen] = useState(false);
  const toggleLang = () => {
    const next = locale === 'en' ? 'fa' : 'en';
    updateSettings({ language: next });
  };
  return (
    <header className="topbar">
      <button type="button" className="btn-ghost brand" onClick={onHome} aria-label={t('app.name')}>
        <h1 className="brand" style={{ margin: 0 }}>
          {t('app.name')}
        </h1>
      </button>
      <span className="version">{t('app.version', { version: appVersion })}</span>
      <span className="spacer" />
      <Button
        onClick={() => setSearchOpen(true)}
        aria-label={t('search.open')}
        data-testid="open-search"
      >
        {t('search.open')}
      </Button>
      <Button onClick={toggleLang} aria-label={t('lang.label')} data-testid="lang-switch">
        {t('lang.switch')}
      </Button>
      <span className="sr-only" data-testid="current-theme">
        {settings.theme}
      </span>
      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}
