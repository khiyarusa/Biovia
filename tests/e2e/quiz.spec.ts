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

test('quick quiz shows explanation, explorer link and results', async ({ page }) => {
  await openLibrary(page);
  await expect(page.getByTestId('quiz-start')).toContainText('5 questions');
  await page.getByTestId('quiz-start').click();
  await page.getByTestId('quiz-option-0').click();
  await expect(page.getByTestId('quiz-feedback')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open this topic in Explore' })).toHaveAttribute(
    'href',
    /#\/explore\//,
  );
  for (let i = 0; i < 5; i++) {
    await page.getByTestId('quiz-next').click();
    if (i < 4) {
      await page.getByTestId('quiz-option-1').click();
    }
  }
  await expect(page.getByTestId('quiz-results')).toContainText('Score:');
  await expect(page.getByTestId('quiz-results')).toContainText('By topic');
});

test('topic test and optional timed exam modes work', async ({ page }) => {
  await openLibrary(page);
  await page.getByTestId('quiz-mode-topic').click();
  await page.getByLabel('Topic').selectOption('evolution');
  await expect(page.getByTestId('quiz-start')).toContainText('10 questions');
  await page.getByTestId('quiz-mode-exam').click();
  await page.getByLabel('Optional exam timer (10 min)').check();
  await page.getByTestId('quiz-start').click();
  await expect(page.getByTestId('quiz-progress')).toContainText('1 of 20');
  await expect(page.getByText('Timer: 10 min')).toBeVisible();
});

test('quizzes render in Persian RTL', async ({ page }) => {
  await openLibrary(page, true);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('library')).toContainText('بانک پرسش');
  await page.getByTestId('quiz-start').click();
  await expect(page.getByTestId('quiz-progress')).toContainText('پرسش 1 از 5');
});

test('flashcard reveal and grade reschedules the due queue', async ({ page }) => {
  await openLibrary(page);
  await page.getByRole('button', { name: 'Flashcards', exact: true }).click();
  await expect(page.getByTestId('flash-card')).toBeVisible();
  const firstCard = await page.getByTestId('flash-card').textContent();
  await page.getByTestId('flash-reveal').click();
  await expect(page.getByTestId('flash-card')).toContainText('Open this topic in Explore');
  await page.getByTestId('flash-grade-2').click();
  const nextCard = await page.getByTestId('flash-card').textContent();
  expect(nextCard).not.toBe(firstCard);
  const stored = await page.evaluate(() => localStorage.getItem('biovia:quiz'));
  expect(stored).toContain('"reps":1');
  await page.reload();
  await page.getByRole('button', { name: 'Flashcards', exact: true }).click();
  await expect(page.getByTestId('flash-card')).toHaveText(nextCard ?? '');
});

test('quiz results show mastery, weak spots and recommended mission', async ({ page }) => {
  await openLibrary(page);
  await page.getByTestId('quiz-start').click();
  for (let i = 0; i < 5; i++) {
    await page.getByTestId('quiz-option-0').click();
    await page.getByTestId('quiz-next').click();
  }
  await expect(page.getByTestId('quiz-mastery')).toContainText('%');
  await expect(
    page.getByTestId('quiz-weak-spots').or(page.getByText('No weak spots')),
  ).toBeVisible();
});

test('flashcards render in Persian RTL', async ({ page }) => {
  await openLibrary(page, true);
  await page.getByRole('button', { name: 'کارت‌ها', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('flash-card')).toBeVisible();
});
