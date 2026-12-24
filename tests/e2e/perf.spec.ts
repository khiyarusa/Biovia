import { expect, test } from '@playwright/test';

test('explore diagnostics expose scene stats inside budgets', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    localStorage.setItem(
      'biovia:settings',
      JSON.stringify({ version: 1, data: { language: 'en', theme: 'dark', quality: 'medium' } }),
    );
  });
  await page.goto('/#/explore/body');
  await page.waitForTimeout(1800);
  await page.getByRole('button', { name: 'More', exact: true }).click();
  const diag = page.getByTestId('perf-diagnostics');
  await expect(diag).toBeVisible();
  const text = (await diag.textContent()) ?? '';
  const match = text.match(/Triangles:\s*(\d+).*Draw calls:\s*(\d+)/s);
  expect(match).not.toBeNull();
  const triangles = Number(match![1]);
  const draws = Number(match![2]);
  expect(triangles).toBeLessThanOrEqual(200000);
  expect(draws).toBeLessThanOrEqual(400);
});
