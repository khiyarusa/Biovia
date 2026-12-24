import { lazy, Suspense, useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { LoadingSkeleton } from '@/design/states/States';
import { ErrorBoundary } from '@/app/ErrorBoundary';
import { Button } from '@/design/components';
import { BeginnerJourney, JOURNEY_STEPS } from '@/features/onboarding/BeginnerJourney';
import { prefetchOnIdle, prefetchOnIntent } from '@/lib/prefetch';

const Explore3D = lazy(() => import('@/scene/Explore3D'));
const CellExplorer = lazy(() =>
  import('@/features/cell/CellExplorer').then((m) => ({ default: m.CellExplorer })),
);
const DnaLab = lazy(() => import('@/features/dna/DnaLab').then((m) => ({ default: m.DnaLab })));
const GeneticsLab = lazy(() =>
  import('@/features/genetics/GeneticsLab').then((m) => ({ default: m.GeneticsLab })),
);
const PhysiologyLab = lazy(() =>
  import('@/features/physio/PhysiologyLab').then((m) => ({ default: m.PhysiologyLab })),
);
const EcologyLab = lazy(() =>
  import('@/features/ecology/EcologyLab').then((m) => ({ default: m.EcologyLab })),
);
const EvolutionLab = lazy(() =>
  import('@/features/evolution/EvolutionLab').then((m) => ({ default: m.EvolutionLab })),
);
const MicroLab = lazy(() =>
  import('@/features/micro/MicroLab').then((m) => ({ default: m.MicroLab })),
);
const PlantsLab = lazy(() =>
  import('@/features/plants/PlantsLab').then((m) => ({ default: m.PlantsLab })),
);
const TissueLab = lazy(() =>
  import('@/features/tissue/TissueLab').then((m) => ({ default: m.TissueLab })),
);

type ExploreSection =
  | 'body'
  | 'tissue'
  | 'cell'
  | 'dna'
  | 'genetics'
  | 'physiology'
  | 'ecology'
  | 'evolution'
  | 'micro'
  | 'plants';

function initialSection(): ExploreSection {
  if (typeof window === 'undefined') return 'body';
  if (window.location.hash.includes('/explore/tissue')) return 'tissue';
  if (window.location.hash.includes('/explore/organelle')) return 'cell';
  if (window.location.hash.includes('/explore/cell')) return 'cell';
  if (window.location.hash.includes('/explore/dna')) return 'dna';
  if (window.location.hash.includes('/explore/genetics')) return 'genetics';
  if (window.location.hash.includes('/explore/physiology')) return 'physiology';
  if (window.location.hash.includes('/explore/ecology')) return 'ecology';
  if (window.location.hash.includes('/explore/evolution')) return 'evolution';
  if (window.location.hash.includes('/explore/micro')) return 'micro';
  if (window.location.hash.includes('/explore/plants')) return 'plants';
  return 'body';
}

const NAV: { id: ExploreSection; key: string }[] = [
  { id: 'body', key: 'explore.sectionBody' },
  { id: 'tissue', key: 'explore.sectionTissue' },
  { id: 'cell', key: 'explore.sectionCell' },
  { id: 'dna', key: 'explore.sectionDna' },
  { id: 'genetics', key: 'explore.sectionGenetics' },
  { id: 'physiology', key: 'explore.sectionPhysiology' },
  { id: 'ecology', key: 'explore.sectionEcology' },
  { id: 'evolution', key: 'explore.sectionEvolution' },
  { id: 'micro', key: 'explore.sectionMicro' },
  { id: 'plants', key: 'explore.sectionPlants' },
];

const SECTION_LOADERS: Record<ExploreSection, () => Promise<unknown>> = {
  body: () => import('@/scene/Explore3D'),
  tissue: () => import('@/features/tissue/TissueLab'),
  cell: () => import('@/features/cell/CellExplorer'),
  dna: () => import('@/features/dna/DnaLab'),
  genetics: () => import('@/features/genetics/GeneticsLab'),
  physiology: () => import('@/features/physio/PhysiologyLab'),
  ecology: () => import('@/features/ecology/EcologyLab'),
  evolution: () => import('@/features/evolution/EvolutionLab'),
  micro: () => import('@/features/micro/MicroLab'),
  plants: () => import('@/features/plants/PlantsLab'),
};

export function ExplorePage() {
  const { t } = useI18n();
  const [section, setSection] = useState<ExploreSection>(initialSection);
  const [journeyStep, setJourneyStep] = useState<number | null>(() => {
    if (typeof window === 'undefined') return 0;
    return window.localStorage.getItem('biovia:beginner-journey') === 'done' ? null : 0;
  });
  const go = (next: ExploreSection) => {
    setSection(next);
    window.history.replaceState(null, '', next === 'body' ? '#/explore' : `#/explore/${next}`);
  };
  const finishJourney = () => {
    try {
      window.localStorage.setItem('biovia:beginner-journey', 'done');
    } catch {
      // ignore storage failures
    }
    setJourneyStep(null);
  };
  const goJourney = (next: number) => {
    const clamped = Math.max(0, Math.min(JOURNEY_STEPS.length - 1, next));
    setJourneyStep(clamped);
    const step = JOURNEY_STEPS[clamped]!;
    if (step === 'body' || step === 'heart') go('body');
    else if (step === 'cell') go('cell');
    else go('dna');
  };
  // Prefetch only adjacent labs on idle (never on home).
  useEffect(() => {
    const idx = NAV.findIndex((n) => n.id === section);
    const neighbours = [NAV[idx - 1], NAV[idx + 1]]
      .filter((n): n is { id: ExploreSection; key: string } => Boolean(n))
      .map((n) => SECTION_LOADERS[n.id]);
    if (neighbours.length === 0) return;
    return prefetchOnIdle(neighbours);
  }, [section]);
  const journeyPart =
    journeyStep !== null && JOURNEY_STEPS[journeyStep] === 'heart' ? 'heart' : null;
  return (
    <div className="explore-page" data-testid="explore-page">
      {journeyStep !== null && (
        <BeginnerJourney
          step={journeyStep}
          onStep={goJourney}
          onDismiss={finishJourney}
          floating={section === 'body'}
        />
      )}
      <nav className="section-rail" aria-label={t('explore.sections')}>
        {NAV.map((item) => (
          <Button
            key={item.id}
            variant={section === item.id ? 'primary' : 'default'}
            aria-pressed={section === item.id}
            onClick={() => go(item.id)}
            onPointerEnter={() => prefetchOnIntent(SECTION_LOADERS[item.id])}
            onFocus={() => prefetchOnIntent(SECTION_LOADERS[item.id])}
          >
            {t(item.key as Parameters<typeof t>[0])}
          </Button>
        ))}
      </nav>
      <Suspense
        key={section}
        fallback={
          <main id="main-content" tabIndex={-1} className="hero-canvas">
            <LoadingSkeleton label={t('loading.scene')} />
          </main>
        }
      >
        {section === 'body' ? (
          <ErrorBoundary
            fallbackTitle={t('error.title')}
            fallbackBody={t('error.body')}
            retryLabel={t('error.retry')}
          >
            <Explore3D initialPart={journeyPart} />
          </ErrorBoundary>
        ) : (
          <ErrorBoundary
            fallbackTitle={t('error.title')}
            fallbackBody={t('error.body')}
            retryLabel={t('error.retry')}
          >
            <main id="main-content" tabIndex={-1}>
              {section === 'tissue' && <TissueLab />}
              {section === 'cell' && <CellExplorer />}
              {section === 'dna' && <DnaLab />}
              {section === 'genetics' && <GeneticsLab />}
              {section === 'physiology' && <PhysiologyLab />}
              {section === 'ecology' && <EcologyLab />}
              {section === 'evolution' && <EvolutionLab />}
              {section === 'micro' && <MicroLab />}
              {section === 'plants' && <PlantsLab />}
            </main>
          </ErrorBoundary>
        )}
      </Suspense>
    </div>
  );
}
