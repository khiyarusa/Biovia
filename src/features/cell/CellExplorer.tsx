import { useMemo, useState } from 'react';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, QUALITY_PRESETS } from '@/features/quality/quality';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider, Tabs, Tooltip } from '@/design/components';
import { MOLECULAR_FACTS } from '@/content/molecular';
import {
  CELL_TYPES,
  MISCONCEPTIONS,
  ORGANELLES,
  organelleParticleCount,
  type CellTypeId,
  type Organelle,
} from '@/content/cells';
import {
  DEFAULT_TRANSPORT,
  simulateTransport,
  type TransportInputs,
  type TransportMode,
} from '@/sim/transport';

const SHAPE_POS: Record<string, [number, number]> = {
  nucleus: [150, 120],
  mitochondria: [245, 95],
  ribosome: [205, 185],
  er: [110, 185],
  golgi: [285, 165],
  lysosome: [245, 230],
  vacuole: [185, 225],
  chloroplast: [95, 95],
  'cell-wall': [210, 150],
  membrane: [210, 150],
  cytoskeleton: [300, 110],
  flagellum: [355, 150],
};

const ZOOM_ICON: Record<string, string> = {
  nucleus: '◉',
  mitochondria: '⬭',
  ribosome: '••',
  er: '≋',
  golgi: '☰',
  lysosome: '●',
  vacuole: '○',
  chloroplast: '❋',
  'cell-wall': '▢',
  membrane: '◯',
  cytoskeleton: '⋈',
  flagellum: '〰',
};

const labelOf = (o: Organelle, locale: 'en' | 'fa') => o.plainName[locale];
const honestyKey = (label: string) =>
  ({
    'Verified fact': 'verified',
    Simplification: 'simplification',
    Illustrative: 'illustrative',
    Estimate: 'estimate',
  })[label] ?? 'verified';

export function CellExplorer() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const tier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const density = QUALITY_PRESETS[tier].labelDensity;
  const lipidCount = Math.max(8, Math.round(density * 24));
  const cytoDots = Math.max(4, Math.round(density * 16));
  const traffic = organelleParticleCount(density);
  const [cellType, setCellType] = useState<CellTypeId>('animal');
  const [selectedId, setSelectedId] = useState<string>('nucleus');
  const [cutaway, setCutaway] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [compare, setCompare] = useState(false);
  const [mode, setMode] = useState<TransportMode>('diffusion');
  const [outside, setOutside] = useState(DEFAULT_TRANSPORT.outside);
  const [inside, setInside] = useState(DEFAULT_TRANSPORT.inside);
  const [tonicity, setTonicity] = useState(DEFAULT_TRANSPORT.tonicity);
  const [atp, setAtp] = useState(DEFAULT_TRANSPORT.atp);

  const type = CELL_TYPES.find((c) => c.id === cellType) ?? CELL_TYPES[0]!;
  const present = useMemo(() => ORGANELLES.filter((o) => o.presentIn[cellType]), [cellType]);
  const selected =
    ORGANELLES.find((o) => o.id === selectedId && o.presentIn[cellType]) ?? present[0]!;
  const hasWall = cellType === 'plant' || cellType === 'bacteria';
  const inputs: TransportInputs = {
    mode,
    outside,
    inside,
    tonicity,
    atp,
    hasCellWall: hasWall,
  };
  const result = simulateTransport(inputs);
  const myth = MISCONCEPTIONS.find((m) => m.organelleId === selected.id);

  const choose = (id: string) => {
    setSelectedId(id);
    setZoomed(true);
  };

  const resetTransport = () => {
    setOutside(DEFAULT_TRANSPORT.outside);
    setInside(DEFAULT_TRANSPORT.inside);
    setTonicity(DEFAULT_TRANSPORT.tonicity);
    setAtp(DEFAULT_TRANSPORT.atp);
  };

  return (
    <section className="cell-explorer" data-testid="cell-explorer">
      <div className="row" role="group" aria-label={t('cell.typeLabel')}>
        {CELL_TYPES.map((ct) => (
          <Button
            key={ct.id}
            variant={cellType === ct.id ? 'primary' : 'default'}
            aria-pressed={cellType === ct.id}
            onClick={() => {
              setCellType(ct.id);
              setZoomed(false);
            }}
          >
            {ct.name[locale]}
          </Button>
        ))}
        <Button onClick={() => setCompare((v) => !v)} aria-expanded={compare}>
          {t('cell.compare')}
        </Button>
        <Button onClick={() => setCutaway((v) => !v)} aria-pressed={cutaway}>
          {t('cell.cutaway')}: {cutaway ? t('settings.on') : t('settings.off')}
        </Button>
      </div>
      <p style={{ marginBlock: '0.5rem' }}>{type.summary[locale]}</p>

      {compare && (
        <div style={{ overflow: 'auto' }}>
          <table className="compare-table" data-testid="cell-compare">
            <caption>{t('cell.compareCaption')}</caption>
            <thead>
              <tr>
                <th scope="col">{t('cell.organelle')}</th>
                {CELL_TYPES.map((ct) => (
                  <th key={ct.id} scope="col">
                    {ct.name[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ORGANELLES.map((o) => (
                <tr key={o.id}>
                  <th scope="row">{labelOf(o, locale)}</th>
                  {CELL_TYPES.map((ct) => (
                    <td key={ct.id}>
                      {o.presentIn[ct.id] ? '✓ ' + t('cell.present') : '— ' + t('cell.absent')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="row" style={{ alignItems: 'flex-start', marginBlockStart: '0.75rem' }}>
        <div className="cell-stage" style={{ flex: '1 1 22rem', position: 'relative' }}>
          <svg
            viewBox="0 0 420 300"
            role="img"
            aria-label={type.name[locale]}
            style={{
              inlineSize: '100%',
              maxBlockSize: '22rem',
              background: 'var(--color-surface-2)',
              borderRadius: '1rem',
            }}
          >
            <g
              data-testid="cell-shape"
              transform={zoomed ? 'translate(210 150) scale(1.45) translate(-210 -150)' : undefined}
            >
              {cellType === 'animal' && (
                <ellipse
                  cx="210"
                  cy="150"
                  rx="170"
                  ry="115"
                  fill="#fde7e9"
                  stroke="#60a5fa"
                  strokeWidth="6"
                  onClick={() => choose('membrane')}
                />
              )}
              {cellType === 'plant' && (
                <rect
                  x="35"
                  y="35"
                  width="350"
                  height="230"
                  rx="22"
                  fill="#eaf7e1"
                  stroke="#84cc16"
                  strokeWidth="12"
                  onClick={() => choose('cell-wall')}
                />
              )}
              {cellType === 'bacteria' && (
                <rect
                  x="70"
                  y="95"
                  width="270"
                  height="110"
                  rx="55"
                  fill="#fff1dc"
                  stroke="#84cc16"
                  strokeWidth="10"
                  onClick={() => choose('cell-wall')}
                />
              )}
              {cellType === 'neuron' && (
                <g
                  onClick={() => choose('membrane')}
                  role="button"
                  tabIndex={0}
                  aria-label={labelOf(
                    present.find((o) => o.id === 'membrane')!,
                    locale,
                  )}
                >
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const a = (i / 6) * Math.PI * 2;
                    return (
                      <line
                        key={i}
                        x1={140 + Math.cos(a) * 44}
                        y1={150 + Math.sin(a) * 44}
                        x2={140 + Math.cos(a) * 86}
                        y2={150 + Math.sin(a) * 86}
                        stroke="#a78bfa"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    );
                  })}
                  <line
                    x1="190"
                    y1="150"
                    x2="380"
                    y2="150"
                    stroke="#8b5cf6"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  {[0, 1, 2, 3].map((k) => (
                    <rect
                      key={k}
                      x={218 + k * 40}
                      y="140"
                      width="30"
                      height="20"
                      rx="9"
                      fill="#ddd6fe"
                      stroke="#7c3aed"
                      strokeWidth="1.5"
                    />
                  ))}
                  <circle
                    cx="140"
                    cy="150"
                    r="52"
                    fill="#f5f3ff"
                    stroke="#8b5cf6"
                    strokeWidth="7"
                  />
                </g>
              )}
              {cellType === 'muscle' && (
                <g
                  onClick={() => choose('membrane')}
                  role="button"
                  tabIndex={0}
                  aria-label={labelOf(
                    present.find((o) => o.id === 'membrane')!,
                    locale,
                  )}
                >
                  <rect
                    x="40"
                    y="96"
                    width="340"
                    height="108"
                    rx="52"
                    fill="#fecaca"
                    stroke="#f87171"
                    strokeWidth="9"
                  />
                  {Array.from({ length: 11 }, (_, k) => (
                    <line
                      key={k}
                      x1={70 + k * 28}
                      y1="104"
                      x2={70 + k * 28}
                      y2="196"
                      stroke="#fee2e2"
                      strokeWidth="3"
                    />
                  ))}
                </g>
              )}
              {cellType === 'red-blood' && (
                <g
                  onClick={() => choose('membrane')}
                  role="button"
                  tabIndex={0}
                  aria-label={labelOf(
                    present.find((o) => o.id === 'membrane')!,
                    locale,
                  )}
                >
                  <ellipse
                    cx="210"
                    cy="150"
                    rx="155"
                    ry="100"
                    fill="#fca5a5"
                    stroke="#ef4444"
                    strokeWidth="9"
                  />
                  <ellipse cx="210" cy="150" rx="92" ry="52" fill="#f87171" opacity="0.75" />
                  <ellipse cx="210" cy="150" rx="66" ry="36" fill="#fecaca" opacity="0.9" />
                </g>
              )}
              {/* Shimmering phospholipid membrane ring (tier-capped heads + tails). */}
              {(() => {
                const ring: Record<CellTypeId, [number, number]> = {
                  animal: [162, 108],
                  plant: [150, 95],
                  bacteria: [145, 62],
                  neuron: [52, 52],
                  muscle: [170, 55],
                  'red-blood': [155, 100],
                };
                const [rx, ry] = ring[cellType];
                return Array.from({ length: lipidCount }, (_, i) => {
                  const a = (i / lipidCount) * Math.PI * 2;
                  const x = 210 + Math.cos(a) * rx;
                  const y = 150 + Math.sin(a) * ry;
                  return (
                    <g
                      key={`lipid-${i}`}
                      className="cell-lipid"
                      style={{ animationDelay: `${(i % 8) * 0.3}s` }}
                    >
                      <line
                        x1={x}
                        y1={y}
                        x2={x - Math.cos(a) * 12}
                        y2={y - Math.sin(a) * 12}
                        stroke="#60a5fa"
                        strokeWidth="2"
                        opacity="0.75"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="4"
                        fill="#bfdbfe"
                        stroke="#2563eb"
                        strokeWidth="1.4"
                      />
                    </g>
                  );
                });
              })()}
              {/* Flowing cytoplasm motes. */}
              {Array.from({ length: cytoDots }, (_, i) => (
                <circle
                  key={`cyto-${i}`}
                  className="cell-cytoplasm"
                  style={{ animationDelay: `${(i % 6) * 0.7}s` }}
                  cx={80 + ((i * 67) % 260)}
                  cy={80 + ((i * 47) % 150)}
                  r={2 + (i % 3)}
                  fill="#38bdf8"
                  opacity="0.35"
                />
              ))}
              {(cellType === 'animal' || cellType === 'plant') && (
                <ellipse
                  cx="210"
                  cy="150"
                  rx={cellType === 'plant' ? 160 : 162}
                  ry={cellType === 'plant' ? 102 : 108}
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                />
              )}
              {cellType === 'bacteria' && (
                <rect
                  x="82"
                  y="107"
                  width="246"
                  height="86"
                  rx="43"
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth="3"
                  strokeDasharray="5 4"
                />
              )}

              {present
                .filter((o) => o.id === 'cytoskeleton')
                .map((o) => (
                  <g
                    key={o.id}
                    role="button"
                    tabIndex={0}
                    aria-label={labelOf(o, locale)}
                    onClick={() => choose(o.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') choose(o.id);
                    }}
                  >
                    {[0, 1, 2, 3, 4].map((i) => (
                      <line
                        key={i}
                        className="cell-cyto"
                        x1={80 + i * 55}
                        y1={60}
                        x2={120 + i * 55}
                        y2={240}
                        stroke={o.color}
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                    ))}
                  </g>
                ))}
              {present
                .filter((o) => o.id === 'vacuole')
                .map((o) => {
                  const [x, y] = SHAPE_POS.vacuole!;
                  const r = cellType === 'plant' ? 52 : 18;
                  return (
                    <ellipse
                      key={o.id}
                      cx={cellType === 'plant' ? 195 : x}
                      cy={cellType === 'plant' ? 160 : y}
                      rx={cellType === 'plant' ? 70 : r}
                      ry={cellType === 'plant' ? 62 : 12}
                      fill={o.color}
                      opacity="0.35"
                      stroke={o.color}
                      strokeWidth="2"
                      onClick={() => choose(o.id)}
                    />
                  );
                })}
              {present
                .filter((o) => o.id === 'er')
                .map((o) => (
                  <g
                    key={o.id}
                    onClick={() => choose(o.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={labelOf(o, locale)}
                  >
                    <path
                      d="M70 165 Q95 150 120 165 T170 165"
                      fill="none"
                      stroke={o.color}
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    <path
                      d="M72 182 Q97 167 122 182 T172 182"
                      fill="none"
                      stroke={o.color}
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                    {Array.from({ length: traffic }, (_, k) => (
                      <circle
                        key={`ev-${k}`}
                        className="vesicle-traffic"
                        style={{ animationDelay: `${k * 0.55}s` }}
                        cx={100 + k * 14}
                        cy={200 + (k % 2) * 8}
                        r="2.8"
                        fill={o.color}
                        opacity="0.75"
                      />
                    ))}
                  </g>
                ))}
              {present
                .filter((o) => o.id === 'nucleus')
                .map((o) => {
                  const [x, y] = SHAPE_POS.nucleus!;
                  return (
                    <g
                      key={o.id}
                      role="button"
                      tabIndex={0}
                      aria-label={labelOf(o, locale)}
                      onClick={() => choose(o.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') choose(o.id);
                      }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r="44"
                        fill={o.color}
                        opacity="0.85"
                        stroke="#4c1d95"
                        strokeWidth="3"
                      />
                      {cutaway && (
                        <>
                          <circle cx={x} cy={y} r="17" fill="#4c1d95" opacity="0.55" />
                          {[0, 1, 2, 3].map((k) => {
                            const a = (k / 4) * Math.PI * 2 + 0.4;
                            return (
                              <path
                                key={k}
                                className="nucleus-chromatin"
                                style={{ animationDelay: `${k * 0.4}s` }}
                                d={`M${x + Math.cos(a) * 20} ${y + Math.sin(a) * 20} q10 -12 20 0 t18 2`}
                                fill="none"
                                stroke="#ddd6fe"
                                strokeWidth="2"
                                opacity="0.8"
                              />
                            );
                          })}
                        </>
                      )}
                      {Array.from({ length: 8 }, (_, k) => {
                        const a = (k / 8) * Math.PI * 2;
                        return (
                          <circle
                            key={`pore-${k}`}
                            className="nucleus-pore"
                            style={{ animationDelay: `${k * 0.3}s` }}
                            cx={x + Math.cos(a) * 44}
                            cy={y + Math.sin(a) * 44}
                            r="3.2"
                            fill="#ede9fe"
                            stroke="#4c1d95"
                            strokeWidth="1"
                          />
                        );
                      })}
                      <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fill="#fff">
                        {labelOf(o, locale)}
                      </text>
                    </g>
                  );
                })}
              {present
                .filter((o) => o.id === 'mitochondria')
                .map((o) => {
                  const [x, y] = SHAPE_POS.mitochondria!;
                  return (
                    <g
                      key={o.id}
                      role="button"
                      tabIndex={0}
                      aria-label={labelOf(o, locale)}
                      onClick={() => choose(o.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') choose(o.id);
                      }}
                    >
                      <ellipse
                        cx={x}
                        cy={y}
                        rx="30"
                        ry="16"
                        fill={o.color}
                        opacity="0.85"
                        stroke="#991b1b"
                        strokeWidth="2"
                        className="organelle-glow"
                      />
                      {cutaway && (
                        <>
                          {[-10, -2, 6, 13].map((dy, k) => (
                            <path
                              key={k}
                              d={`M${x - 18} ${y + dy} q9 -9 18 0 t18 0`}
                              fill="none"
                              stroke="#fee2e2"
                              strokeWidth="2"
                              opacity="0.9"
                            />
                          ))}
                          <circle
                            cx={x}
                            cy={y}
                            r="24"
                            fill="#f97316"
                            opacity="0.18"
                            className="organelle-glow"
                          />
                        </>
                      )}
                    </g>
                  );
                })}
              {present
                .filter((o) => o.id === 'chloroplast')
                .map((o) => {
                  const [x, y] = SHAPE_POS.chloroplast!;
                  return (
                    <g
                      key={o.id}
                      role="button"
                      tabIndex={0}
                      aria-label={labelOf(o, locale)}
                      onClick={() => choose(o.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') choose(o.id);
                      }}
                    >
                      <ellipse
                        cx={x}
                        cy={y}
                        rx="30"
                        ry="17"
                        fill={o.color}
                        opacity="0.85"
                        stroke="#166534"
                        strokeWidth="2"
                      />
                      {cutaway &&
                        [0, 1, 2].map((i) => (
                          <line
                            key={i}
                            x1={x - 14 + i * 14}
                            y1={y - 8}
                            x2={x - 14 + i * 14}
                            y2={y + 8}
                            stroke="#dcfce7"
                            strokeWidth="3"
                          />
                        ))}
                    </g>
                  );
                })}
              {present
                .filter((o) => o.id === 'golgi')
                .map((o) => {
                  const [x, y] = SHAPE_POS.golgi!;
                  return (
                    <g
                      key={o.id}
                      role="button"
                      tabIndex={0}
                      aria-label={labelOf(o, locale)}
                      onClick={() => choose(o.id)}
                    >
                      <path
                        d={`M${x - 22} ${y - 10} q22 -8 44 0`}
                        stroke={o.color}
                        strokeWidth="5"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M${x - 18} ${y} q18 -6 36 0`}
                        stroke={o.color}
                        strokeWidth="5"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M${x - 14} ${y + 10} q14 -5 28 0`}
                        stroke={o.color}
                        strokeWidth="5"
                        fill="none"
                        strokeLinecap="round"
                      />
                      {Array.from({ length: traffic }, (_, k) => (
                        <circle
                          key={`gv-${k}`}
                          className="vesicle-traffic"
                          style={{
                            animationDelay: `${k * 0.45}s`,
                            animationDuration: `${2.8 + (k % 3) * 0.5}s`,
                          }}
                          cx={x - 18 + k * 8}
                          cy={y - 22}
                          r="3"
                          fill={o.color}
                          opacity="0.8"
                        />
                      ))}
                    </g>
                  );
                })}
              {present
                .filter((o) => o.id === 'lysosome')
                .map((o) => {
                  const [x, y] = SHAPE_POS.lysosome!;
                  return (
                    <g
                      key={o.id}
                      onClick={() => choose(o.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={labelOf(o, locale)}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r="13"
                        fill={o.color}
                        stroke="#3f6212"
                        strokeWidth="2"
                      />
                      {Array.from({ length: Math.min(4, traffic) }, (_, k) => (
                        <circle
                          key={k}
                          className="lysosome-digest"
                          style={{ animationDelay: `${k * 0.35}s` }}
                          cx={x - 5 + (k % 2) * 9}
                          cy={y - 4 + Math.floor(k / 2) * 8}
                          r="2.2"
                          fill="#3f6212"
                        />
                      ))}
                    </g>
                  );
                })}
              {present
                .filter((o) => o.id === 'ribosome')
                .map((o) => (
                  <g
                    key={o.id}
                    onClick={() => choose(o.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={labelOf(o, locale)}
                  >
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <circle
                        key={i}
                        cx={195 + (i % 3) * 14}
                        cy={180 + Math.floor(i / 3) * 14}
                        r="3.5"
                        fill={o.color}
                      />
                    ))}
                    {Array.from({ length: Math.min(5, traffic) }, (_, k) => (
                      <circle
                        key={`chain-${k}`}
                        className="ribosome-build"
                        style={{ animationDelay: `${k * 0.4}s` }}
                        cx={222 + k * 6}
                        cy={196 - k * 3}
                        r="2.5"
                        fill="#f59e0b"
                      />
                    ))}
                  </g>
                ))}
              {present
                .filter((o) => o.id === 'flagellum')
                .map((o) => (
                  <path
                    key={o.id}
                    d="M340 150 q25 -25 45 0 t35 0"
                    fill="none"
                    stroke={o.color}
                    strokeWidth="5"
                    strokeLinecap="round"
                    onClick={() => choose(o.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={labelOf(o, locale)}
                  >
                    <animate
                      attributeName="d"
                      dur="1.4s"
                      repeatCount="indefinite"
                      values="M340 150 q25 -25 45 0 t35 0;M340 150 q25 25 45 0 t35 0;M340 150 q25 -25 45 0 t35 0"
                    />
                  </path>
                ))}
            </g>
          </svg>
          <div
            className="row"
            style={{ justifyContent: 'space-between', marginBlockStart: '0.25rem' }}
          >
            <span className="badge" data-testid="scale-bar">
              {t('cell.scaleBar')}: {type.sizeRange.min}–{type.sizeRange.max} {type.sizeRange.unit}{' '}
              <span>
                {t(`honesty.${honestyKey(type.sizeRange.label)}` as Parameters<typeof t>[0])}
              </span>
            </span>
            <span className="badge">
              {t('cell.illustrative')}: {t('honesty.illustrative')}
            </span>
          </div>
          <div
            className="row"
            style={{ marginBlockStart: '0.4rem' }}
            role="group"
            aria-label={t('cell.organelleList')}
          >
            {present.map((o) => (
              <Tooltip key={o.id} label={labelOf(o, locale)}>
                <Button
                  variant={selected.id === o.id ? 'primary' : 'default'}
                  aria-pressed={selected.id === o.id}
                  onClick={() => {
                    choose(o.id);
                    setZoomed(true);
                  }}
                >
                  <span aria-hidden="true">{ZOOM_ICON[o.id] ?? '•'}</span> {labelOf(o, locale)}
                </Button>
              </Tooltip>
            ))}
          </div>
        </div>

        <aside
          className="stack"
          style={{ flex: '1 1 18rem', minInlineSize: '16rem' }}
          data-testid="organelle-detail"
        >
          <Panel
            title={zoomed ? `${t('cell.zoom')}: ${labelOf(selected, locale)}` : t('cell.organelle')}
            onClose={zoomed ? () => setZoomed(false) : undefined}
            closeLabel={t('cell.zoomOut')}
          >
            <div className="row" style={{ alignItems: 'center' }}>
              <span style={{ fontSize: zoomed ? '3.5rem' : '2rem' }} aria-hidden="true">
                {ZOOM_ICON[selected.id] ?? '•'}
              </span>
              <div>
                <strong>{labelOf(selected, locale)}</strong>
                <div style={{ fontStyle: 'italic', fontSize: 'var(--text-small)' }}>
                  {selected.scientificName}
                </div>
              </div>
            </div>
            <p>{selected.function[locale]}</p>
            <p className="badge">
              {t(`honesty.${honestyKey(selected.function.label)}` as Parameters<typeof t>[0])}
            </p>
            <p style={{ fontSize: 'var(--text-small)' }}>{selected.funFact[locale]}</p>
            {selected.note && (
              <p className="banner" style={{ fontSize: 'var(--text-small)' }}>
                {selected.note[locale]}
              </p>
            )}
            {myth && (
              <div className="state-card" data-testid="misconception-callout">
                <strong>{t('cell.misconception')}</strong>
                <p style={{ marginBlock: '0.25rem' }}>
                  <s>{myth.myth[locale]}</s>
                </p>
                <p style={{ marginBlock: 0 }}>{myth.fact[locale]}</p>
                <span className="badge">
                  {t(`honesty.${honestyKey(myth.label)}` as Parameters<typeof t>[0])}
                </span>
              </div>
            )}
            {selected.expert && (
              <details
                style={{ marginBlock: '0.5rem', fontSize: 'var(--text-small)' }}
                data-testid="organelle-expert"
              >
                <summary>{t('part.tellMore')}</summary>
                <p>{selected.expert[locale]}</p>
                <span className="badge">
                  {t(`honesty.${honestyKey(selected.expert.label)}` as Parameters<typeof t>[0])}
                </span>
              </details>
            )}
            <details
              style={{ marginBlock: '0.5rem', fontSize: 'var(--text-small)' }}
              data-testid="molecular-facts"
            >
              <summary>{t('molecular.title')}</summary>
              <ul>
                {MOLECULAR_FACTS.filter((f) => f.scale === 'organelle' || f.scale === 'cell').map(
                  (f) => (
                    <li key={f.id}>
                      {f.statement[locale]}{' '}
                      <span className="badge">
                        {t(`honesty.${honestyKey(f.label)}` as Parameters<typeof t>[0])}
                      </span>
                    </li>
                  ),
                )}
              </ul>
            </details>
            <details style={{ marginBlockStart: '0.5rem', fontSize: 'var(--text-small)' }}>
              <summary>{t('part.source')}</summary>
              <p>{selected.function.source}</p>
              {selected.note && <p>{type.sizeRange.source}</p>}
            </details>
          </Panel>
        </aside>
      </div>

      <Panel title={t('transport.title')}>
        <Tabs
          label={t('transport.modes')}
          value={mode}
          onChange={(m) => setMode(m)}
          tabs={[
            { id: 'diffusion', label: t('transport.mode.diffusion') },
            { id: 'osmosis', label: t('transport.mode.osmosis') },
            { id: 'facilitated', label: t('transport.mode.facilitated') },
            { id: 'active', label: t('transport.mode.active') },
          ]}
        />
        <div style={{ marginBlockStart: '0.5rem' }}>
          {mode !== 'osmosis' && (
            <>
              <Slider
                label={t('transport.outside')}
                value={outside}
                min={0}
                max={10}
                step={0.5}
                onChange={setOutside}
                valueText={outside.toFixed(1)}
              />
              <Slider
                label={t('transport.inside')}
                value={inside}
                min={0}
                max={10}
                step={0.5}
                onChange={setInside}
                valueText={inside.toFixed(1)}
              />
            </>
          )}
          {mode === 'osmosis' && (
            <Slider
              label={t('transport.tonicity')}
              value={tonicity}
              min={-1}
              max={1}
              step={0.1}
              onChange={setTonicity}
              valueText={
                tonicity < -0.05
                  ? t('transport.hypotonic')
                  : tonicity > 0.05
                    ? t('transport.hypertonic')
                    : t('transport.isotonic')
              }
            />
          )}
          {(mode === 'active' || mode === 'facilitated') && (
            <Slider
              label={t('transport.atp')}
              value={atp}
              min={0}
              max={100}
              onChange={setAtp}
              valueText={`${atp}%`}
            />
          )}
        </div>
        <div className="stack" data-testid="transport-result" aria-live="polite">
          <div className="row">
            <span className="badge">
              {t('transport.rate')}: {result.rate}
            </span>
            <span className="badge">
              {t('transport.direction')}:{' '}
              {result.direction > 0
                ? t('transport.in')
                : result.direction < 0
                  ? t('transport.out')
                  : t('transport.none')}
            </span>
            <span className="badge">
              {t('transport.atpUsed')}: {result.atpUsed}%
            </span>
            <span className="badge">
              {t('transport.volume')}: {result.cellVolume}×
            </span>
          </div>
          <svg
            viewBox="0 0 220 90"
            role="img"
            aria-label={t('transport.visual')}
            style={{ inlineSize: 'min(220px, 100%)' }}
          >
            <rect
              x="55"
              y={45 - 28 * Math.min(1.2, result.cellVolume)}
              width="110"
              height={56 * Math.min(1.2, result.cellVolume)}
              rx={cellType === 'bacteria' ? 28 : 20}
              fill={cellType === 'plant' ? '#c6f6d5' : '#fde7e9'}
              stroke={cellType === 'plant' ? '#84cc16' : '#60a5fa'}
              strokeWidth="4"
            />
            <g className="transport-gate" style={{ transformOrigin: '55px 45px' }}>
              <rect x="49" y="30" width="12" height="12" rx="4" fill="#6366f1" />
              <rect x="49" y="48" width="12" height="12" rx="4" fill="#6366f1" />
            </g>
            <g
              className="transport-gate"
              style={{ transformOrigin: '165px 45px', animationDelay: '0.6s' }}
            >
              <rect x="159" y="30" width="12" height="12" rx="4" fill="#6366f1" />
              <rect x="159" y="48" width="12" height="12" rx="4" fill="#6366f1" />
            </g>
            {Array.from({ length: 5 }, (_, i) => (
              <circle
                key={i}
                cx={result.direction >= 0 ? 20 + ((i * 19) % 40) : 200 - ((i * 19) % 40)}
                cy={20 + i * 13}
                r="4"
                fill={mode === 'osmosis' ? '#0ea5e9' : '#f59e0b'}
              >
                <animate
                  attributeName="cx"
                  dur="1.2s"
                  repeatCount="indefinite"
                  values={result.direction >= 0 ? '15;55' : '205;165'}
                />
              </circle>
            ))}
          </svg>
          <p>{result.explanation[locale]}</p>
          <div className="row">
            <Button onClick={resetTransport}>{t('transport.reset')}</Button>
          </div>
        </div>
      </Panel>

      <div style={{ marginBlockStart: '0.75rem' }} data-testid="misconception-cards">
        <details>
          <summary>
            <strong>{t('cell.misconceptions')}</strong>
          </summary>
          <div className="kit-grid">
            {MISCONCEPTIONS.map((m) => (
              <article key={m.id} className="panel">
                <p style={{ marginBlockEnd: '0.25rem' }}>
                  <s>{m.myth[locale]}</s>
                </p>
                <p>{m.fact[locale]}</p>
                <span className="badge">
                  {t(`honesty.${honestyKey(m.label)}` as Parameters<typeof t>[0])}
                </span>
              </article>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
