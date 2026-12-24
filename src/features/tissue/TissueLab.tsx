import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, QUALITY_PRESETS } from '@/features/quality/quality';
import { Button, Panel } from '@/design/components';
import { TISSUES, tissueById, tissueCellCount, type TissueId } from '@/content/tissues';

const honestyKey = (label: string) =>
  ({
    'Verified fact': 'verified',
    Simplification: 'simplification',
    Illustrative: 'illustrative',
    Estimate: 'estimate',
  })[label] ?? 'verified';

function Epithelium({ count }: { count: number }) {
  const cols = Math.max(4, Math.round(Math.sqrt(count * 2)));
  const cells = [];
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = 28 + col * (364 / cols);
    const y = 40 + row * 46;
    cells.push(
      <g
        key={i}
        className="tissue-anim tissue-shimmer"
        style={{ animationDelay: `${(i % 7) * 0.25}s` }}
      >
        <rect
          x={x}
          y={y}
          width={364 / cols - 4}
          height="38"
          rx="9"
          fill="#bae6fd"
          stroke="#0369a1"
          strokeWidth="1.5"
        />
        <ellipse cx={x + 364 / cols / 2 - 2} cy={y + 21} rx="6" ry="4" fill="#075985" />
      </g>,
    );
  }
  return (
    <g data-testid="tissue-cells" data-count={count}>
      <rect x="14" y="20" width="392" height="258" rx="18" fill="#e0f2fe" opacity="0.55" />
      {cells}
    </g>
  );
}

function Muscle({ count }: { count: number }) {
  const fibers = Math.max(4, Math.min(12, Math.round(count / 3)));
  return (
    <g data-testid="tissue-cells" data-count={fibers}>
      {Array.from({ length: fibers }, (_, i) => {
        const y = 34 + i * (232 / fibers);
        const h = 232 / fibers - 6;
        return (
          <g
            key={i}
            className="tissue-anim tissue-contract"
            style={{ animationDelay: `${i * 0.14}s` }}
          >
            <rect
              x="34"
              y={y}
              width="352"
              height={h}
              rx={h / 2}
              fill="#fca5a5"
              stroke="#b91c1c"
              strokeWidth="1.5"
            />
            {Array.from({ length: 9 }, (_, k) => (
              <line
                key={k}
                x1={66 + k * 34}
                y1={y + 3}
                x2={66 + k * 34}
                y2={y + h - 3}
                stroke="#fee2e2"
                strokeWidth="1.4"
                opacity="0.85"
              />
            ))}
          </g>
        );
      })}
    </g>
  );
}

function Nerve({ count }: { count: number }) {
  const bundles = Math.max(3, Math.min(5, Math.round(count / 6)));
  return (
    <g data-testid="tissue-cells" data-count={bundles}>
      <rect x="14" y="20" width="392" height="258" rx="18" fill="#ede9fe" opacity="0.6" />
      {Array.from({ length: bundles }, (_, i) => {
        const y = 60 + i * (180 / bundles);
        return (
          <g key={i}>
            <line
              x1="46"
              y1={y}
              x2="376"
              y2={y}
              stroke="#8b5cf6"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.4"
            />
            {[0, 1, 2, 3].map((k) => (
              <rect
                key={k}
                x={86 + k * 72}
                y={y - 6}
                width="46"
                height="12"
                rx="6"
                fill="#ddd6fe"
                stroke="#7c3aed"
                strokeWidth="1"
              />
            ))}
            <circle
              cx="52"
              cy={y}
              r="5"
              fill="#fef08a"
              className="tissue-anim tissue-pulse-x"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          </g>
        );
      })}
    </g>
  );
}

function Blood({ count }: { count: number }) {
  const cells = Array.from({ length: count }, (_, i) => {
    const x = 46 + ((i * 61) % 330);
    const y = 46 + ((i * 43) % 214);
    const r = 9 + (i % 3);
    return (
      <g
        key={i}
        className="tissue-anim tissue-flow"
        style={{ animationDelay: `${(i % 9) * 0.35}s` }}
        data-testid="blood-cell"
      >
        <ellipse cx={x} cy={y} rx={r} ry={r * 0.72} fill="#ef4444" opacity="0.85" />
        <ellipse cx={x} cy={y} rx={r * 0.5} ry={r * 0.34} fill="#fecaca" opacity="0.9" />
      </g>
    );
  });
  const whiteCount = Math.max(1, Math.round(count / 12));
  return (
    <g data-testid="tissue-cells" data-count={count}>
      <rect x="14" y="20" width="392" height="258" rx="18" fill="#fee2e2" opacity="0.55" />
      {cells}
      {Array.from({ length: whiteCount }, (_, i) => (
        <g key={`w${i}`} className="tissue-anim tissue-shimmer">
          <circle
            cx={90 + i * 150}
            cy={84 + i * 110}
            r="14"
            fill="#f5f3ff"
            stroke="#6d28d9"
            strokeWidth="2"
          />
          <circle cx={90 + i * 150} cy={84 + i * 110} r="6" fill="#7c3aed" />
        </g>
      ))}
      {Array.from({ length: Math.max(3, Math.round(count / 4)) }, (_, i) => (
        <circle
          key={`p${i}`}
          cx={70 + ((i * 97) % 290)}
          cy={60 + ((i * 71) % 190)}
          r="2.5"
          fill="#fb923c"
          className="tissue-anim tissue-shimmer"
        />
      ))}
    </g>
  );
}

function Bone({ count }: { count: number }) {
  const struts = Math.max(5, Math.min(12, Math.round(count / 3)));
  return (
    <g data-testid="tissue-cells" data-count={struts}>
      <rect x="14" y="20" width="392" height="258" rx="18" fill="#fef3c7" opacity="0.5" />
      {Array.from({ length: struts }, (_, i) => {
        const x = 44 + i * (332 / struts);
        return (
          <g
            key={i}
            className="tissue-anim tissue-shimmer"
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            <line
              x1={x}
              y1="44"
              x2={x + 22}
              y2="252"
              stroke="#d97706"
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.75"
            />
            <line
              x1={x - 16}
              y1="70"
              x2={x + 30}
              y2="226"
              stroke="#f59e0b"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.7"
            />
            <circle cx={x + 11} cy="148" r="5" fill="#78350f" />
          </g>
        );
      })}
      {Array.from({ length: 3 }, (_, i) => (
        <circle
          key={`o${i}`}
          cx={110 + i * 100}
          cy={150}
          r="34"
          fill="none"
          stroke="#b45309"
          strokeWidth="2"
          strokeDasharray="6 6"
          opacity="0.5"
        />
      ))}
    </g>
  );
}

export function TissueLab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const [tissueId, setTissueId] = useState<TissueId>('epithelium');
  const tissue = tissueById(tissueId);
  const tier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const count = useMemo(() => tissueCellCount(QUALITY_PRESETS[tier].labelDensity), [tier]);
  return (
    <section className="tissue-lab stack" data-testid="tissue-lab">
      <div className="row" role="group" aria-label={t('tissue.typeLabel')}>
        {TISSUES.map((item) => (
          <Button
            key={item.id}
            variant={tissueId === item.id ? 'primary' : 'default'}
            aria-pressed={tissueId === item.id}
            onClick={() => setTissueId(item.id)}
          >
            {item.plainName[locale]}
          </Button>
        ))}
      </div>
      <p style={{ marginBlock: '0.5rem' }}>{tissue.function[locale]}</p>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="cell-stage" style={{ flex: '1 1 24rem' }}>
          <svg
            viewBox="0 0 420 300"
            role="img"
            aria-label={`${tissue.plainName[locale]} — ${tissue.scientificName}`}
            style={{
              inlineSize: '100%',
              maxBlockSize: '24rem',
              background: 'var(--color-surface-2)',
              borderRadius: '1rem',
            }}
          >
            {tissueId === 'epithelium' && <Epithelium count={count} />}
            {tissueId === 'muscle' && <Muscle count={count} />}
            {tissueId === 'nerve' && <Nerve count={count} />}
            {tissueId === 'blood' && <Blood count={count} />}
            {tissueId === 'bone' && <Bone count={count} />}
          </svg>
          <p className="badge" data-testid="tissue-count">
            {t('tissue.glyphs')}: {count} · {t('scale.label')} {t('honesty.illustrative')}
          </p>
        </div>
        <Panel title={tissue.plainName[locale]}>
          <p style={{ fontStyle: 'italic', color: 'var(--color-muted)' }}>
            {tissue.scientificName}
          </p>
          <p>{tissue.function[locale]}</p>
          <p className="badge">
            {t(`honesty.${honestyKey(tissue.function.label)}` as Parameters<typeof t>[0])}
          </p>
          <h3 style={{ marginBlock: '0.75rem 0.25rem' }}>{t('tissue.didYouKnow')}</h3>
          <p style={{ fontSize: 'var(--text-small)' }}>{tissue.fact[locale]}</p>
          <p className="badge">
            {t(`honesty.${honestyKey(tissue.fact.label)}` as Parameters<typeof t>[0])}
          </p>
          <details style={{ marginBlockStart: '0.5rem', fontSize: 'var(--text-small)' }}>
            <summary>{t('part.source')}</summary>
            <p>{tissue.function.source}</p>
            <p>{tissue.fact.source}</p>
          </details>
        </Panel>
      </div>
    </section>
  );
}
