import { lazy, Suspense } from 'react';
import { useI18n } from '@/lib/i18n';
import { LoadingSkeleton } from '@/design/states/States';
import { ErrorBoundary } from '@/app/ErrorBoundary';

const Explore3D = lazy(() => import('@/scene/Explore3D'));

export function ExplorePage() {
  const { t } = useI18n();
  return (
    <ErrorBoundary
      fallbackTitle={t('error.title')}
      fallbackBody={t('error.body')}
      retryLabel={t('error.retry')}
    >
      <Suspense
        fallback={
          <main id="main-content" tabIndex={-1} className="hero-canvas">
            <LoadingSkeleton label={t('loading.scene')} />
          </main>
        }
      >
        <Explore3D />
      </Suspense>
    </ErrorBoundary>
  );
}
