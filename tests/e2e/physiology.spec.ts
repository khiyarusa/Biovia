import { expect, test } from '@playwright/test';

async function openPhys(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/explore/physiology' : '/#/explore/physiology');
}

test('heart lab reacts to exercise, stenosis and red-cell follow toggle', async ({ page }) => {
  await openPhys(page);
  const result = page.getByTestId('heart-result');
  await expect(result).toContainText('4.9 L/min');
  await page.getByRole('slider', { name: 'Exercise level' }).fill('100');
  await expect(result).toContainText('150 bpm');
  await page.getByRole('slider', { name: 'Vessel narrowing (stenosis)' }).fill('60');
  await expect(result).not.toContainText('Flow index: 100%');
  const follow = page.getByRole('button', { name: 'Follow a red blood cell' });
  await follow.click();
  await expect(follow).toHaveAttribute('aria-pressed', 'true');
});

test('heart lab renders in Persian RTL', async ({ page }) => {
  await openPhys(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('physiology-lab')).toContainText('مدل اسباب‌بازی قلب');
});

test('blood fractions and blood pressure cuff explainer work', async ({ page }) => {
  await openPhys(page);
  await page.getByRole('tab', { name: 'Blood & pressure' }).click();
  await expect(page.getByText(/Red cells outnumber white cells/)).toBeVisible();
  const result = page.getByTestId('bp-result');
  await expect(result).toContainText('115/75');
  await page.getByRole('button', { name: 'Inflate cuff' }).click();
  await expect(page.getByText(/Cuff above systolic/)).toBeVisible();
  await expect(page.getByText('Not medical advice').first()).toBeVisible();
});

test('neuron synapse and brain atlas are interactive', async ({ page }) => {
  await openPhys(page);
  await page.getByRole('tab', { name: 'Neuron & brain' }).click();
  await page.getByRole('button', { name: 'Fire signal' }).click();
  await expect(page.getByTestId('synapse-result')).toContainText('Net signal');
  await page.getByRole('button', { name: 'Cerebellum', exact: true }).last().click();
  await expect(page.getByTestId('brain-detail')).toContainText('Coordinates timing');
  await page.getByRole('slider', { name: /Inhibitory input/ }).fill('10');
  await expect(page.getByTestId('synapse-result')).toContainText('quiet');
});

test('reflex arc, eye focus, ear pitch and taste myth are interactive', async ({ page }) => {
  await openPhys(page);
  await page.getByRole('tab', { name: 'Reflexes & senses' }).click();
  await page.getByRole('button', { name: 'Tap the knee' }).click();
  await page.getByRole('button', { name: 'Advance signal (+10 ms)' }).click();
  await expect(page.getByTestId('reflex-result')).toContainText('10 ms');
  await page.getByRole('slider', { name: 'Object distance' }).fill('0.25');
  await page.getByRole('button', { name: 'Auto-focus lens' }).click();
  await expect(page.getByTestId('eye-state')).toHaveText('In focus');
  await page.getByRole('slider', { name: 'Sound frequency' }).fill('15000');
  await expect(page.getByTestId('ear-result')).toContainText('High');
  await expect(page.getByTestId('taste-fact')).toContainText('all basic tastes');
});

test('digestion enzyme, breathing and immune matching work', async ({ page }) => {
  await openPhys(page);
  await page.getByRole('tab', { name: 'Digestion, breathing & immune' }).click();
  const digestion = page.getByTestId('digestion-result');
  await expect(digestion).toContainText('100%');
  await page.getByRole('button', { name: 'Amylase (mouth/saliva)' }).click();
  await expect(digestion).toContainText('0%');
  await page.getByRole('tab', { name: 'Breathing', exact: true }).click();
  await page.getByRole('slider', { name: 'Breathing rate' }).fill('30');
  await expect(page.getByTestId('breathing-result')).toContainText('15 L/min');
  await page.getByRole('tab', { name: 'Immune', exact: true }).click();
  await page.getByRole('button', { name: 'triangle', exact: true }).click();
  await page.getByRole('button', { name: 'Choose matching antibody: triangle' }).click();
  await expect(page.getByTestId('antibody-result')).toContainText('Match');
  await expect(page.getByText('How vaccines train immunity')).toBeVisible();
});

test('endocrine glucose loop and homeostasis dashboard respond to controls', async ({ page }) => {
  await openPhys(page);
  await page.getByRole('tab', { name: 'Digestion, breathing & immune' }).click();
  await page.getByRole('tab', { name: 'Endocrine & homeostasis', exact: true }).click();
  const glucose = page.getByTestId('glucose-result');
  await expect(glucose).toContainText('90');
  await page.getByRole('button', { name: 'Simulate meal (24 min)' }).click();
  await expect(glucose).not.toContainText('Insulin (toy units): 10');
  await page.getByRole('slider', { name: 'Body temperature' }).fill('35');
  await expect(page.getByTestId('homeo-result')).toContainText('Shiver');
  await expect(page.getByTestId('homeo-result')).toContainText('Not medical advice');
});

test('physiology v2 ambient life respects reduced motion', async ({ page }) => {
  await openPhys(page);
  const ambient = page.getByTestId('ambient-physiology');
  await expect(ambient).toBeVisible();
  await expect(ambient).toHaveAttribute('aria-hidden', 'true');
  const anim = await page
    .locator('[data-testid="ambient-physiology"] .ambient-dot')
    .first()
    .evaluate((el) => getComputedStyle(el).animationName);
  expect(anim).toBe('none');
  await page.getByRole('tab', { name: 'Digestion, breathing & immune' }).click();
  await expect(page.locator('.digestion-journey')).toBeVisible();
});
