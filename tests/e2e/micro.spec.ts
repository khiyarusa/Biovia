import { expect, test } from '@playwright/test';

async function openMicro(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/explore/micro' : '/#/explore/micro');
}

test('bacteria shapes, growth curve and virus cycle complete', async ({ page }) => {
  await openMicro(page);
  await expect(page.getByTestId('bacteria-growth')).toContainText('cells');
  await page.getByRole('button', { name: 'Round bacteria' }).click();
  await expect(page.getByTestId('structure-ribosomes')).toContainText('proteins');
  await page.getByRole('tab', { name: 'Virus cycle' }).click();
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Next stage' }).click();
  await expect(page.getByTestId('virus-step')).toContainText('Release');
  await expect(page.getByTestId('virus-complete')).toBeVisible();
});

test('antibiotic resistance sim responds to dose and adherence', async ({ page }) => {
  await openMicro(page);
  await page.getByRole('tab', { name: 'Antibiotic resistance' }).click();
  await page.getByLabel('Share of doses taken').fill('100');
  await expect(page.getByTestId('resistance-result')).toContainText('resistant');
  await page.getByLabel('Drug dose').fill('0');
  await expect(page.getByTestId('resistance-result')).toContainText('Day 10');
});

test('micro lab renders in Persian RTL', async ({ page }) => {
  await openMicro(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('micro-lab')).toContainText('کاوش باکتری‌ها');
  await page.getByRole('tab', { name: 'چرخهٔ ویروس' }).click();
  await expect(page.getByTestId('virus-step')).toContainText('چسبیدن');
});

test('fungi grow, decompose to empty state and step lifecycle; microbiome responds', async ({
  page,
}) => {
  await openMicro(page);
  await page.getByRole('tab', { name: 'Fungi' }).click();
  const before = await page.getByTestId('fungi-segments').textContent();
  await page.getByRole('button', { name: 'Grow hyphae network' }).click();
  const after = await page.getByTestId('fungi-segments').textContent();
  expect(after).not.toBe(before);
  for (let i = 0; i < 4; i++)
    await page.getByRole('button', { name: 'Next life-cycle stage' }).click();
  await expect(page.getByTestId('fungus-lifecycle')).toContainText('New spores');
  for (let i = 0; i < 60; i++) {
    const btn = page.getByRole('button', { name: 'Decompose one step' });
    if (!(await btn.isVisible())) break;
    await btn.click();
  }
  await expect(page.locator('.state-card[role="status"]')).toContainText('Leaf litter is gone');

  await page.getByRole('tab', { name: 'Gut microbiome' }).click();
  await page.getByLabel('Fibre').fill('90');
  await page.getByLabel('Antibiotics exposure').fill('0');
  await expect(page.getByTestId('microbiome-result')).toContainText('Balanced community');
  await page.getByLabel('Antibiotics exposure').fill('90');
  await page.getByLabel('Fibre').fill('5');
  await expect(page.getByTestId('microbiome-result')).toContainText('Disturbed community');
});
