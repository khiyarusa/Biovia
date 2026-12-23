import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROUTES = [
  '/#/',
  '/#/missions',
  '/#/library',
  '/#/explore/cell',
  '/#/explore/dna',
  '/#/explore/genetics',
  '/#/explore/ecology',
  '/#/explore/evolution',
  '/#/explore/micro',
  '/#/explore/plants',
];

test('zero critical axe violations across main routes', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    localStorage.setItem(
      'biovia:settings',
      JSON.stringify({ version: 1, data: { language: 'en', theme: 'light' } }),
    );
  });
  for (const route of ROUTES) {
    await page.goto(route);
    await page.waitForTimeout(250);
    const result = await new AxeBuilder({ page }).analyze();
    const critical = result.violations.filter((v) => v.impact === 'critical');
    expect(critical, `critical a11y violations on ${route}`).toEqual([]);
  }
});

test('keyboard-only path reaches home choices and library settings', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
  });
  await page.goto('/#/');
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab');
    const testId = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
    if (testId === 'home-library') break;
  }
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('library')).toBeVisible();
  const settings = page.getByRole('button', { name: 'Settings', exact: true });
  await settings.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('region', { name: 'Settings' })).toBeVisible();
});
