import { expect, test } from '@playwright/test';

async function openMissions(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/missions' : '/#/missions');
}

test('complete first mission end-to-end with hints and badge in English', async ({ page }) => {
  await openMissions(page);
  await expect(page.getByTestId('path-tab-curious')).toContainText('0/10');
  await page.getByTestId('mission-card-curious-heart').getByRole('button').click();
  await page.getByRole('button', { name: /Select part/ }).click();
  await expect(page.getByTestId('objective-o1')).toContainText('Done');
  await page.getByRole('button', { name: /Run activity/ }).click();
  await expect(page.getByTestId('mission-complete')).toContainText('Mission complete');
  await page.getByRole('button', { name: /Show hint/ }).click();
  await expect(page.getByTestId('mission-hints')).toContainText('chest');
  await page.getByRole('button', { name: 'Back to path' }).last().click();
  await expect(page.getByTestId('mission-xp')).toContainText('10');
  await expect(page.getByTestId('mission-badges')).toContainText('First mission');
  await page.reload();
  await expect(page.getByTestId('mission-xp')).toContainText('10');
});

test('complete first mission end-to-end in Persian RTL', async ({ page }) => {
  await openMissions(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('missions')).toBeVisible();
  await page.getByTestId('mission-card-curious-heart').getByRole('button').click();
  await page.getByTestId('action-o1').click();
  await page.getByTestId('action-o2').click();
  await expect(page.getByTestId('mission-complete')).toContainText('مأموریت کامل شد');
  await page.getByRole('button', { name: 'بازگشت به مسیر' }).last().click();
  await expect(page.getByTestId('mission-badges')).toContainText('نخستین مأموریت');
});

test('parent and teacher view shows progress summary and print action', async ({ page }) => {
  await openMissions(page);
  await page.getByTestId('view-parent').click();
  await expect(page.getByTestId('parent-view')).toContainText('Progress summary');
  await expect(page.getByTestId('parent-view')).toContainText('0/30 (0%)');
  await expect(page.getByRole('button', { name: 'Print summary' })).toBeVisible();
  await page.getByTestId('view-learner').click();
  await expect(page.getByTestId('path-tab-curious')).toBeVisible();
});
