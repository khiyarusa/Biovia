import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { AppShell } from '@/app/shell/AppShell';
import { HomePage } from '@/app/pages/HomePage';
import { ExplorePage } from '@/app/pages/ExplorePage';
import { MissionsPage } from '@/app/pages/MissionsPage';
import { KitGallery } from '@/app/pages/KitGallery';
import { OnboardingDialog } from '@/features/onboarding/OnboardingDialog';
import { LoadingSkeleton, OfflineBanner } from '@/design/states/States';
import { ErrorBoundary } from '@/app/ErrorBoundary';
import { subscribeAppEvents } from '@/lib/events';
import { registerServiceWorker } from '@/lib/offline';
import { dispatchProgressEvent } from '@/features/missions/progress';

const LibraryPage = lazy(() =>
  import('@/app/pages/LibraryPage').then((m) => ({ default: m.LibraryPage })),
);

type Route = 'home' | 'explore' | 'missions' | 'library' | 'kit';

function readRoute(): Route {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash === '__kit' && import.meta.env.DEV) return 'kit';
  if (hash === 'explore' || hash.startsWith('explore/')) return 'explore';
  if (hash === 'missions') return 'missions';
  if (hash === 'library') return 'library';
  if (window.location.pathname === '/__kit' && import.meta.env.DEV) return 'kit';
  return 'home';
}

export function App() {
  if (typeof window !== 'undefined' && window.location.search.includes('demo=error')) {
    throw new Error('Demo error boundary trigger');
  }
  const { t, setLocale, dir } = useI18n();
  const settings = useSettings();
  const [route, setRoute] = useState<Route>(() => readRoute());
  const [online, setOnline] = useState(true);

  const prevLanguage = useRef(settings.language);
  useEffect(() => {
    if (prevLanguage.current !== settings.language) {
      prevLanguage.current = settings.language;
      setLocale(settings.language);
    }
  }, [settings.language, setLocale]);

  useEffect(() => subscribeAppEvents(dispatchProgressEvent), []);

  useEffect(() => {
    void registerServiceWorker();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.dataset.density = settings.density;
    root.dataset.reduceMotion = String(settings.reduceMotion);
    root.dataset.highContrast = String(settings.highContrast);
    root.dataset.largeText = String(settings.largeText);
    root.dataset.colorblindSafe = String(settings.colorblindSafe);
    root.dataset.persianNumerals = String(settings.persianNumerals);
    root.lang = settings.language;
    root.dir = settings.language === 'fa' ? 'rtl' : 'ltr';
  }, [settings]);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    const onHash = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  const navigate = (next: Route) => {
    setRoute(next);
    window.history.replaceState(null, '', next === 'home' ? '#/' : `#/${next}`);
  };

  if (route === 'kit') return <KitGallery />;

  const status = (
    <>
      <span>{t('app.name')}</span>
      <span>{settings.language.toUpperCase()}</span>
      <span>{settings.quality}</span>
    </>
  );

  const routeKey =
    route === 'home'
      ? 'home.explore'
      : route === 'explore'
        ? 'home.explore'
        : route === 'missions'
          ? 'home.missions'
          : 'home.library';
  return (
    <AppShell onHome={() => navigate('home')} status={status}>
      <a href="#main-content" className="sr-only">
        {t('skip.content')}
      </a>
      <div className="sr-only" aria-live="polite" data-testid="route-live">
        {t('route.announce', { page: t(routeKey) })}
      </div>
      {!online && <OfflineBanner message={t('offline.banner')} />}
      {route === 'home' && <HomePage onNavigate={navigate} />}
      {route === 'explore' && <ExplorePage />}
      {route === 'missions' && (
        <ErrorBoundary
          fallbackTitle={t('error.title')}
          fallbackBody={t('error.body')}
          retryLabel={t('error.retry')}
        >
          <MissionsPage />
        </ErrorBoundary>
      )}
      {route === 'library' && (
        <ErrorBoundary
          fallbackTitle={t('error.title')}
          fallbackBody={t('error.body')}
          retryLabel={t('error.retry')}
        >
          <Suspense
            fallback={
              <main id="main-content" tabIndex={-1} className="hero-canvas">
                <LoadingSkeleton label={t('loading.label')} />
              </main>
            }
          >
            <LibraryPage />
          </Suspense>
        </ErrorBoundary>
      )}
      <OnboardingDialog key={dir} />
    </AppShell>
  );
}
