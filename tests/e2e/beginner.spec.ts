import { expect, test } from '@playwright/test';

async function openHome(page: import('@playwright/test').Page, fa = false) {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    localStorage.setItem(
      'biovia:settings',
      JSON.stringify({ version: 1, data: { quality: 'potato', reduceMotion: true } }),
    );
  });
  await page.goto(fa ? '/?lang=fa#/' : '/#/');
}

for (const fa of [false, true]) {
  test(`beginner journey home -> body -> heart -> cell -> DNA (${fa ? 'fa' : 'en'})`, async ({
    page,
  }) => {
    const started = Date.now();
    await openHome(page, fa);
    await page
      .getByRole('button', { name: fa ? /کاوش/ : /Explore/ })
      .first()
      .click();
    const journey = page.getByTestId('beginner-journey');
    await expect(journey).toBeVisible();
    await expect(journey).toHaveAttribute('data-step', 'body');
    await page.getByTestId('journey-next').click();
    await expect(journey).toHaveAttribute('data-step', 'heart');
    await expect(page.getByRole('complementary')).toContainText(fa ? 'خون' : 'Pumps blood');
    await page.getByTestId('journey-next').click();
    await expect(journey).toHaveAttribute('data-step', 'cell');
    await expect(page.getByTestId('cell-explorer')).toBeVisible();
    await page.getByTestId('journey-next').click();
    await expect(journey).toHaveAttribute('data-step', 'dna');
    await expect(page.getByTestId('dna-lab')).toBeVisible();
    await page.getByTestId('journey-finish').click();
    await expect(journey).toHaveCount(0);
    expect(Date.now() - started).toBeLessThan(120000);
  });
}

test('keyboard-only beginner journey reaches heart, cell and DNA', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    localStorage.setItem(
      'biovia:settings',
      JSON.stringify({ version: 1, data: { quality: 'potato', reduceMotion: true } }),
    );
  });
  await page.goto('/#/');
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press('Tab');
    const id = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
    if (id === 'home-explore') break;
  }
  await page.keyboard.press('Enter');
  const journey = page.getByTestId('beginner-journey');
  await expect(journey).toHaveAttribute('data-step', 'body');
  for (const step of ['heart', 'cell', 'dna']) {
    for (let i = 0; i < 40; i++) {
      const id = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
      if (id === 'journey-next') break;
      await page.keyboard.press('Tab');
    }
    await page.keyboard.press('Enter');
    await expect(journey).toHaveAttribute('data-step', step);
  }
  await expect(page.getByTestId('dna-lab')).toBeVisible();
  for (let i = 0; i < 40; i++) {
    const id = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
    if (id === 'journey-finish') break;
    await page.keyboard.press('Tab');
  }
  await page.keyboard.press('Enter');
  await expect(journey).toHaveCount(0);
});
