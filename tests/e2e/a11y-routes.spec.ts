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
  '/#/explore/tissue',
  '/#/explore/physiology',
  '/#/explore',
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

test('display options apply high contrast, large text and colorblind palette and persist', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
  });
  await page.goto('/#/library');
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  const panel = page.getByRole('region', { name: 'Settings' });
  await panel.getByRole('switch', { name: 'High contrast' }).click();
  await panel.getByRole('switch', { name: 'Larger text' }).click();
  await panel.getByRole('switch', { name: 'Colorblind-safe palette' }).click();
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-high-contrast', 'true');
  await expect(root).toHaveAttribute('data-large-text', 'true');
  await expect(root).toHaveAttribute('data-colorblind-safe', 'true');
  await page.reload();
  await expect(root).toHaveAttribute('data-high-contrast', 'true');
  await expect(root).toHaveAttribute('data-large-text', 'true');
  await expect(root).toHaveAttribute('data-colorblind-safe', 'true');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(255, 255, 255)');
  const axe = await new AxeBuilder({ page }).analyze();
  expect(axe.violations.filter((v) => v.impact === 'critical')).toEqual([]);
});
