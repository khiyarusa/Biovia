import { expect, test } from '@playwright/test';

async function openEco(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/explore/ecology' : '/#/explore/ecology');
}

test('ecology species library, food web validation and population sims work', async ({ page }) => {
  await openEco(page);
  await expect(page.getByTestId('eco-habitat-temperate')).toContainText('Oak tree');
  await expect(page.getByTestId('eco-habitat-pond')).toContainText('Pond algae');
  await page.getByRole('tab', { name: 'Food web' }).click();
  await page.getByRole('button', { name: 'Rabbit', exact: true }).click();
  await expect(page.getByTestId('web-result')).toContainText('needs at least one producer');
  await page.getByRole('button', { name: 'Grass', exact: true }).click();
  await expect(page.getByTestId('web-result')).toContainText('Valid web');
  await page.getByRole('tab', { name: 'Populations' }).click();
  await page.getByRole('button', { name: 'Run 12 steps' }).first().click();
  await expect(page.getByTestId('logistic-result')).toBeVisible();
  await page.getByRole('button', { name: 'Invasive species event' }).click();
  await expect(page.getByTestId('pp-result')).toContainText('invasive');
});

test('ecology lab renders in Persian RTL', async ({ page }) => {
  await openEco(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('ecology-lab')).toContainText('کتابخانهٔ گونه‌ها');
});

test('climate and biodiversity controls update results', async ({ page }) => {
  await openEco(page);
  await page.getByRole('tab', { name: 'Climate' }).click();
  await page.getByRole('slider', { name: 'Rainfall' }).fill('5');
  await expect(page.getByTestId('climate-result')).toContainText('Drought');
  await page.getByRole('slider', { name: 'Share for Species D' }).fill('100');
  await expect(page.getByTestId('biodiversity-result')).toContainText('Shannon');
});
