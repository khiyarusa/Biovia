import { expect, test } from '@playwright/test';

test('service worker caches the shell and offline reload works', async ({ page, context }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Biovia' })).toBeVisible();
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((resolve) => {
        navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true });
        setTimeout(resolve, 1500);
      });
    }
  });
  await page.reload();
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'Biovia' })).toBeVisible();
  await context.setOffline(false);
});
