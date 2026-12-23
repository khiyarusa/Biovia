import { expect, test } from '@playwright/test';

async function openHome(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/' : '/#/');
}

test('search finds heart, DNA and Persian قلب, opens a result', async ({ page }) => {
  await openHome(page);
  await page.getByTestId('open-search').click();
  await page.getByLabel('Search parts, organelles, species, terms and missions').fill('heart');
  await expect(page.getByTestId('search-results')).toContainText('Heart');
  await page.getByTestId('search-result-part-heart').click();
  await expect(page).toHaveURL(/#\/explore\/body/);
  await page.getByTestId('open-search').click();
  await page.getByLabel('Search parts, organelles, species, terms and missions').fill('DNA');
  await expect(page.getByTestId('search-results')).toContainText('DNA');
});

test('search works in Persian RTL and glossary view lists terms', async ({ page }) => {
  await openHome(page, true);
  await page.getByTestId('open-search').click();
  await page.getByLabel('جست‌وجوی اندام، اندامک، گونه، واژه و مأموریت').fill('قلب');
  await expect(page.getByTestId('search-results')).toContainText('قلب');
  await page.getByRole('button', { name: 'بستن' }).click();
  await page.goto('/?lang=fa#/library');
  await page.getByRole('button', { name: 'واژه‌نامه', exact: true }).click();
  await expect(page.getByTestId('glossary-list')).toContainText('سلول');
});

test('glossary lists sourced terms and empty search shows next step', async ({ page }) => {
  await openHome(page);
  await page.getByTestId('open-search').click();
  await page.getByLabel('Search parts, organelles, species, terms and missions').fill('zzzzqqq');
  await expect(page.getByTestId('search-empty')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.goto('/#/library');
  await page.getByRole('button', { name: 'Glossary', exact: true }).click();
  await expect(page.getByTestId('glossary-cell')).toContainText('smallest unit');
  await expect(page.getByTestId('glossary-list')).toContainText('OpenStax');
});
