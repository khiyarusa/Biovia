import { useMemo, useState } from 'react';
import { emitAppEvent } from '@/lib/events';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { evolutionLod } from './lod';
import { Button, Panel, Slider } from '@/design/components';
import {
  runSelection,
  traitHistogram,
  traitMeanFor,
  type GenerationSnapshot,
  type SelectionPressure,
} from '@/sim/evolution';

const PRESSURES: SelectionPressure[] = ['predator', 'climate', 'food'];

export function SelectionTab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const tier: QualityTier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const lod = evolutionLod(tier);
  const [variation, setVariation] = useState(30);
  const [herit, setHerit] = useState(60);
  const [pressure, setPressure] = useState<SelectionPressure>('predator');
  const [strength, setStrength] = useState(50);
  const [seed, setSeed] = useState(7);
  const [history, setHistory] = useState<GenerationSnapshot[]>([]);

  const current: GenerationSnapshot = history.at(-1) ?? {
    generation: 0,
    alleleFreq: 0.5,
    traitMean: traitMeanFor(0.5),
    histogram: traitHistogram(traitMeanFor(0.5), variation / 100),
  };

  const path = useMemo(() => {
    const points = [{ generation: 0, traitMean: traitMeanFor(0.5) }, ...history];
    return points
      .map(
        (h, i) =>
          `${10 + (i / Math.max(1, points.length - 1)) * 280},${110 - (h.traitMean / 100) * 90}`,
      )
      .join(' ');
  }, [history]);

  const run = (generations: number) => {
    emitAppEvent({ type: 'run-sim', target: 'evolution-selection' });
    setHistory(
      runSelection(
        {
          variation: variation / 100,
          heritability: herit / 100,
          pressure,
          pressureStrength: strength / 100,
        },
        generations,
        seed,
      ),
    );
  };

  const reset = () => {
    setVariation(30);
    setHerit(60);
    setPressure('predator');
    setStrength(50);
    setSeed(7);
    setHistory([]);
  };

  const fixed = current.alleleFreq >= 0.99;
  const lost = current.alleleFreq <= 0.01;

  return (
    <Panel title={t('evo.selection.title')}>
      <p>{t('evo.selection.hint')}</p>
      <Slider
        label={t('evo.variation')}
        value={variation}
        min={5}
        max={100}
        onChange={setVariation}
        valueText={`${variation}%`}
      />
      <Slider
        label={t('evo.heritability')}
        value={herit}
        min={0}
        max={100}
        onChange={setHerit}
        valueText={`${herit}%`}
      />
      <Slider
        label={t('evo.pressureStrength')}
        value={strength}
        min={0}
        max={100}
        onChange={setStrength}
        valueText={`${strength}%`}
      />
      <div className="row" role="group" aria-label={t('evo.pressure')}>
        {PRESSURES.map((p) => (
          <Button
            key={p}
            variant={pressure === p ? 'primary' : 'default'}
            aria-pressed={pressure === p}
            onClick={() => setPressure(p)}
          >
            {t(`evo.pressure.${p}` as Parameters<typeof t>[0])}
          </Button>
        ))}
      </div>
      <div className="row">
        <Button variant="primary" onClick={() => run(15)}>
          {t('evo.runSelection')}
        </Button>
        <Button onClick={() => run(50)}>{t('evo.run50')}</Button>
        <Button variant="ghost" onClick={reset}>
          {t('evo.reset')}
        </Button>
      </div>
      <div data-testid="selection-result" aria-live="polite">
        <p className="badge">
          {t('evo.generation')}: {current.generation} · {t('evo.traitMean')}: {current.traitMean} ·{' '}
          {t('evo.alleleFreq')}: {Math.round(current.alleleFreq * 100)}%
        </p>
        {(fixed || lost) && (
          <p className="state-card" role="status" data-testid="selection-endstate">
            {fixed ? t('evo.fixed') : t('evo.lost')}
          </p>
        )}
      </div>
      <svg
        viewBox="0 0 300 120"
        role="img"
        aria-label={t('evo.selection.graph')}
        style={{
          inlineSize: 'min(420px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <polyline points={path} fill="none" stroke="#7c3aed" strokeWidth="3" />
      </svg>
      <h3>{t('evo.histogram')}</h3>
      <svg
        viewBox="0 0 300 100"
        role="img"
        aria-label={t('evo.histogram')}
        data-testid="trait-histogram"
        style={{
          inlineSize: 'min(420px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        {(() => {
          const bars =
            lod.histogramBars === 6 && current.histogram.length === 12
              ? Array.from(
                  { length: 6 },
                  (_, i) => current.histogram[2 * i]! + current.histogram[2 * i + 1]!,
                )
              : current.histogram;
          const step = 300 / bars.length;
          return bars.map((v, i) => {
            const h = Math.max(1, v * 160);
            return (
              <rect
                key={i}
                x={8 + i * step}
                y={88 - h}
                width={Math.max(8, step - 6)}
                height={h}
                rx={3}
                fill={i % 2 === 0 ? '#2563eb' : '#0d9488'}
                data-testid="histogram-bar"
              />
            );
          });
        })()}
      </svg>
      <ul className="sr-only" data-testid="histogram-text-mirror">
        {current.histogram.map((v, i) => (
          <li key={i}>
            {Math.round(((i + 0.5) / current.histogram.length) * 100)}%: {(v * 100).toFixed(1)}%
            (quality {tier}, bars {lod.histogramBars})
          </li>
        ))}
      </ul>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('evo.selection.note')} · {t('evo.seed')}: {seed} ·{' '}
        <span className="badge">{locale === 'fa' ? 'تخمینی' : 'Illustrative'}</span>
      </p>
    </Panel>
  );
}
