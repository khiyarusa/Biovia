import { expect, test } from '@playwright/test';

test('app boots with title and no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Biovia' })).toBeVisible();
  expect(errors).toEqual([]);
});
