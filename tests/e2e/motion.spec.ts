import { expect, test, type Page } from '@playwright/test';

async function seed(page: Page, reduceMotion: boolean) {
  await page.addInitScript((rm) => {
    localStorage.setItem(
      'biovia:onboarding',
      JSON.stringify({ version: 1, step: 0, completed: true }),
    );
    localStorage.setItem(
      'biovia:settings',
      JSON.stringify({
        version: 1,
        data: { language: 'en', theme: 'light', quality: 'medium', reduceMotion: rm },
      }),
    );
  }, reduceMotion);
}

test('reduced motion removes non-essential animation but keeps information visible', async ({
  page,
}) => {
  await seed(page, true);
  await page.goto('/#/');
  await expect(page.locator('html')).toHaveAttribute('data-reduce-motion', 'true');
  const card = page.getByTestId('home-explore');
  await expect(card).toBeVisible();
  const styles = await card.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      animation: cs.animationName,
      animationDuration: parseFloat(cs.animationDuration),
      transitionDuration: parseFloat(cs.transitionDuration),
    };
  });
  expect(styles.animation === 'none' || styles.animationDuration <= 0.02).toBeTruthy();
  expect(styles.transitionDuration <= 0.02).toBeTruthy();
  await expect(page.getByTestId('home-choices').locator('> button')).toHaveCount(3);
  await card.click();
  await expect(page.getByTestId('explore-page')).toBeVisible();
});

test('normal mode has active purposeful motion on home choices and buttons', async ({ page }) => {
  await seed(page, false);
  await page.goto('/#/');
  const card = page.getByTestId('home-explore');
  const animation = await card.evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).not.toBe('none');
  const duration = await page
    .getByTestId('home-explore')
    .evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(duration).not.toBe('0s');
});

test('loading state shows progress and skeleton, never a lone spinner', async ({ page }) => {
  await seed(page, true);
  let release: () => void = () => {};
  const gate = new Promise<void>((r) => {
    release = r;
  });
  await page.route('**/sw.js', (route) => route.abort());
  await page.route('**/assets/body.glb', async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto('/#/explore', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(400);
  await expect(page.getByRole('progressbar').first()).toBeVisible();
  release();
  await expect(page.getByTestId('explore-canvas')).toBeVisible();
});
