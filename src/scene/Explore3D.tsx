import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { nextLowerTier, pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { useBatterySaver } from '@/features/quality/useBatterySaver';
import { detectCapabilities } from '@/scene/capabilities';
import { SceneEngine, type ProjectedLabel, type SceneStats } from '@/scene/SceneEngine';
import { Fallback2D } from '@/scene/Fallback2D';
import { LoadingSkeleton, ErrorState } from '@/design/states/States';
import { Button, Panel, Progress, Slider, Toggle } from '@/design/components';
import { Inspector } from '@/app/shell/Inspector';
import {
  ATLAS_ITEMS,
  BODY_SYSTEMS,
  atlasItemById,
  type AtlasLayer,
  type BodySystem,
} from '@/content/atlas';
import { GUIDED_TOURS } from '@/content/tours';
import { loadSceneAsset } from '@/scene/assetPipeline';
import { emitAppEvent } from '@/lib/events';

export default function Explore3D({ initialPart = null }: { initialPart?: string | null } = {}) {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<SceneEngine | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [system, setSystem] = useState<BodySystem | 'all'>('all');
  const [layer, setLayer] = useState<AtlasLayer | 'all'>('all');
  const [showMore, setShowMore] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const [explode, setExplode] = useState(0);
  const [xray, setXray] = useState(false);
  const [isolate, setIsolate] = useState(false);
  const [fadeOthers, setFadeOthers] = useState(false);
  const [sliceEnabled, setSliceEnabled] = useState(false);
  const [slicePos, setSlicePos] = useState(0.5);
  const [tourId, setTourId] = useState<string | null>(null);
  const [tourStep, setTourStep] = useState(0);
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);
  const [tier, setTier] = useState<QualityTier>(() =>
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality,
  );
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(10);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [backend, setBackend] = useState('WebGL2');
  const [stats, setStats] = useState<SceneStats | null>(null);
  const caps = useMemo(() => detectCapabilities(), []);
  const batterySaver = useBatterySaver();
  const pickTier = useCallback(
    () =>
      batterySaver
        ? nextLowerTier(
            settings.quality === 'auto'
              ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
              : settings.quality,
          )
        : settings.quality === 'auto'
          ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
          : settings.quality,
    [batterySaver, settings.quality, settings.reduceMotion],
  );
  useEffect(() => {
    document.documentElement.dataset.batterySaver = String(batterySaver);
  }, [batterySaver]);
  const lastLabelPush = useRef(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      const s = engineRef.current?.getStats();
      if (s) setStats(s);
    }, 500);
    return () => window.clearInterval(id);
  }, []);

  const selectPart = useCallback((id: string) => {
    setSelected(id);
    emitAppEvent({ type: 'select-part', target: id });
    engineRef.current?.focusEntity(id);
  }, []);

  const handleLabels = useCallback((next: ProjectedLabel[]) => {
    const now = performance.now();
    if (now - lastLabelPush.current < 90) return;
    lastLabelPush.current = now;
    setLabels(next);
  }, []);

  useEffect(() => {
    if (!caps.webgl2 || !canvasRef.current) return;
    let cancelled = false;
    const canvas = canvasRef.current;
    setLoading(true);
    setError(null);
    setProgress(12);
    setBackend('WebGL2');
    const initialTier = pickTier();

    const start = async () => {
      await loadSceneAsset(
        {
          url: '/assets/body.glb',
          fallback: () => {
            setProgress((p) => Math.max(p, 45));
            return true;
          },
        },
        (p) => {
          if (!cancelled) setProgress((prev) => Math.max(prev, p.percent * 0.5));
        },
      );
      if (cancelled) return;
      const engine = new SceneEngine(canvas, {
        tier: initialTier,
        manualTier: settings.quality !== 'auto',
        preferWebGPU: settings.webgpuOptIn,
        postEffects: settings.postEffects,
        reduceMotion: settings.reduceMotion,
        onSelect: (id) => setSelected(id),
        onLabels: handleLabels,
        onTier: (next) => setTier(next),
        onError: (message) => setError(message),
      });
      engineRef.current = engine;
      await engine.init();
      if (!cancelled) {
        if (settings.webgpuOptIn && 'gpu' in navigator) setBackend('WebGPU opt-in');
        setProgress(100);
        setLoading(false);
      }
    };
    void start();
    return () => {
      cancelled = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [
    attempt,
    caps.webgl2,
    handleLabels,
    settings.quality,
    settings.reduceMotion,
    settings.webgpuOptIn,
    settings.postEffects,
    pickTier,
  ]);

  useEffect(() => {
    engineRef.current?.setPostEffects(settings.postEffects);
  }, [settings.postEffects]);

  useEffect(() => {
    engineRef.current?.setCalmMotion(settings.reduceMotion);
  }, [settings.reduceMotion]);

  useEffect(() => {
    if (!initialPart || loading) return;
    setSelected(initialPart);
    engineRef.current?.focusEntity(initialPart);
    emitAppEvent({ type: 'select-part', target: initialPart });
  }, [initialPart, loading]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.setTier(pickTier(), settings.quality !== 'auto' && !batterySaver);
  }, [settings.quality, settings.reduceMotion, pickTier, batterySaver]);

  useEffect(() => {
    engineRef.current?.setViewState({
      system,
      layer,
      explode,
      isolateId: isolate && selected ? selected : null,
      fadeOthers,
      xray,
    });
  }, [system, layer, explode, isolate, selected, fadeOthers, xray]);

  useEffect(() => {
    engineRef.current?.setSlice(sliceEnabled, slicePos);
  }, [sliceEnabled, slicePos]);

  const activeTour = tourId ? (GUIDED_TOURS.find((t) => t.id === tourId) ?? null) : null;
  const step = activeTour?.steps[tourStep] ?? null;

  useEffect(() => {
    if (step) selectPart(step.entityId);
  }, [step, selectPart]);

  const startTour = (id: string) => {
    setTourId(id);
    setTourStep(0);
    setShowMore(false);
  };

  if (!caps.webgl2) {
    return (
      <main id="main-content" tabIndex={-1} className="hero-canvas" data-testid="explore-canvas">
        <Fallback2D selected={selected} onSelect={setSelected} />
        {selected && (
          <SelectedInspector
            id={selected}
            onClose={() => setSelected(null)}
            onSelectRelated={(next) => setSelected(next)}
          />
        )}
      </main>
    );
  }

  if (error) {
    return (
      <main id="main-content" tabIndex={-1} className="hero-canvas">
        <ErrorState
          title={t('error.title')}
          body={t('webgl.unavailable')}
          retryLabel={t('retry')}
          onRetry={() => setAttempt((a) => a + 1)}
        />
      </main>
    );
  }

  const visibleParts = ATLAS_ITEMS.filter((item) =>
    system === 'all' ? item.scene !== undefined : item.systems.includes(system),
  );

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="hero-canvas"
      data-testid="explore-canvas"
      style={{ padding: 0 }}
    >
      <canvas
        ref={canvasRef}
        tabIndex={0}
        aria-label={t('explore.canvasLabel')}
        className="scene-canvas"
      />
      <section
        className="sr-only"
        data-testid="scene-text-alternative"
        aria-label={t('explore.textAlt')}
      >
        <p>{t('explore.textAltIntro')}</p>
        <ul>
          {visibleParts.map((item) => (
            <li key={item.id}>
              {item.plainName[locale]}: {item.function[locale]} ({item.scientificName})
            </li>
          ))}
        </ul>
      </section>
      {loading && (
        <div
          className="stack"
          style={{
            position: 'absolute',
            inset: '1rem',
            maxInlineSize: '22rem',
            pointerEvents: 'none',
          }}
        >
          <p className="badge">{t('loading.scene')}</p>
          <Progress value={progress} label={t('loading.label')} />
          <LoadingSkeleton label={t('loading.label')} rows={2} />
        </div>
      )}
      {!loading &&
        labels
          .filter((l) => l.visible)
          .map((l) => {
            const item = atlasItemById(l.id);
            if (!item) return null;
            const text = item.plainName[locale];
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => selectPart(l.id)}
                style={{
                  position: 'absolute',
                  left: l.x,
                  top: l.y,
                  transform: 'translate(-50%, -130%)',
                  padding: '0.25rem 0.55rem',
                  minHeight: '32px',
                  minWidth: '32px',
                  fontSize: '0.8rem',
                  pointerEvents: 'auto',
                }}
                aria-label={`${text} — ${t('zoom.in')}`}
              >
                {text}
              </button>
            );
          })}
      {!loading && (
        <Button
          className="panel-toggle"
          variant="primary"
          onClick={() => setPanelOpen((v) => !v)}
          aria-expanded={panelOpen}
          data-testid="atlas-toggle"
        >
          {t('parts.label')}
        </Button>
      )}
      {!loading && panelOpen && (
        <div className="panel floating-controls" data-testid="atlas-controls">
          <div className="row" style={{ marginBlockEnd: '0.35rem' }}>
            <span className="spacer" />
            <Button
              variant="ghost"
              onClick={() => setPanelOpen(false)}
              aria-label={t('settings.close')}
            >
              ×
            </Button>
            <span className="badge" data-testid="quality-tier">
              {t('quality.label')}: {t(`settings.quality.${tier}` as Parameters<typeof t>[0])}
            </span>
            <span className="badge">{backend}</span>
            <span className="badge">
              {t('scale.label')} {t('honesty.illustrative')}
            </span>
            <Button
              variant="primary"
              onClick={() => setShowMore((v) => !v)}
              aria-expanded={showMore}
            >
              {t('more.label')}
            </Button>
          </div>
          {showMore && (
            <Panel title={t('explore.moreControls')}>
              <details data-testid="perf-diagnostics" style={{ fontSize: 'var(--text-small)' }}>
                <summary>{t('perf.diagnostics')}</summary>
                <p>
                  {t('perf.tris')}: {stats?.triangles ?? 0} · {t('perf.draws')}:{' '}
                  {stats?.drawCalls ?? 0} · FPS: {stats?.fps ?? 0} · {t('perf.tier')}:{' '}
                  {stats?.tier ?? tier}
                </p>
              </details>
              <div
                className="row"
                role="group"
                aria-label={t('layer.label')}
                data-testid="layer-controls"
              >
                {(['all', 'skin', 'muscular', 'skeleton', 'organs'] as const).map((l) => (
                  <Button
                    key={l}
                    variant={layer === l ? 'primary' : 'default'}
                    onClick={() => setLayer(l)}
                    aria-pressed={layer === l}
                  >
                    {t(`layer.${l}` as Parameters<typeof t>[0])}
                  </Button>
                ))}
              </div>
              <Slider
                label={t('view.explode')}
                value={Math.round(explode * 100)}
                min={0}
                max={100}
                onChange={(v) => setExplode(v / 100)}
                valueText={`${Math.round(explode * 100)}%`}
              />
              <Toggle label={t('view.xray')} checked={xray} onChange={setXray} />
              <Toggle label={t('view.fadeOthers')} checked={fadeOthers} onChange={setFadeOthers} />
              <div className="field">
                <span>{t('view.isolate')}</span>
                <Button
                  variant={isolate ? 'primary' : 'default'}
                  aria-pressed={isolate}
                  disabled={!selected}
                  onClick={() => setIsolate((v) => !v)}
                >
                  {isolate ? t('settings.on') : t('settings.off')}
                </Button>
              </div>
              <Toggle label={t('view.slice')} checked={sliceEnabled} onChange={setSliceEnabled} />
              <Slider
                label={t('view.slicePosition')}
                value={Math.round(slicePos * 100)}
                min={0}
                max={100}
                onChange={(v) => setSlicePos(v / 100)}
                valueText={`${Math.round(slicePos * 100)}%`}
              />
              <div
                className="row"
                style={{ marginBlockStart: '0.5rem' }}
                role="group"
                aria-label={t('tours.title')}
              >
                {GUIDED_TOURS.map((tour) => (
                  <Button
                    key={tour.id}
                    variant={tourId === tour.id ? 'primary' : 'default'}
                    onClick={() => startTour(tour.id)}
                  >
                    {tour.title[locale]}
                  </Button>
                ))}
              </div>
            </Panel>
          )}
          <div className="row" role="group" aria-label={t('systems.label')}>
            <Button
              variant={system === 'all' ? 'primary' : 'default'}
              onClick={() => setSystem('all')}
              aria-pressed={system === 'all'}
            >
              {t('system.all')}
            </Button>
            {BODY_SYSTEMS.map((s) => (
              <Button
                key={s}
                variant={system === s ? 'primary' : 'default'}
                onClick={() => setSystem(s)}
                aria-pressed={system === s}
              >
                {t(`system.${s}` as Parameters<typeof t>[0])}
              </Button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {t('explore.keyboardHint')} {t('explore.touchHint')}
          </p>
          <div
            className="row"
            style={{ marginBlockStart: '0.45rem' }}
            role="group"
            aria-label={t('parts.label')}
          >
            {visibleParts.slice(0, 20).map((item) => (
              <Button
                key={item.id}
                variant={selected === item.id ? 'primary' : 'default'}
                onClick={() => selectPart(item.id)}
                aria-pressed={selected === item.id}
              >
                {item.plainName[locale]}
              </Button>
            ))}
          </div>
          <p
            style={{
              marginBlock: '0.5rem 0',
              fontSize: 'var(--text-small)',
              color: 'var(--color-muted)',
            }}
          >
            {t('explore.keyboardHint')} {t('explore.touchHint')}
          </p>
        </div>
      )}
      {!loading && step && activeTour && (
        <Inspector
          title={activeTour.title[locale]}
          onClose={() => setTourId(null)}
          closeLabel={t('settings.close')}
        >
          <p className="badge">
            {t('tours.step', { current: tourStep + 1, total: activeTour.steps.length })}
          </p>
          <h3>{step.title[locale]}</h3>
          <p>{step.body[locale]}</p>
          <p className="badge">{t(`honesty.${labelKey(step.label)}` as Parameters<typeof t>[0])}</p>
          <details style={{ fontSize: 'var(--text-small)' }}>
            <summary>{t('part.source')}</summary>
            <p>{step.source}</p>
          </details>
          <div className="row" style={{ marginBlockStart: '0.75rem' }}>
            <Button
              onClick={() => setTourStep((s) => Math.max(0, s - 1))}
              disabled={tourStep === 0}
            >
              {locale === 'fa' ? '→' : '←'} {t('tours.back')}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (tourStep >= activeTour.steps.length - 1) setTourId(null);
                else setTourStep((s) => s + 1);
              }}
            >
              {tourStep >= activeTour.steps.length - 1 ? t('tours.finish') : t('tours.next')}
            </Button>
            <Button variant="ghost" onClick={() => setTourId(null)}>
              {t('tours.exit')}
            </Button>
          </div>
        </Inspector>
      )}
      {!loading && !step && selected && (
        <SelectedInspector
          id={selected}
          onClose={() => setSelected(null)}
          onSelectRelated={selectPart}
        />
      )}
    </main>
  );
}

function SelectedInspector({
  id,
  onClose,
  onSelectRelated,
}: {
  id: string;
  onClose: () => void;
  onSelectRelated: (id: string) => void;
}) {
  const { t, locale } = useI18n();
  const item = atlasItemById(id);
  if (!item) return null;
  const size = item.size ? `${item.size.min}–${item.size.max} ${item.size.unit}` : t('part.noSize');
  return (
    <Inspector title={item.plainName[locale]} onClose={onClose} closeLabel={t('settings.close')}>
      <p style={{ marginBlockEnd: '0.25rem', fontStyle: 'italic', color: 'var(--color-muted)' }}>
        {item.scientificName}
      </p>
      <p>{item.function[locale]}</p>
      <p className="badge">
        {t(`honesty.${labelKey(item.function.label)}` as Parameters<typeof t>[0])}
      </p>
      {item.expert && (
        <details style={{ marginBlock: '0.5rem', fontSize: 'var(--text-small)' }}>
          <summary>{t('part.tellMore')}</summary>
          <p>{item.expert[locale]}</p>
          <p className="badge">
            {t(`honesty.${labelKey(item.expert.label)}` as Parameters<typeof t>[0])}
          </p>
        </details>
      )}
      <h3 style={{ marginBlock: '0.75rem 0.25rem' }}>{t('part.funFact')}</h3>
      <p style={{ fontSize: 'var(--text-small)' }}>{item.funFact[locale]}</p>
      <p className="badge">
        {t('scale.label')}: {size}{' '}
        <span>
          {t(`honesty.${labelKey(item.size?.label ?? 'Estimate')}` as Parameters<typeof t>[0])}
        </span>
      </p>
      <p className="badge">
        {t('part.difficulty')}: {t(`difficulty.${item.difficulty}` as Parameters<typeof t>[0])}
      </p>
      {item.related.length > 0 && (
        <div style={{ marginBlockStart: '0.75rem' }}>
          <h3 style={{ marginBlock: '0 0.25rem' }}>{t('part.related')}</h3>
          <div className="row">
            {item.related.map((rel) => {
              const related = atlasItemById(rel);
              if (!related) return null;
              return (
                <Button key={rel} variant="ghost" onClick={() => onSelectRelated(rel)}>
                  {related.plainName[locale]}
                </Button>
              );
            })}
          </div>
        </div>
      )}
      <details style={{ marginBlockStart: '0.5rem', fontSize: 'var(--text-small)' }}>
        <summary>{t('part.source')}</summary>
        <p>{item.function.source}</p>
      </details>
    </Inspector>
  );
}

function labelKey(label: string): string {
  const map: Record<string, string> = {
    'Verified fact': 'verified',
    Simplification: 'simplification',
    Illustrative: 'illustrative',
    Estimate: 'estimate',
    'Not medical advice': 'notMedical',
    Planned: 'planned',
  };
  return map[label] ?? 'verified';
}
