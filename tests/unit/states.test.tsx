import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EmptyState, ErrorState, LoadingSkeleton, OfflineBanner } from '@/design/states/States';

describe('UI states', () => {
  it('loading skeleton announces its label', () => {
    render(<LoadingSkeleton label="Loading scene" />);
    expect(screen.getByRole('status')).toHaveAccessibleName('Loading scene');
  });
  it('empty state explains the next step', () => {
    render(<EmptyState title="Nothing yet" body="Explore the body." />);
    expect(screen.getByText('Nothing yet')).toBeInTheDocument();
  });
  it('error state retries', () => {
    const retry = vi.fn();
    render(<ErrorState title="Oops" body="Try again." retryLabel="Retry" onRetry={retry} />);
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(retry).toHaveBeenCalled();
  });
  it('offline banner is an ARIA status', () => {
    render(<OfflineBanner message="Offline" />);
    expect(screen.getByRole('status')).toHaveTextContent('Offline');
  });
});
