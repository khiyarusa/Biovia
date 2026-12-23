import { expect, test } from '@playwright/test';

async function openDna(page: import('@playwright/test').Page, fa = false) {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    localStorage.setItem(
      'biovia:settings',
      JSON.stringify({ version: 1, data: { language: 'en', theme: 'light', reduceMotion: true } }),
    );
  });
  await page.goto(fa ? '/?lang=fa#/explore/dna' : '/#/explore/dna');
}

test('DNA builder enforces pairing and auto-fills the complement', async ({ page }) => {
  await openDna(page);
  await expect(page.getByTestId('dna-lab')).toBeVisible();
  const coding = page.getByRole('group', { name: 'Coding strand' });
  const template = page.getByRole('group', { name: 'Template strand' });
  await expect(coding.getByRole('button').first()).toHaveText('A');
  await expect(template.getByRole('button').first()).toHaveText('T');
  await coding.getByRole('button').first().click();
  await expect(coding.getByRole('button').first()).toHaveText('T');
  await expect(template.getByRole('button').first()).toHaveText('A');
  await page.getByRole('switch', { name: 'Auto-fill complementary strand' }).click();
  await template.getByRole('button').first().click();
  await expect(page.getByRole('alert')).toContainText('T pairs with A');
  await expect(template.getByRole('button').first()).toHaveText('A');
});

test('transcription runs, shows mRNA and can keep introns', async ({ page }) => {
  await openDna(page);
  await page.getByRole('tab', { name: 'Transcribe' }).click();
  await page.getByRole('button', { name: 'Run transcription' }).click();
  await expect(page.getByTestId('mrna-seq')).toContainText('AUGUAUUAA');
  await page.getByRole('switch', { name: /Splice out introns/ }).click();
  await expect(page.getByTestId('mrna-seq')).toContainText('AUGGCCUAUUAA');
});

test('translation builds an amino-acid chain and codon table answers', async ({ page }) => {
  await openDna(page);
  await page.getByRole('tab', { name: 'Translate' }).click();
  await page.getByRole('button', { name: 'Show full chain' }).click();
  await expect(page.getByTestId('aa-chain')).toContainText('Met');
  await expect(page.getByTestId('aa-chain')).toContainText('Tyr');
  await page.getByLabel('Codon base 1').selectOption('U');
  await page.getByLabel('Codon base 2').selectOption('A');
  await page.getByLabel('Codon base 3').selectOption('A');
  await expect(page.getByTestId('codon-result')).toContainText('Stop');
});

test('DNA lab renders in Persian RTL with translated controls', async ({ page }) => {
  await openDna(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('dna-lab')).toContainText('سازندهٔ مارپیچ دوگانه');
});
