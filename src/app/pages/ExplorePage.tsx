import { lazy, Suspense, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { LoadingSkeleton } from '@/design/states/States';
import { ErrorBoundary } from '@/app/ErrorBoundary';
import { Button } from '@/design/components';
import { CellExplorer } from '@/features/cell/CellExplorer';
import { DnaLab } from '@/features/dna/DnaLab';
import { GeneticsLab } from '@/features/genetics/GeneticsLab';
import { PhysiologyLab } from '@/features/physio/PhysiologyLab';
import { EcologyLab } from '@/features/ecology/EcologyLab';

const Explore3D = lazy(() => import('@/scene/Explore3D'));

type ExploreSection = 'body' | 'cell' | 'dna' | 'genetics' | 'physiology' | 'ecology';

function initialSection(): ExploreSection {
  if (typeof window === 'undefined') return 'body';
  if (window.location.hash.includes('/explore/cell')) return 'cell';
  if (window.location.hash.includes('/explore/dna')) return 'dna';
  if (window.location.hash.includes('/explore/genetics')) return 'genetics';
  if (window.location.hash.includes('/explore/physiology')) return 'physiology';
  if (window.location.hash.includes('/explore/ecology')) return 'ecology';
  return 'body';
}

export function ExplorePage() {
  const { t } = useI18n();
  const [section, setSection] = useState<ExploreSection>(initialSection);
  const go = (next: ExploreSection) => {
    setSection(next);
    window.history.replaceState(null, '', next === 'body' ? '#/explore' : `#/explore/${next}`);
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
        <Button
          variant={section === 'dna' ? 'primary' : 'default'}
          aria-pressed={section === 'dna'}
          onClick={() => go('dna')}
        >
          {t('explore.sectionDna')}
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
      ) : section === 'cell' ? (
        <main id="main-content" tabIndex={-1}>
          <CellExplorer />
        </main>
      ) : section === 'dna' ? (
        <main id="main-content" tabIndex={-1}>
          <DnaLab />
        </main>
      ) : section === 'genetics' ? (
        <main id="main-content" tabIndex={-1}>
          <GeneticsLab />
        </main>
      ) : section === 'physiology' ? (
        <main id="main-content" tabIndex={-1}>
          <PhysiologyLab />
        </main>
      ) : (
        <main id="main-content" tabIndex={-1}>
          <EcologyLab />
        </main>
      )}
    </div>
  );
}
