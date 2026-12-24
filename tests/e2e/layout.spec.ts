import { expect, test, type Page } from '@playwright/test';

async function seed(page: Page) {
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
}

async function canvasShare(page: Page) {
  const box = await page.locator('canvas').boundingBox();
  const viewport = page.viewportSize()!;
  expect(box).not.toBeNull();
  return (box!.width * box!.height) / (viewport.width * viewport.height);
}

test('explore canvas dominates the viewport on desktop and mobile', async ({ page }) => {
  await seed(page);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/#/explore');
  await expect(page.locator('canvas')).toBeVisible();
  expect(await canvasShare(page)).toBeGreaterThanOrEqual(0.75);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  expect(await canvasShare(page)).toBeGreaterThanOrEqual(0.75);
});

test('beginner reaches a cell from home unaided', async ({ page }) => {
  await seed(page);
  await page.goto('/#/');
  await expect(page.getByTestId('home-choices').locator('> button')).toHaveCount(3);
  await page.getByTestId('home-explore').click();
  await page.getByRole('button', { name: 'Cell explorer', exact: true }).click();
  await expect(page.getByTestId('cell-explorer')).toBeVisible();
});

test('floating parts panel can be dismissed and reopened', async ({ page }) => {
  await seed(page);
  await page.goto('/#/explore');
  await expect(page.getByTestId('atlas-controls')).toBeVisible();
  await page.getByTestId('atlas-controls').getByRole('button', { name: 'Close' }).click();
  await expect(page.getByTestId('atlas-controls')).toHaveCount(0);
  await page.getByTestId('atlas-toggle').click();
  await expect(page.getByTestId('atlas-controls')).toBeVisible();
});
