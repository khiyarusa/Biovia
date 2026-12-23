import { expect, test } from '@playwright/test';

test('placeholder home desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.addInitScript(() =>
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    ),
  );
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Biovia' })).toBeVisible();
  await expect(page).toHaveScreenshot('home-desktop.png');
});

test('placeholder home mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() =>
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    ),
  );
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Biovia' })).toBeVisible();
  await expect(page).toHaveScreenshot('home-mobile.png');
});
