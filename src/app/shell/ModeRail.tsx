export interface ModeItem {
  id: string;
  label: string;
  icon: string;
}
export function ModeRail({
  items,
  active,
  onSelect,
  label,
}: {
  items: ModeItem[];
  active: string;
  onSelect: (id: string) => void;
  label: string;
}) {
  return (
    <nav className="mode-rail" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={active === item.id}
          onClick={() => onSelect(item.id)}
        >
          <span aria-hidden="true">{item.icon}</span> {item.label}
        </button>
      ))}
    </nav>
  );
}
