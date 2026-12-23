import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from '@/app/App';
import { I18nProvider } from '@/lib/i18n';

describe('app shell', () => {
  it('shows the app title and version in English', () => {
    render(
      <I18nProvider initial="en">
        <App />
      </I18nProvider>,
    );
    expect(screen.getByRole('heading', { name: 'Biovia' })).toBeInTheDocument();
    expect(screen.getByText(/Version/)).toBeInTheDocument();
  });
  it('renders Persian copy in RTL when locale is fa', () => {
    render(
      <I18nProvider initial="fa">
        <App />
      </I18nProvider>,
    );
    expect(screen.getByRole('heading', { name: 'بیوویا' })).toBeInTheDocument();
    expect(screen.getByText(/نسخهٔ/)).toBeInTheDocument();
  });
});
