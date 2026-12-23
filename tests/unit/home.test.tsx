import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { App } from '@/app/App';
import { I18nProvider } from '@/lib/i18n';

describe('home shell behavior', () => {
  it('shows exactly three primary choices', () => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    render(
      <I18nProvider initial="en">
        <App />
      </I18nProvider>,
    );
    expect(screen.getByTestId('home-choices').querySelectorAll('button')).toHaveLength(3);
    expect(screen.getByTestId('home-explore')).toBeInTheDocument();
    expect(screen.getByTestId('home-missions')).toBeInTheDocument();
    expect(screen.getByTestId('home-library')).toBeInTheDocument();
  });
  it('switches language instantly from the top bar', () => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    render(
      <I18nProvider initial="en">
        <App />
      </I18nProvider>,
    );
    fireEvent.click(screen.getByTestId('lang-switch'));
    expect(screen.getByRole('heading', { name: 'بیوویا' })).toBeInTheDocument();
    expect(document.documentElement.dir).toBe('rtl');
  });
});
