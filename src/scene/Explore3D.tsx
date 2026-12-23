import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { detectCapabilities } from '@/scene/capabilities';
import { SceneEngine, type ProjectedLabel } from '@/scene/SceneEngine';
import { Fallback2D } from '@/scene/Fallback2D';
import { LoadingSkeleton, ErrorState } from '@/design/states/States';
import { Button, Progress } from '@/design/components';
import { Inspector } from '@/app/shell/Inspector';
import { CORE_ORGANS } from '@/scene/bodyModel';
import { loadSceneAsset } from '@/scene/assetPipeline';

const PART_KEYS: Record<string, { name: string; fn: string; scale: string }> = {
  brain: { name: 'organ.brain', fn: 'organ.brain.fn', scale: '~1.4 kg' },
  heart: { name: 'organ.heart', fn: 'organ.heart.fn', scale: '~12 cm' },
  lungs: { name: 'organ.lungs', fn: 'organ.lungs.fn', scale: '~25 cm' },
  liver: { name: 'organ.liver', fn: 'organ.liver.fn', scale: '~15 cm' },
  kidneys: { name: 'organ.kidneys', fn: 'organ.kidneys.fn', scale: '~11 cm' },
  stomach: { name: 'organ.stomach', fn: 'organ.stomach.fn', scale: '~25 cm' },
};

export default function Explore3D() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<SceneEngine | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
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
  const caps = useMemo(() => detectCapabilities(), []);
  const lastLabelPush = useRef(0);

  const selectPart = useCallback((id: string) => {
    setSelected(id);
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
    const initialTier =
      settings.quality === 'auto'
        ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
        : settings.quality;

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
        onSelect: (id) => setSelected(id),
        onLabels: handleLabels,
        onTier: (next) => setTier(next),
        onError: (message) => setError(message),
      });
      engineRef.current = engine;
      await engine.init();
      if (!cancelled) {
        if (window.localStorage.getItem('biovia:prefer-webgpu') === '1' && 'gpu' in navigator)
          setBackend('WebGPU opt-in');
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
  ]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (settings.quality === 'auto') {
      engine.setTier(pickInitialTier({ prefersReducedMotion: settings.reduceMotion }), false);
    } else {
      engine.setTier(settings.quality, true);
    }
  }, [settings.quality, settings.reduceMotion]);

  if (!caps.webgl2) {
    return (
      <main id="main-content" tabIndex={-1} className="hero-canvas" data-testid="explore-canvas">
        <Fallback2D selected={selected} onSelect={setSelected} />
        {selected && <SelectedInspector id={selected} onClose={() => setSelected(null)} />}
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

  const info = selected ? PART_KEYS[selected] : undefined;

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
        style={{
          inlineSize: '100%',
          blockSize: '100%',
          minBlockSize: '70vh',
          display: 'block',
          touchAction: 'none',
        }}
      />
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
            const key = PART_KEYS[l.id]?.name;
            if (!key) return null;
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
                aria-label={`${t(key as Parameters<typeof t>[0])} — ${t('zoom.in')}`}
              >
                {t(key as Parameters<typeof t>[0])}
              </button>
            );
          })}
      {!loading && (
        <div
          className="panel"
          style={{
            position: 'absolute',
            insetBlockEnd: '1rem',
            insetInlineStart: '1rem',
            maxInlineSize: 'min(30rem, calc(100% - 2rem))',
          }}
        >
          <div className="row">
            <span className="badge" data-testid="quality-tier">
              {t('quality.label')}: {t(`settings.quality.${tier}` as Parameters<typeof t>[0])}
            </span>
            <span className="badge">{backend}</span>
            <span className="badge">
              {t('scale.label')} {t('honesty.illustrative')}
            </span>
          </div>
          <p className="sr-only" aria-live="polite">
            {t('explore.keyboardHint')}
          </p>
          <div className="row" style={{ marginBlockStart: '0.5rem' }}>
            {CORE_ORGANS.map((organ) => (
              <Button
                key={organ.id}
                variant={selected === organ.id ? 'primary' : 'default'}
                onClick={() => selectPart(organ.id)}
                aria-pressed={selected === organ.id}
              >
                {locale === 'fa' ? organ.nameFa : organ.nameEn}
              </Button>
            ))}
          </div>
          <p
            style={{
              marginBlock: '0.35rem 0',
              fontSize: 'var(--text-small)',
              color: 'var(--color-muted)',
            }}
          >
            {t('explore.keyboardHint')}
          </p>
        </div>
      )}
      {!loading && info && selected && (
        <SelectedInspector id={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  );
}

function SelectedInspector({ id, onClose }: { id: string; onClose: () => void }) {
  const { t } = useI18n();
  const info = PART_KEYS[id];
  if (!info) return null;
  return (
    <Inspector
      title={t(info.name as Parameters<typeof t>[0])}
      onClose={onClose}
      closeLabel={t('settings.close')}
    >
      <p>{t(info.fn as Parameters<typeof t>[0])}</p>
      <p className="badge">
        {t('scale.label')}: {info.scale} <span>{t('honesty.estimate')}</span>
      </p>
      <p className="badge">{t('honesty.verified')}</p>
    </Inspector>
  );
}
