import { expect, test } from '@playwright/test';

async function openLibrary(page: import('@playwright/test').Page, fa = false) {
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
  await page.goto(fa ? '/?lang=fa#/library' : '/#/library');
}

test('help view shows guide, FAQ, troubleshooting and 1.0.0 release notes', async ({ page }) => {
  await openLibrary(page);
  await page.getByRole('button', { name: 'Help', exact: true }).click();
  await expect(page.getByTestId('help-view')).toContainText('v1.0.0');
  await expect(page.getByTestId('help-start')).toContainText('three choices');
  await expect(page.getByTestId('faq-account')).toContainText('No');
  await expect(page.getByTestId('trouble-webgl')).toBeVisible();
  await expect(page.getByTestId('release-notes')).toContainText('not built');
});

test('creator corner shows version 1.0.0 and help renders in Persian RTL', async ({ page }) => {
  await openLibrary(page);
  await page.getByRole('button', { name: 'Creator corner', exact: true }).click();
  await expect(page.getByTestId('creator-corner')).toContainText('Version 1.0.0');
  await page.getByRole('button', { name: 'Help', exact: true }).click();
  await page.getByTestId('lang-switch').click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('help-view')).toContainText('راهنما');
});
