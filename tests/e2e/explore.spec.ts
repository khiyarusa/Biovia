import { expect, test } from '@playwright/test';

test.use({ launchOptions: { args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } });

async function seed(page: import('@playwright/test').Page, quality = 'high') {
  await page.addInitScript((q) => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    localStorage.setItem(
      'biovia:settings',
      JSON.stringify({ version: 1, data: { theme: 'dark', quality: q } }),
    );
  }, quality);
}

test('3D body scene renders, picks a part, and shows the inspector', async ({ page }) => {
  await seed(page);
  await page.goto('/#/explore');
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.getByTestId('quality-tier')).toContainText('High', { timeout: 15000 });
  await page.getByRole('button', { name: 'Heart', exact: true }).click();
  await expect(page.getByRole('complementary')).toContainText('Pumps blood');
});

test('manual quality override reports the chosen tier', async ({ page }) => {
  await seed(page, 'potato');
  await page.goto('/#/explore');
  await expect(page.getByTestId('quality-tier')).toContainText('Potato');
});

test('WebGL-unavailable device gets the 2D explanation and selectable parts', async ({ page }) => {
  await seed(page);
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type === 'webgl2' || type === 'webgl') return null;
      return (original as (...a: unknown[]) => unknown).call(this, type, ...args);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto('/#/explore');
  await expect(page.getByText(/3D is not available/i)).toBeVisible();
  await page.getByRole('button', { name: 'Brain' }).click();
  await expect(page.getByRole('complementary')).toContainText('Controls the body');
});

test('explore canvas is keyboard focusable with an accessible name', async ({ page }) => {
  await seed(page);
  await page.goto('/#/explore');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('tabindex', '0');
  await canvas.focus();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('+');
  await expect(canvas).toBeFocused();
});

test('system filter narrows the atlas and inspector shows sourced part detail', async ({
  page,
}) => {
  await seed(page, 'potato');
  await page.goto('/#/explore');
  await page.getByRole('button', { name: 'More', exact: true }).click();
  await page
    .getByRole('group', { name: 'Body systems' })
    .getByRole('button', { name: 'Skeleton', exact: true })
    .click();
  await page.getByRole('button', { name: 'Skull', exact: true }).click();
  const inspector = page.getByRole('complementary');
  await expect(inspector).toContainText('Cranium');
  await expect(inspector).toContainText('Did you know?');
  await expect(inspector).toContainText('Difficulty');
  await expect(inspector).toContainText('Related parts');
});

test('guided Heart Journey tour walks steps and closes cleanly', async ({ page }) => {
  await seed(page, 'potato');
  await page.goto('/#/explore');
  await page.getByRole('button', { name: 'More', exact: true }).click({ force: true });
  await page.getByRole('button', { name: 'Heart Journey', exact: true }).click({ force: true });
  const panel = page.getByRole('complementary');
  await expect(panel).toContainText('Step 1 of 4');
  await expect(panel).toContainText('The pump');
  await page.getByRole('button', { name: 'Next step' }).click({ force: true });
  await expect(panel).toContainText('Step 2 of 4');
  await expect(panel).toContainText('Pick up oxygen');
  await page.getByRole('button', { name: 'Exit tour' }).click({ force: true });
  await expect(page.getByRole('button', { name: 'Next step' })).toHaveCount(0);
});

test('advanced view controls toggle x-ray and explode values', async ({ page }) => {
  await seed(page, 'potato');
  await page.goto('/#/explore');
  await page.getByRole('button', { name: 'More', exact: true }).click({ force: true });
  const panel = page.getByRole('region', { name: 'View controls' });
  await panel.getByRole('switch', { name: 'X-ray' }).click({ force: true });
  await expect(panel.getByRole('switch', { name: 'X-ray' })).toHaveAttribute(
    'aria-checked',
    'true',
  );
  await expect(panel.getByLabel('Explode view')).toBeVisible();
});
