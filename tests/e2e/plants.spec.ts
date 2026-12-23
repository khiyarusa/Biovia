import { expect, test } from '@playwright/test';

async function openPlants(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/explore/plants' : '/#/explore/plants');
}

test('photosynthesis limiting factor, growth to flower and stomata respond', async ({ page }) => {
  await openPlants(page);
  await page.getByLabel('Carbon dioxide').fill('0');
  await expect(page.getByTestId('photosynthesis-result')).toContainText(
    'Limiting factor: Carbon dioxide',
  );
  await page.getByLabel('Light').fill('0');
  await page.getByLabel('Carbon dioxide').fill('100');
  await expect(page.getByTestId('photosynthesis-result')).toContainText('darkness');
  await page.getByRole('tab', { name: 'Growth & tropisms' }).click();
  await page.getByRole('button', { name: 'Next growth stage' }).click();
  await page.getByRole('button', { name: 'Next growth stage' }).click();
  await expect(page.getByTestId('growth-stage')).toContainText('Flowering plant');
  await page.getByRole('tab', { name: 'Leaf & stomata' }).click();
  await page.getByLabel('Light').fill('100');
  await page.getByLabel('Water').fill('100');
  await expect(page.getByTestId('stomata-result')).toContainText('Open');
});

test('plants lab renders in Persian RTL', async ({ page }) => {
  await openPlants(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('plants-lab')).toContainText('آزمایشگاه فتوسنتز');
});

test('pollination with bees and seasons change results', async ({ page }) => {
  await openPlants(page);
  await page.getByRole('tab', { name: 'Pollination' }).click();
  await expect(page.getByTestId('pollination-result')).toContainText('Seeds in toy model');
  await page.getByRole('button', { name: 'Send bee' }).click();
  await expect(page.getByTestId('pollination-result')).toContainText('Seeds in toy model: 12');
  await page.getByRole('switch', { name: 'Cover flowers (block pollinators)' }).click();
  await expect(page.getByTestId('pollination-result')).toContainText('Seeds in toy model: 0');
  await expect(page.getByTestId('dispersal-wind')).toContainText('Wind');
  await page.getByRole('tab', { name: 'Seasons' }).click();
  await page.getByRole('button', { name: 'Next season demo' }).click();
  await page.getByRole('button', { name: 'Next season demo' }).click();
  await page.getByRole('button', { name: 'Next season demo' }).click();
  await expect(page.getByTestId('seasons-result')).toContainText('Winter');
  await expect(page.getByTestId('seasons-result')).toContainText('Leaves dropped: Yes');
});
