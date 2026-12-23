import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider } from '@/design/components';
import {
  BACTERIA_SHAPES,
  BACTERIA_STRUCTURES,
  GROWTH_EXAMPLES,
  type BacteriaShape,
} from '@/content/micro';
import { logisticGrowthCurve } from '@/sim/micro';

function ShapeGlyph({ shape }: { shape: BacteriaShape['id'] }) {
  if (shape === 'cocci') {
    return (
      <g fill="#0d9488" stroke="#134e4a">
        {[
          [80, 60],
          [112, 54],
          [128, 84],
          [96, 92],
          [64, 90],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={15} />
        ))}
      </g>
    );
  }
  if (shape === 'bacilli') {
    return (
      <g fill="#2563eb" stroke="#1e3a8a">
        {[
          [40, 50, 70],
          [120, 40, 50],
          [60, 95, 90],
        ].map(([x, y, w], i) => (
          <rect key={i} x={x} y={y} width={w} height={24} rx={12} />
        ))}
      </g>
    );
  }
  if (shape === 'spirilla') {
    return (
      <g fill="none" stroke="#7c3aed" strokeWidth={10} strokeLinecap="round">
        <path d="M30 70 C55 20, 75 120, 100 70 S145 20, 170 70" />
      </g>
    );
  }
  return (
    <g fill="none" stroke="#b45309" strokeWidth={12} strokeLinecap="round">
      <path d="M60 40 C115 45, 130 85, 105 100" />
      <path d="M120 40 C170 45, 180 85, 160 100" />
    </g>
  );
}

export function BacteriaTab() {
  const { t, locale } = useI18n();
  const [shapeId, setShapeId] = useState<BacteriaShape['id']>('bacilli');
  const [doubling, setDoubling] = useState(60);
  const [capacity, setCapacity] = useState(1000);
  const [hours, setHours] = useState(12);

  const curve = useMemo(
    () =>
      logisticGrowthCurve({
        initial: 1,
        capacity,
        doublingMinutes: doubling,
        hours,
        steps: 48,
      }),
    [doubling, capacity, hours],
  );
  const shape = BACTERIA_SHAPES.find((s) => s.id === shapeId) ?? BACTERIA_SHAPES[0]!;
  const last = curve.at(-1)!;
  const path = curve
    .map((p, i) => {
      const x = 20 + (i / Math.max(1, curve.length - 1)) * 260;
      const y = 100 - (p.count / capacity) * 80;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <Panel title={t('micro.bacteria.title')}>
      <p>{t('micro.bacteria.hint')}</p>
      <div className="row" role="group" aria-label={t('micro.bacteria.shape')}>
        {BACTERIA_SHAPES.map((s) => (
          <Button
            key={s.id}
            variant={shapeId === s.id ? 'primary' : 'default'}
            aria-pressed={shapeId === s.id}
            onClick={() => setShapeId(s.id)}
          >
            {locale === 'fa' ? s.name.fa : s.name.en}
          </Button>
        ))}
      </div>
      <svg
        viewBox="0 0 240 130"
        role="img"
        aria-label={locale === 'fa' ? shape.name.fa : shape.name.en}
        style={{
          inlineSize: 'min(260px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <ShapeGlyph shape={shape.id} />
      </svg>
      <p>
        <strong>{shape.scientificName}</strong> — {locale === 'fa' ? shape.note.fa : shape.note.en}{' '}
        <span className="badge">{shape.label}</span>
      </p>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>{shape.source}</p>

      <h3>{t('micro.bacteria.structures')}</h3>
      <div className="kit-grid">
        {BACTERIA_STRUCTURES.map((s) => (
          <article key={s.id} className="panel" data-testid={`structure-${s.id}`}>
            <strong>{locale === 'fa' ? s.name.fa : s.name.en}</strong>
            <p style={{ fontSize: 'var(--text-small)' }}>
              {locale === 'fa' ? s.role.fa : s.role.en}
            </p>
          </article>
        ))}
      </div>

      <h3>{t('micro.bacteria.growth')}</h3>
      <p>{t('micro.bacteria.growthHint')}</p>
      <div className="row" role="group" aria-label={t('micro.bacteria.examples')}>
        {GROWTH_EXAMPLES.map((g) => (
          <Button
            key={g.id}
            onClick={() => setDoubling(Math.round((g.doublingMin.min + g.doublingMin.max) / 2))}
          >
            {locale === 'fa' ? g.name.fa : g.name.en}
          </Button>
        ))}
      </div>
      <div className="kit-grid">
        {GROWTH_EXAMPLES.map((g) => (
          <article key={g.id} className="panel">
            <strong>{locale === 'fa' ? g.name.fa : g.name.en}</strong>
            <p className="badge">
              {g.doublingMin.min}–{g.doublingMin.max} {g.doublingMin.unit} · {g.label}
            </p>
            <p style={{ fontSize: 'var(--text-small)' }}>
              {locale === 'fa' ? g.note.fa : g.note.en}
            </p>
          </article>
        ))}
      </div>
      <Slider
        label={t('micro.bacteria.doubling')}
        value={doubling}
        min={15}
        max={1440}
        step={15}
        onChange={setDoubling}
        valueText={`${doubling} min`}
      />
      <Slider
        label={t('micro.bacteria.capacity')}
        value={capacity}
        min={100}
        max={5000}
        step={100}
        onChange={setCapacity}
        valueText={`${capacity}`}
      />
      <Slider
        label={t('micro.bacteria.hours')}
        value={hours}
        min={1}
        max={24}
        onChange={setHours}
        valueText={`${hours} h`}
      />
      <svg
        viewBox="0 0 300 120"
        role="img"
        aria-label={t('micro.bacteria.curve')}
        data-testid="bacteria-growth-chart"
        style={{
          inlineSize: 'min(420px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <polyline points={path} fill="none" stroke="#0d9488" strokeWidth="3" />
      </svg>
      <p className="badge" data-testid="bacteria-growth">
        {t('micro.bacteria.result', {
          hours,
          count: Math.round(last.count),
          capacity,
        })}
      </p>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('micro.bacteria.note')} <span className="badge">{t('honesty.simplification')}</span>
      </p>
    </Panel>
  );
}
