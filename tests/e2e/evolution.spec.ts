import { expect, test } from '@playwright/test';

async function open(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/explore/evolution' : '/#/explore/evolution');
}

test('selection runs 50 generations, tree finds ancestor, fossil select and myths work', async ({
  page,
}) => {
  await open(page);
  await page.getByRole('button', { name: 'Run 50 generations' }).click();
  await expect(page.getByTestId('selection-result')).toContainText('Generation: 50');
  await page.getByRole('tab', { name: 'Tree of life' }).click();
  await expect(page.getByTestId('ancestor-result')).toContainText('Eukaryotes');
  await page.getByLabel('Tree zoom').fill('200');
  await page.getByRole('button', { name: 'Pan tree right' }).click();
  await page.getByRole('tab', { name: 'Fossil timeline' }).click();
  await page.getByRole('button', { name: 'Show fossil details' }).nth(1).click();
  await expect(page.getByTestId('fossil-detail')).toContainText('Location');
  await page.getByRole('tab', { name: 'Misconceptions' }).click();
  await expect(page.getByTestId('myth-chimp')).toContainText('common ancestor');
});

test('speciation toy diverges and resets', async ({ page }) => {
  await open(page);
  await page.getByRole('tab', { name: 'Speciation' }).click();
  await page.getByRole('button', { name: 'Advance divergence step' }).click();
  await page.getByRole('button', { name: 'Advance divergence step' }).click();
  await expect(page.getByTestId('speciation-result')).toContainText('Generation: 2');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByTestId('speciation-result')).toContainText('Generation: 0');
});

test('evolution lab renders in Persian RTL', async ({ page }) => {
  await open(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('evolution-lab')).toContainText('شبیه‌ساز انتخاب طبیعی');
  await page.getByRole('tab', { name: 'درخت زندگی', exact: true }).click();
  await expect(page.getByTestId('ancestor-result')).toContainText('یوکاریوت‌ها');
  await page.getByRole('tab', { name: 'خط زمانی سنگواره‌ها', exact: true }).click();
  await expect(page.getByTestId('fossil-tiktaalik')).toContainText('375');
});

test('evolution handles empty fossil filter, potato tier density and offline banner', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    localStorage.setItem(
      'biovia:settings',
      JSON.stringify({ version: 1, data: { language: 'en', theme: 'light', quality: 'potato' } }),
    );
  });
  await page.goto('/#/explore/evolution');
  await page.getByRole('button', { name: 'Run 15 generations' }).click();
  await expect(page.getByTestId('histogram-bar')).toHaveCount(6);
  await expect(page.getByTestId('histogram-text-mirror')).toContainText('potato');
  await page.getByRole('tab', { name: 'Fossil timeline' }).click();
  await page.getByLabel('Maximum fossil age shown').fill('1');
  await expect(page.locator('.state-card[role="status"]')).toContainText('No fossils at this age');
  await page.evaluate(() => window.dispatchEvent(new Event('offline')));
  await page.context().setOffline(true);
  await page.evaluate(() => window.dispatchEvent(new Event('offline')));
  await expect(page.locator('.banner')).toContainText('You are offline');
});
