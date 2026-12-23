import type { ReactNode } from 'react';
import { Panel } from '@/design/components';

export function Inspector({
  title,
  onClose,
  closeLabel,
  children,
}: {
  title: string;
  onClose?: () => void;
  closeLabel?: string;
  children: ReactNode;
}) {
  return (
    <aside className="floating-inspector">
      <Panel title={title} onClose={onClose} closeLabel={closeLabel}>
        {children}
      </Panel>
    </aside>
  );
}
