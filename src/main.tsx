import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import { ErrorBoundary } from '@/app/ErrorBoundary';
import { I18nProvider, translate } from '@/lib/i18n';
import { env } from '@/lib/env';
import './styles.css';

const root = document.getElementById('root');
if (!root) throw new Error('Root element #root not found');

const initialLocale =
  typeof window !== 'undefined' && window.location.search.includes('lang=fa') ? 'fa' : 'en';

createRoot(root).render(
  <StrictMode>
    <I18nProvider initial={initialLocale}>
      <ErrorBoundary
        fallbackTitle={translate(initialLocale, 'error.title')}
        fallbackBody={translate(initialLocale, 'error.body')}
        retryLabel={translate(initialLocale, 'error.retry')}
      >
        <App />
      </ErrorBoundary>
    </I18nProvider>
  </StrictMode>,
);

if (env.VITE_APP_ENV === 'development') {
  document.documentElement.dataset.env = env.VITE_APP_ENV;
}
