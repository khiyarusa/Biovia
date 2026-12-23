import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { appVersion } from '@/lib/version';

export function App() {
  const { t, locale, setLocale, dir } = useI18n();
  if (typeof window !== 'undefined' && window.location.search.includes('demo=error')) {
    throw new Error('Demo error boundary trigger');
  }
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  return (
    <main className="shell" dir={dir}>
      {!online && (
        <div className="banner" role="status">
          {t('offline.banner')}
        </div>
      )}
      <header className="topbar">
        <h1>{t('app.name')}</h1>
        <p>{t('app.tagline')}</p>
        <button type="button" onClick={() => setLocale(locale === 'en' ? 'fa' : 'en')}>
          {t('lang.switch')}
        </button>
      </header>
      <section className="hero" aria-label={t('app.name')}>
        <span className="version">{t('app.version', { version: appVersion })}</span>
      </section>
    </main>
  );
}
