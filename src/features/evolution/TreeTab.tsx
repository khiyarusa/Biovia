import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { evolutionLod } from './lod';
import { Button, Panel, Slider } from '@/design/components';
import { TREE_NODES, type TreeNode } from '@/content/evolution';
import { commonAncestors } from '@/sim/evolution';

interface Positioned extends TreeNode {
  depth: number;
  x: number;
  y: number;
}

function layout(nodes: TreeNode[]): Positioned[] {
  const byParent = new Map<string | null, TreeNode[]>();
  for (const n of nodes) {
    const list = byParent.get(n.parent) ?? [];
    list.push(n);
    byParent.set(n.parent, list);
  }
  const depthOf = new Map<string, number>();
  const setDepth = (id: string, d: number) => {
    depthOf.set(id, d);
    for (const child of byParent.get(id) ?? []) setDepth(child.id, d + 1);
  };
  for (const root of byParent.get(null) ?? []) setDepth(root.id, 0);
  let leafRow = 0;
  const rowOf = new Map<string, number>();
  const assignRows = (id: string): number => {
    const children = byParent.get(id) ?? [];
    if (children.length === 0) {
      const row = leafRow++;
      rowOf.set(id, row);
      return row;
    }
    const rows = children.map((c) => assignRows(c.id));
    const row = (Math.min(...rows) + Math.max(...rows)) / 2;
    rowOf.set(id, row);
    return row;
  };
  for (const root of byParent.get(null) ?? []) assignRows(root.id);
  const maxDepth = Math.max(1, ...nodes.map((n) => depthOf.get(n.id) ?? 0));
  const rows = Math.max(1, leafRow);
  const boxHeight = 480;
  return nodes.map((n) => {
    const depth = depthOf.get(n.id) ?? 0;
    const row = rowOf.get(n.id) ?? 0;
    return {
      ...n,
      depth,
      x: 40 + (depth / maxDepth) * 660,
      y: 24 + (row / Math.max(1, rows - 1)) * (boxHeight - 48),
    };
  });
}

export function TreeTab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const tier: QualityTier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const lod = evolutionLod(tier);
  const [groupA, setGroupA] = useState('animals');
  const [groupB, setGroupB] = useState('plants');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const positioned = useMemo(() => layout(TREE_NODES), []);
  const byId = useMemo(() => new Map(positioned.map((n) => [n.id, n])), [positioned]);
  const common = commonAncestors(groupA, groupB);
  const chainA = useMemo(() => new Set(commonAncestors(groupA, groupA)), [groupA]);
  const chainB = useMemo(() => new Set(commonAncestors(groupB, groupB)), [groupB]);
  const mrc = common.at(-1) ?? null;
  const highlight = useMemo(() => {
    const ids = new Set<string>(common);
    for (const id of chainA) if (mrc && chainA.has(id)) ids.add(id);
    for (const id of chainB) if (mrc && chainB.has(id)) ids.add(id);
    return ids;
  }, [common, chainA, chainB, mrc]);

  const width = 740;
  const height = 480;
  const vbW = width / zoom;
  const vbH = height / zoom;
  const vbX = (width - vbW) / 2 + pan.x;
  const vbY = (height - vbH) / 2 + pan.y;
  const showAllLabels =
    lod.treeLabelMode === 'full'
      ? zoom >= 1.25
      : lod.treeLabelMode === 'medium'
        ? zoom >= 1.6
        : false;
  const showDepth = lod.treeLabelMode === 'minimal' ? 0 : 1;
  const nameOf = (n: TreeNode) => (locale === 'fa' ? n.name.fa : n.name.en);

  return (
    <Panel title={t('evo.tree.title')}>
      <p>{t('evo.tree.hint')}</p>
      <div className="row">
        <label className="field" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          {t('evo.groupA')}
          <select value={groupA} onChange={(e) => setGroupA(e.target.value)}>
            {TREE_NODES.map((n) => (
              <option key={n.id} value={n.id}>
                {nameOf(n)}
              </option>
            ))}
          </select>
        </label>
        <label className="field" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          {t('evo.groupB')}
          <select value={groupB} onChange={(e) => setGroupB(e.target.value)}>
            {TREE_NODES.map((n) => (
              <option key={n.id} value={n.id}>
                {nameOf(n)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="row">
        <Slider
          label={t('evo.tree.zoom')}
          value={Math.round(zoom * 100)}
          min={100}
          max={240}
          step={10}
          onChange={(v) => setZoom(v / 100)}
          valueText={`${Math.round(zoom * 100)}%`}
        />
        <Button
          variant="ghost"
          onClick={() => {
            setZoom(1);
            setPan({ x: 0, y: 0 });
          }}
        >
          {t('evo.reset')}
        </Button>
      </div>
      <div className="row" role="group" aria-label={t('evo.tree.pan')}>
        <Button
          aria-label={t('evo.tree.panLeft')}
          onClick={() => setPan((p) => ({ ...p, x: p.x - 30 }))}
        >
          ←
        </Button>
        <Button
          aria-label={t('evo.tree.panRight')}
          onClick={() => setPan((p) => ({ ...p, x: p.x + 30 }))}
        >
          →
        </Button>
        <Button
          aria-label={t('evo.tree.panUp')}
          onClick={() => setPan((p) => ({ ...p, y: p.y - 30 }))}
        >
          ↑
        </Button>
        <Button
          aria-label={t('evo.tree.panDown')}
          onClick={() => setPan((p) => ({ ...p, y: p.y + 30 }))}
        >
          ↓
        </Button>
      </div>
      <div style={{ overflow: 'auto', maxInlineSize: '100%' }}>
        <svg
          viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
          role="img"
          aria-label={t('evo.tree.diagram')}
          data-testid="tree-svg"
          style={{
            inlineSize: 'min(100%, 760px)',
            minBlockSize: 260,
            background: 'var(--color-surface-2)',
            borderRadius: '1rem',
          }}
        >
          {positioned.map((n) => {
            if (!n.parent) return null;
            const parent = byId.get(n.parent);
            if (!parent) return null;
            const active = highlight.has(n.id) && highlight.has(parent.id);
            return (
              <line
                key={`${n.parent}-${n.id}`}
                x1={parent.x}
                y1={parent.y}
                x2={n.x}
                y2={n.y}
                stroke={active ? '#7c3aed' : '#94a3b8'}
                strokeWidth={active ? 4 : 1.5}
                strokeDasharray={active ? undefined : '4 3'}
              />
            );
          })}
          {positioned.map((n, i) => {
            const isCommon = common.includes(n.id);
            const isA = n.id === groupA;
            const isB = n.id === groupB;
            const fill = isA ? '#2563eb' : isB ? '#0d9488' : isCommon ? '#7c3aed' : '#64748b';
            const showLabel = showAllLabels || n.depth <= showDepth || isA || isB || isCommon;
            return (
              <g key={n.id} data-testid={`tree-node-${n.id}`}>
                <circle
                  className="tree-node"
                  style={{ animationDelay: `${(i % 8) * 0.35}s` }}
                  cx={n.x}
                  cy={n.y}
                  r={isA || isB ? 9 : 6}
                  fill={fill}
                />
                {isA && <circle cx={n.x} cy={n.y} r={13} fill="none" stroke="#2563eb" />}
                {isB && <rect x={n.x + 12} y={n.y - 4} width={8} height={8} fill="#0d9488" />}
                {showLabel && (
                  <text
                    x={n.x + 12}
                    y={n.y + 4}
                    fontSize={11}
                    fill="currentColor"
                    textAnchor={n.x > 560 ? 'end' : 'start'}
                    dx={n.x > 560 ? -26 : 0}
                  >
                    {nameOf(n)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="state-card" data-testid="ancestor-result" aria-live="polite">
        <strong>{t('evo.commonAncestor')}</strong>
        <p>
          {common
            .map((id) => {
              const g = byId.get(id);
              return g ? nameOf(g) : id;
            })
            .join(' → ')}
        </p>
      </div>
      <div className="kit-grid">
        {positioned.map((n) => (
          <article key={n.id} className="panel" data-testid={`tree-card-${n.id}`}>
            <strong>{nameOf(n)}</strong>
            <p className="badge">
              {t('evo.parent')}:{' '}
              {n.parent ? (byId.get(n.parent) ? nameOf(byId.get(n.parent)!) : n.parent) : '—'}
            </p>
            <p className="badge">
              {t('evo.tree.age')}: {n.ageRange.min}–{n.ageRange.max} Ma
            </p>
            <p style={{ fontSize: 'var(--text-small)' }}>
              {locale === 'fa' ? n.traits.fa : n.traits.en}
            </p>
            <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
              {n.label} · {n.source}
            </p>
          </article>
        ))}
      </div>
    </Panel>
  );
}
