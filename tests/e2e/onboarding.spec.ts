import { expect, test, type Page } from '@playwright/test';

async function fresh(page: Page, locale: 'fa' | 'en' = 'en') {
  await page.addInitScript(() => localStorage.clear());
  await page.goto(locale === 'fa' ? '/?lang=fa' : '/');
}

test('home shows exactly three primary choices', async ({ page }) => {
  await fresh(page);
  await page.getByRole('button', { name: /skip|رد کردن/i }).click();
  await expect(page.getByTestId('home-choices').locator('> button')).toHaveCount(3);
  await expect(page.getByTestId('home-explore')).toBeVisible();
  await expect(page.getByTestId('home-missions')).toBeVisible();
  await expect(page.getByTestId('home-library')).toBeVisible();
});

test('completes onboarding in English with keyboard', async ({ page }) => {
  await fresh(page);
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Tab');
  await page.getByRole('button', { name: /Next/ }).click();
  await page.getByRole('button', { name: /Next/ }).click();
  await page.getByRole('button', { name: /Start exploring/ }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByTestId('home-choices')).toBeVisible();
});

test('completes onboarding in Persian with RTL layout', async ({ page }) => {
  await fresh(page, 'fa');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: /بعدی/ }).click();
  await page.getByRole('button', { name: /بعدی/ }).click();
  await page.getByRole('button', { name: /شروع کاوش/ }).click();
  await expect(page.getByTestId('home-choices')).toBeVisible();
  await expect(page.getByRole('button', { name: /کاوش/ })).toBeVisible();
});

test('settings persist theme, density, language and reduce motion', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole('button', { name: /skip|رد کردن/i }).click();
  await page.getByTestId('home-library').click();
  await page.getByRole('button', { name: 'Settings' }).click();
  const panel = page.getByRole('region', { name: 'Settings' });
  await panel.getByLabel('Theme').selectOption('dark');
  await panel.getByLabel('Density').selectOption('compact');
  await panel.getByRole('switch').first().click();
  await panel.getByLabel('Language').selectOption('fa');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expect(root).toHaveAttribute('data-density', 'compact');
  await expect(root).toHaveAttribute('dir', 'rtl');
  await expect(root).toHaveAttribute('data-reduce-motion', 'true');
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'dark');
});
