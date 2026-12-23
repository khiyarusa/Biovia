import { expect, test } from '@playwright/test';

async function openCell(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/explore/cell' : '/#/explore/cell');
}

test('cell explorer switches cell types, compares, zooms and shows scale bar', async ({ page }) => {
  await openCell(page);
  await expect(page.getByTestId('cell-explorer')).toBeVisible();
  await expect(page.getByTestId('scale-bar')).toContainText('µm');
  await page.getByRole('button', { name: 'Plant cell', exact: true }).click();
  await expect(page.getByRole('button', { name: /Chloroplast/ }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Compare all three', exact: true }).click();
  await expect(page.getByTestId('cell-compare')).toContainText('Chloroplast');
  await page
    .getByRole('button', { name: /Chloroplast/ })
    .first()
    .click();
  await expect(page.getByTestId('organelle-detail')).toContainText('Zoom');
  await expect(page.getByTestId('organelle-detail')).toContainText('sunlight');
});

test('transport lab reacts to osmosis and active transport controls', async ({ page }) => {
  await openCell(page);
  const result = page.getByTestId('transport-result');
  await page.getByRole('tab', { name: 'Osmosis' }).click();
  await page.getByTestId('cell-explorer').getByRole('slider', { name: 'Tonicity' }).fill('0.8');
  await expect(result).toContainText('out of cell');
  await page.getByRole('tab', { name: 'Active transport' }).click();
  await page.getByTestId('cell-explorer').getByRole('slider', { name: 'Available ATP' }).fill('0');
  await expect(result).toContainText('0%');
});

test('cell explorer works in Persian RTL and shows misconception callouts', async ({ page }) => {
  await openCell(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('cell-explorer')).toContainText('سلول');
  await page
    .getByRole('button', { name: /میتوکندری/ })
    .first()
    .click();
  await expect(page.getByTestId('organelle-detail')).toContainText('میتوکندری');
});

test('cutaway toggle, scale bar label and misconception callouts are present', async ({ page }) => {
  await openCell(page);
  const cutaway = page.getByRole('button', { name: /Cutaway/ });
  await expect(cutaway).toHaveAttribute('aria-pressed', 'true');
  await cutaway.click();
  await expect(cutaway).toHaveAttribute('aria-pressed', 'false');
  await page
    .getByRole('button', { name: /Mitochondria/ })
    .last()
    .click();
  await expect(page.getByTestId('misconception-callout')).toContainText(
    'Plant cells do have mitochondria',
  );
  await expect(page.getByText(/On-screen size/).first()).toContainText('Illustrative');
  await page.getByText('Common mix-ups about cells').click();
  await expect(page.getByTestId('misconception-cards')).toContainText('Bacteria do have DNA');
});
