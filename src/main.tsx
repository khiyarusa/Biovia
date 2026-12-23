import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import { ErrorBoundary } from '@/app/ErrorBoundary';
import { I18nProvider, translate, type Locale } from '@/lib/i18n';
import { env } from '@/lib/env';
import { loadSettings } from '@/features/settings/settings';
import { updateSettings } from '@/features/settings/useSettings';
import './design/fonts.css';
import './styles.css';

const root = document.getElementById('root');
if (!root) throw new Error('Root element #root not found');

const storedSettings = loadSettings();
const queryLocale =
  typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('lang') : null;
if (queryLocale === 'fa' || queryLocale === 'en') updateSettings({ language: queryLocale });
const initialLocale: Locale =
  queryLocale === 'fa' ? 'fa' : queryLocale === 'en' ? 'en' : storedSettings.settings.language;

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
