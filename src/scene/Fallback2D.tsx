import { useI18n } from '@/lib/i18n';

export function Fallback2D({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  const { t } = useI18n();
  const parts = [
    { id: 'brain', label: t('organ.brain'), x: 150, y: 62, r: 30, color: '#c9a7e8' },
    { id: 'heart', label: t('organ.heart'), x: 166, y: 140, r: 22, color: '#d94b5b' },
    { id: 'lungs', label: t('organ.lungs'), x: 132, y: 130, r: 28, color: '#f2a6b8' },
    { id: 'liver', label: t('organ.liver'), x: 130, y: 190, r: 24, color: '#9a5b3b' },
    { id: 'kidneys', label: t('organ.kidneys'), x: 172, y: 218, r: 20, color: '#8f4d7a' },
    { id: 'stomach', label: t('organ.stomach'), x: 172, y: 172, r: 18, color: '#e0a55a' },
  ];
  return (
    <div className="stack" style={{ alignItems: 'center' }}>
      <p className="banner" role="status">
        {t('webgl.unavailable')}
      </p>
      <svg
        viewBox="0 0 300 380"
        role="img"
        aria-label={t('home.explore')}
        style={{ inlineSize: 'min(300px, 100%)' }}
      >
        <ellipse cx="150" cy="120" rx="62" ry="88" fill="#8fd3c1" opacity="0.35" />
        <circle cx="150" cy="50" r="32" fill="#8fd3c1" opacity="0.5" />
        {parts.map((p) => (
          <g
            key={p.id}
            role="button"
            tabIndex={0}
            aria-label={p.label}
            onClick={() => onSelect(p.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelect(p.id);
            }}
          >
            <circle
              cx={p.x}
              cy={p.y + 45}
              r={p.r}
              fill={p.color}
              stroke={selected === p.id ? '#111' : 'transparent'}
              strokeWidth="3"
            />
            <text x={p.x} y={p.y + 50} textAnchor="middle" fontSize="10" fill="#0b1714">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
