import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('home and settings have zero critical axe violations', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
  });
  await page.goto('/');
  const home = await new AxeBuilder({ page }).analyze();
  const criticalHome = home.violations.filter((v) => v.impact === 'critical');
  expect(criticalHome).toEqual([]);
  await page.getByTestId('home-library').click();
  await page.getByRole('button', { name: 'Settings' }).click();
  const settings = await new AxeBuilder({ page }).analyze();
  const criticalSettings = settings.violations.filter((v) => v.impact === 'critical');
  expect(criticalSettings).toEqual([]);
});
