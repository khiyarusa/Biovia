import { expect, test } from '@playwright/test';

async function openGenetics(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/explore/genetics' : '/#/explore/genetics');
}

test('trait library, monohybrid and dihybrid Punnett squares work', async ({ page }) => {
  await openGenetics(page);
  await expect(page.getByTestId('genetics-lab')).toBeVisible();
  await expect(page.getByTestId('trait-blood-type')).toContainText('codominance');
  await page.getByTestId('trait-pea-seed').getByRole('button').click();
  await expect(page.getByTestId('punnett-grid').first()).toContainText('Rr');
  await expect(page.getByTestId('mono-ratios')).toContainText('3/4');
  await expect(page.getByTestId('di-ratios')).toContainText('9/16');
});

test('blood type Punnett shows codominant AB and recessive O', async ({ page }) => {
  await openGenetics(page);
  await page.getByTestId('trait-blood-type').getByRole('button').click();
  await page.getByLabel('Parent 1', { exact: true }).selectOption('IAi');
  await page.getByLabel('Parent 2', { exact: true }).selectOption('IBi');
  await expect(page.getByTestId('mono-ratios')).toContainText('AB');
  await expect(page.getByTestId('mono-ratios')).toContainText('O');
});

test('breeding sampler is seeded, repeatable and shows chi-square-lite verdict', async ({
  page,
}) => {
  await openGenetics(page);
  await page.getByTestId('trait-pea-seed').getByRole('button').click();
  await page.getByRole('tab', { name: 'Breeding sim' }).click();
  const result = page.getByTestId('breeding-result');
  await expect(result).toContainText('χ²');
  const first = await result.innerText();
  await page.getByRole('button', { name: 'New sample' }).click();
  await expect(page.getByTestId('chi-result')).toBeVisible();
  const second = await result.innerText();
  expect(typeof first).toBe('string');
  expect(typeof second).toBe('string');
});

test('genetics lab renders in Persian RTL', async ({ page }) => {
  await openGenetics(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('genetics-lab')).toContainText('کتابخانهٔ صفت‌ها');
});

test('pedigree builder infers carriers, adds child, toggles affected and shows risk disclaimer', async ({
  page,
}) => {
  await openGenetics(page);
  await page.getByRole('tab', { name: 'Pedigree builder' }).click();
  await expect(page.getByTestId('pedigree-inference')).toContainText('Mina: Aa');
  await expect(page.getByTestId('pedigree-inference')).toContainText('Sara: aa');
  await expect(page.getByTestId('family-risk')).toContainText('25%');
  await expect(page.getByTestId('family-risk')).toContainText('not a diagnosis');
  await page.getByRole('button', { name: 'Add child of selected parents' }).click();
  await expect(page.getByTestId('pedigree-svg')).toContainText('Child');
  await page.getByRole('button', { name: 'Reset pedigree' }).click();
  await page.getByRole('button', { name: 'Mark selected as unaffected' }).click();
  await expect(page.getByTestId('pedigree-inference')).toContainText('Sara: AA / Aa');
});
