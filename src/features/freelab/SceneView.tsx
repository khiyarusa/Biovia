import type { Ref } from 'react';
import { spawnById, type SceneDoc } from '@/content/freeLab';

export function SceneView({
  scene,
  selectedId,
  onSelect,
  svgRef,
  compact = false,
}: {
  scene: SceneDoc;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  svgRef?: Ref<SVGSVGElement>;
  compact?: boolean;
}) {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 100"
      role="img"
      aria-label={scene.name}
      style={{
        inlineSize: compact ? '100%' : 'min(560px, 100%)',
        aspectRatio: '5 / 4',
        background: 'var(--color-surface-2)',
        borderRadius: '1rem',
        border: '1px solid var(--color-border)',
      }}
    >
      <rect x={0} y={0} width={100} height={100} fill="#f0fdf4" />
      {scene.items.map((item) => {
        const spawn = spawnById(item.type);
        const r = 6 * item.scale;
        return (
          <g
            key={item.id}
            onClick={() => onSelect?.(item.id)}
            style={{ cursor: onSelect ? 'pointer' : 'default' }}
            data-testid={`scene-item-${item.id}`}
          >
            {selectedId === item.id && (
              <circle
                cx={item.x}
                cy={item.y}
                r={r + 2.5}
                fill="none"
                stroke="#7c3aed"
                strokeWidth={1.5}
              />
            )}
            <circle cx={item.x} cy={item.y} r={r} fill={item.color} opacity={0.85} />
            <text
              x={item.x}
              y={item.y + 2.5}
              fontSize={Math.max(4, 7 * item.scale)}
              textAnchor="middle"
            >
              {spawn?.glyph ?? '•'}
            </text>
          </g>
        );
      })}
      <text x={2} y={98} fontSize={2.8} fill="#475569">
        Biovia Free Lab — illustrative toy scene
      </text>
    </svg>
  );
}
