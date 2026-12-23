import type { ReactNode } from 'react';
import { TopBar } from '@/app/shell/TopBar';
import { StatusBar } from '@/app/shell/StatusBar';

export function AppShell({
  children,
  onHome,
  status,
}: {
  children: ReactNode;
  onHome: () => void;
  status: ReactNode;
}) {
  return (
    <div className="shell">
      <TopBar onHome={onHome} />
      {children}
      <StatusBar>{status}</StatusBar>
    </div>
  );
}
