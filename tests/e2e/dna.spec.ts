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

test('mutation lab classifies substitution, deletion and applies to DNA', async ({ page }) => {
  await openDna(page);
  await page.getByRole('tab', { name: 'Mutation lab' }).click();
  const result = page.getByTestId('mutation-result');
  await page.getByRole('button', { name: 'Deletion', exact: true }).click();
  await expect(result).toContainText('Frameshift');
  await page.getByRole('button', { name: 'Substitution', exact: true }).click();
  const slider = page.locator('#mut-pos');
  await slider.focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
  await page.getByLabel('New base').selectOption('A');
  await expect(result).toContainText('Nonsense');
  await page.getByRole('button', { name: 'Apply mutation to DNA' }).click();
  await expect(page.getByRole('button', { name: 'Applied' })).toBeDisabled();
});

test('protein fold toy animates and labels hydrophobic/hydrophilic residues', async ({ page }) => {
  await openDna(page);
  await page.getByRole('tab', { name: 'Protein fold' }).click();
  await expect(page.getByTestId('fold-visual')).toBeVisible();
  await expect(page.getByText(/Hydrophobic/)).toBeVisible();
  await page.getByRole('button', { name: 'Animate folding' }).click();
  await expect(page.getByRole('slider', { name: 'Fold amount' })).toHaveValue('100');
});

test('central dogma guided path: DNA to mRNA to protein to fold', async ({ page }) => {
  await openDna(page);
  await expect(page.getByRole('img', { name: 'DNA double helix with base pairs' })).toBeVisible();
  await page.getByRole('tab', { name: 'Transcribe' }).click();
  await page.getByRole('button', { name: 'Run transcription' }).click();
  await expect(page.getByTestId('mrna-seq')).toContainText('AUGUAUUAA');
  await page.getByRole('tab', { name: 'Translate' }).click();
  await page.getByRole('button', { name: 'Show full chain' }).click();
  await expect(page.getByTestId('aa-chain')).toContainText('Met');
  await page.getByRole('tab', { name: 'Protein fold' }).click();
  await expect(page.getByTestId('fold-visual')).toBeVisible();
  await expect(page.getByText(/Hydrophobic/)).toBeVisible();
});
