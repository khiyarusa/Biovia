import { lazy, Suspense, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { LoadingSkeleton } from '@/design/states/States';
import { ErrorBoundary } from '@/app/ErrorBoundary';
import { Button } from '@/design/components';
import { CellExplorer } from '@/features/cell/CellExplorer';

const Explore3D = lazy(() => import('@/scene/Explore3D'));

type ExploreSection = 'body' | 'cell';

function initialSection(): ExploreSection {
  if (typeof window !== 'undefined' && window.location.hash.includes('/explore/cell'))
    return 'cell';
  return 'body';
}

export function ExplorePage() {
  const { t } = useI18n();
  const [section, setSection] = useState<ExploreSection>(initialSection);
  const go = (next: ExploreSection) => {
    setSection(next);
    window.history.replaceState(null, '', next === 'body' ? '#/explore' : '#/explore/cell');
  };
  return (
    <div className="stack" style={{ gap: 0 }}>
      <nav
        className="row"
        aria-label={t('explore.sections')}
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--color-surface)',
          borderBlockEnd: '1px solid var(--color-border)',
        }}
      >
        <Button
          variant={section === 'body' ? 'primary' : 'default'}
          aria-pressed={section === 'body'}
          onClick={() => go('body')}
        >
          {t('explore.sectionBody')}
        </Button>
        <Button
          variant={section === 'cell' ? 'primary' : 'default'}
          aria-pressed={section === 'cell'}
          onClick={() => go('cell')}
        >
          {t('explore.sectionCell')}
        </Button>
      </nav>
      {section === 'body' ? (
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
      ) : (
        <main id="main-content" tabIndex={-1}>
          <CellExplorer />
        </main>
      )}
    </div>
  );
}
