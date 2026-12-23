import { Component, type ErrorInfo, type ReactNode } from 'react';
import { logger } from '@/lib/logger';

interface Props {
  children: ReactNode;
  fallbackTitle: string;
  fallbackBody: string;
  retryLabel: string;
}
interface State {
  failed: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('render-boundary', { message: error.message, stack: info.componentStack ?? '' });
  }

  render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="error-screen" role="alert">
        <h1>{this.props.fallbackTitle}</h1>
        <p>{this.props.fallbackBody}</p>
        <button type="button" onClick={() => window.location.reload()}>
          {this.props.retryLabel}
        </button>
      </main>
    );
  }
}
