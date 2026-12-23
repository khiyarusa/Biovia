import { expect, test } from '@playwright/test';

async function openLibrary(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/library' : '/#/library');
}

test('create scene, save, reload and export PNG + JSON', async ({ page }) => {
  await openLibrary(page);
  await page.getByRole('button', { name: 'Free lab', exact: true }).click();
  await page.getByTestId('spawn-animal-cell').click();
  await page.getByTestId('spawn-leaf').click();
  await expect(page.getByTestId('item-controls')).toBeVisible();
  await page.getByLabel('Scale').fill('180');
  await page.getByTestId('lab-save').click();
  await expect(page.getByTestId('lab-status')).toContainText('saved');
  const png = page.waitForEvent('download');
  await page.getByTestId('lab-export-png').click();
  expect((await png).suggestedFilename()).toMatch(/\.png$/);
  const json = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export JSON' }).click();
  expect((await json).suggestedFilename()).toMatch(/\.json$/);
  await page.reload();
  await page.getByRole('button', { name: 'Gallery', exact: true }).click();
  await expect(page.getByTestId('gallery-list')).toContainText('My first scene');
  await page.getByRole('button', { name: 'Export PNG' }).first().click();
  await expect(page.getByTestId('gallery-list')).toContainText('2 items');
});

test('gallery rename, delete confirm, share card caption and PNG', async ({ page }) => {
  await openLibrary(page);
  await page.getByRole('button', { name: 'Free lab', exact: true }).click();
  await page.getByTestId('spawn-yeast').click();
  await page.getByTestId('lab-save').click();
  await expect(page.getByTestId('share-caption-en')).toContainText('Biovia Free Lab');
  await expect(page.getByTestId('share-caption-fa')).toContainText('بیوویا');
  const card = page.waitForEvent('download');
  await page.getByTestId('share-png').click();
  expect((await card).suggestedFilename()).toMatch(/card\.png$/);
  await page.getByRole('button', { name: 'Gallery', exact: true }).click();
  const cardEl = page.locator('[data-testid^="saved-scene-"]').first();
  await cardEl.getByLabel('Rename scene').fill('Renamed yeast');
  await cardEl.getByRole('button', { name: 'Rename' }).click();
  await expect(page.getByTestId('gallery-list')).toContainText('Renamed yeast');
  await cardEl.getByRole('button', { name: 'Delete' }).click();
  await cardEl.getByRole('button', { name: 'Yes, delete scene' }).click();
  await expect(page.locator('.state-card[role="status"]')).toContainText('No saved scenes yet');
});

test('free lab and gallery render in Persian RTL', async ({ page }) => {
  await openLibrary(page, true);
  await page.getByRole('button', { name: 'آزمایشگاه آزاد', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('free-lab')).toContainText('آزمایشگاه آزاد');
});

test('preset scenes load in one click and creator corner credits Amin', async ({ page }) => {
  await openLibrary(page);
  await page.getByRole('button', { name: 'Free lab', exact: true }).click();
  await page.getByTestId('preset-micro-world').click();
  await expect(page.getByTestId('scene-mirror')).toContainText('4 items');
  await page.getByRole('button', { name: 'Creator corner', exact: true }).click();
  await expect(page.getByTestId('creator-corner')).toContainText('Amin');
  await expect(page.getByTestId('creator-corner')).toContainText('@mozrd');
  await expect(page.getByTestId('creator-corner')).toContainText('@angosht0');
  await expect(page.getByTestId('creator-corner')).toContainText('Version');
});

test('creator corner renders in Persian RTL', async ({ page }) => {
  await openLibrary(page, true);
  await page.getByRole('button', { name: 'گوشهٔ سازنده', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('creator-corner')).toContainText('Amin');
  await expect(page.getByTestId('creator-corner')).toContainText('@mozrd');
});
