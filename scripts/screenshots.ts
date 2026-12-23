import { chromium, type BrowserContext } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const stage = process.env.STAGE ?? '00';
const outDir = `docs/screenshots/stage-${stage}`;
mkdirSync(outDir, { recursive: true });

const loaded = { version: 1, step: 0, completed: true };
async function seed(context: BrowserContext, settings: Record<string, unknown>) {
  await context.addInitScript(
    ([s, o]) => {
      localStorage.setItem('biovia:settings', JSON.stringify({ version: 1, data: s }));
      localStorage.setItem('biovia:onboarding', JSON.stringify(o));
    },
    [settings, loaded],
  );
}

const preview = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173'], {
  stdio: 'ignore',
});
const dev = spawn('npm', ['run', 'dev', '--', '--host', '127.0.0.1', '--port', '5174'], {
  stdio: 'ignore',
});
await new Promise((r) => setTimeout(r, 1800));

const browser = await chromium.launch({
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});
try {
  if (stage === '00') {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
    await page.evaluate(() =>
      localStorage.setItem(
        'biovia:onboarding',
        JSON.stringify({ version: 1, step: 0, completed: true }),
      ),
    );
    await page.reload({ waitUntil: 'networkidle' });
    await page.screenshot({ path: `${outDir}/home-placeholder-desktop.png`, fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://127.0.0.1:4173/?lang=fa', { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${outDir}/home-placeholder-mobile.png`, fullPage: true });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('http://127.0.0.1:4173/?demo=error', { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${outDir}/error-boundary.png`, fullPage: true });
  } else if (stage === '04' || stage === '05') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'en', theme: 'dark', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(1600);
      await p.getByRole('button', { name: 'Heart', exact: true }).click();
      await p.waitForTimeout(600);
      await p.screenshot({ path: `${outDir}/explore-body-desktop-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'fa', theme: 'dark', quality: 'medium' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(1600);
      await p.getByRole('button', { name: 'قلب', exact: true }).click();
      await p.waitForTimeout(600);
      await p.screenshot({ path: `${outDir}/explore-body-fa.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'potato' });
      const p = await ctx.newPage();
      await p.addInitScript(() => {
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
      await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(600);
      await p.screenshot({ path: `${outDir}/fallback-2d.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'en', theme: 'dark', quality: 'potato' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(1400);
      await p.screenshot({ path: `${outDir}/adaptive-quality-potato.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '06' || stage === '07') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'en', theme: 'dark', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(1600);
      await p.getByRole('button', { name: 'Heart', exact: true }).first().click();
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${outDir}/explore-atlas-inspector-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'fa', theme: 'dark', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(1600);
      await p.getByRole('button', { name: 'استخوان‌بندی', exact: true }).click();
      await p.getByRole('button', { name: 'جمجمه', exact: true }).first().click();
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${outDir}/explore-atlas-skeleton-fa.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'medium' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(1600);
      await p.getByRole('button', { name: 'Breathing', exact: true }).click();
      await p.getByRole('button', { name: 'Lungs', exact: true }).first().click();
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${outDir}/system-filter-respiratory.png`, fullPage: true });
      await ctx.close();
    }
    if (stage === '07') {
      {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        await seed(ctx, { language: 'en', theme: 'dark', quality: 'potato' });
        const p = await ctx.newPage();
        await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
        await p.waitForTimeout(1200);
        await p.getByRole('button', { name: 'More', exact: true }).click({ force: true });
        await p.getByRole('button', { name: 'Heart Journey', exact: true }).click({ force: true });
        await p.waitForTimeout(900);
        await p.screenshot({ path: `${outDir}/tour-heart-en.png`, fullPage: true });
        await ctx.close();
      }
      {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        await seed(ctx, { language: 'en', theme: 'dark', quality: 'potato' });
        const p = await ctx.newPage();
        await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
        await p.waitForTimeout(1200);
        await p.getByRole('button', { name: 'More', exact: true }).click({ force: true });
        await p.getByRole('switch', { name: 'X-ray' }).click({ force: true });
        await p.locator('input[type=range]').first().fill('70');
        await p.waitForTimeout(700);
        await p.screenshot({ path: `${outDir}/explode-xray-en.png`, fullPage: true });
        await ctx.close();
      }
      {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        await seed(ctx, { language: 'fa', theme: 'dark', quality: 'potato' });
        const p = await ctx.newPage();
        await p.goto(`${base}/#/explore`, { waitUntil: 'networkidle' });
        await p.waitForTimeout(1200);
        await p.getByRole('button', { name: 'بیشتر', exact: true }).click({ force: true });
        await p.getByRole('button', { name: 'سفر گوارش', exact: true }).click({ force: true });
        await p.waitForTimeout(900);
        await p.screenshot({ path: `${outDir}/tour-digestion-fa.png`, fullPage: true });
        await ctx.close();
      }
    }
  } else if (stage === '08' || stage === '09') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/cell`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${outDir}/cell-explorer-animal-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'fa', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa#/explore/cell`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(500);
      await p.getByRole('button', { name: 'سلول گیاهی', exact: true }).click();
      await p
        .getByRole('button', { name: /کلروپلاست/ })
        .last()
        .click();
      await p.screenshot({ path: `${outDir}/cell-explorer-plant-fa.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/cell`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'Osmosis' }).click();
      await p.getByRole('slider', { name: 'Tonicity' }).fill('-0.8');
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${outDir}/cell-transport-osmosis-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/cell`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'Compare all three', exact: true }).click();
      await p.screenshot({ path: `${outDir}/cell-compare.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '10') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high', reduceMotion: true });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/dna`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${outDir}/dna-builder-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'fa', theme: 'dark', quality: 'high', reduceMotion: true });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa#/explore/dna`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'رونویسی' }).click();
      await p.getByRole('button', { name: 'اجرای رونویسی' }).click({ force: true });
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/dna-transcription-fa.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high', reduceMotion: true });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/dna`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'Translate' }).click();
      await p.getByRole('button', { name: 'Show full chain' }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/dna-translation-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'dark', quality: 'high', reduceMotion: true });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/dna`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'Translate' }).click();
      await p.getByText('Show all 64 codons').click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/dna-codon-table.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '11') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high', reduceMotion: true });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/dna`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'Mutation lab' }).click();
      await p.getByRole('button', { name: 'Deletion', exact: true }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/mutation-lab-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'fa', theme: 'dark', quality: 'high', reduceMotion: true });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa#/explore/dna`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'تاخوردگی پروتئین' }).click();
      await p.getByRole('button', { name: 'پخش انیمیشن تاخوردگی' }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/protein-fold-fa.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '12') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/genetics`, { waitUntil: 'networkidle' });
      await p.getByTestId('trait-pea-seed').getByRole('button').click();
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${outDir}/punnett-pea-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'fa', theme: 'dark', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa#/explore/genetics`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${outDir}/trait-library-fa.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/genetics`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'Breeding sim' }).click();
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${outDir}/breeding-sim-en.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '13') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/genetics`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'Pedigree builder' }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/pedigree-builder-en.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'fa', theme: 'dark', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa#/explore/genetics`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'سازندهٔ شجره‌نامه' }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/pedigree-builder-fa.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '14') {
    const base = 'http://127.0.0.1:4173';
    for (const [lang, theme, name] of [
      ['en', 'light', 'heart-lab-en.png'],
      ['fa', 'dark', 'heart-lab-fa.png'],
    ] as const) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: lang, theme, quality: 'high', reduceMotion: true });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/physiology`, {
        waitUntil: 'networkidle',
      });
      await p
        .getByRole('button', {
          name: lang === 'fa' ? 'دنبال کردن یک گلبول قرمز' : 'Follow a red blood cell',
        })
        .click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '15') {
    const base = 'http://127.0.0.1:4173';
    for (const [lang, theme, name] of [
      ['en', 'light', 'blood-explorer-en.png'],
      ['fa', 'dark', 'blood-pressure-fa.png'],
    ] as const) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/physiology`, {
        waitUntil: 'networkidle',
      });
      await p.getByRole('tab', { name: lang === 'fa' ? 'خون و فشار' : 'Blood & pressure' }).click();
      await p
        .getByRole('button', { name: lang === 'fa' ? 'باد کردن کاف' : 'Inflate cuff' })
        .click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '16') {
    const base = 'http://127.0.0.1:4173';
    for (const [lang, theme, name] of [
      ['en', 'dark', 'neuron-synapse-en.png'],
      ['fa', 'light', 'brain-atlas-fa.png'],
    ] as const) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high', reduceMotion: true });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/physiology`, {
        waitUntil: 'networkidle',
      });
      await p.getByRole('tab', { name: lang === 'fa' ? 'نورون و مغز' : 'Neuron & brain' }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '17') {
    const base = 'http://127.0.0.1:4173';
    for (const [lang, theme, name] of [
      ['en', 'light', 'reflex-arc-en.png'],
      ['fa', 'dark', 'senses-fa.png'],
    ] as const) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/physiology`, {
        waitUntil: 'networkidle',
      });
      await p
        .getByRole('tab', { name: lang === 'fa' ? 'بازتاب‌ها و حس‌ها' : 'Reflexes & senses' })
        .click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '18') {
    const base = 'http://127.0.0.1:4173';
    for (const [lang, theme, name] of [
      ['en', 'light', 'digestion-lab-en.png'],
      ['fa', 'dark', 'immune-lab-fa.png'],
    ] as const) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/physiology`, {
        waitUntil: 'networkidle',
      });
      await p
        .getByRole('tab', {
          name: lang === 'fa' ? 'گوارش، تنفس و ایمنی' : 'Digestion, breathing & immune',
        })
        .click();
      if (lang === 'fa') await p.getByRole('tab', { name: 'ایمنی', exact: true }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '19') {
    const base = 'http://127.0.0.1:4173';
    for (const [lang, theme, name] of [
      ['en', 'light', 'endocrine-loop-en.png'],
      ['fa', 'dark', 'homeostasis-fa.png'],
    ] as const) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/physiology`, {
        waitUntil: 'networkidle',
      });
      await p
        .getByRole('tab', {
          name: lang === 'fa' ? 'گوارش، تنفس و ایمنی' : 'Digestion, breathing & immune',
        })
        .click();
      await p
        .getByRole('tab', {
          name: lang === 'fa' ? 'غدد درون‌ریز و هومئوستاز' : 'Endocrine & homeostasis',
          exact: true,
        })
        .click();
      await p
        .getByRole('button', {
          name: lang === 'fa' ? 'شبیه‌سازی غذا (۲۴ دقیقه)' : 'Simulate meal (24 min)',
        })
        .click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '20' || stage === '21') {
    const base = 'http://127.0.0.1:4173';
    for (const [lang, theme, name] of [
      ['en', 'light', 'ecology-species-en.png'],
      ['fa', 'dark', 'ecology-populations-fa.png'],
    ] as const) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/ecology`, {
        waitUntil: 'networkidle',
      });
      if (lang === 'fa') await p.getByRole('tab', { name: 'جمعیت‌ها', exact: true }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '38' || stage === '39') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(250);
      await p.screenshot({ path: `${outDir}/first-run-fa.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'Creator corner', exact: true }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/about-v1.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1100 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'Help', exact: true }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/release-notes.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '36' || stage === '37') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'Settings', exact: true }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/a11y-settings.png`, fullPage: true });
      await ctx.close();
    }
    if (stage === '37') {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, {
        language: 'en',
        theme: 'light',
        quality: 'high',
        highContrast: true,
        largeText: true,
        colorblindSafe: true,
      });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/high-contrast.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/`, { waitUntil: 'networkidle' });
      await p.keyboard.press('Tab');
      await p.keyboard.press('Tab');
      await p.keyboard.press('Tab');
      await p.waitForTimeout(150);
      await p.screenshot({ path: `${outDir}/keyboard-focus.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 850 } });
      await seed(ctx, { language: 'en', theme: 'dark', quality: 'medium' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/body`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(1800);
      const diag = p.getByTestId('perf-diagnostics');
      if (await diag.isVisible()) await diag.click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/perf-diagnostics.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '34' || stage === '35') {
    const base = 'http://127.0.0.1:4173';
    for (const [lang, theme, name, query] of [
      ['fa', 'light', 'search-fa.png', 'قلب'],
      ['en', 'dark', 'search-en.png', 'heart'],
    ] as const) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/`, { waitUntil: 'networkidle' });
      await p.getByTestId('open-search').click();
      await p
        .getByLabel(
          lang === 'fa'
            ? 'جست‌وجوی اندام، اندامک، گونه، واژه و مأموریت'
            : 'Search parts, organelles, species, terms and missions',
        )
        .fill(query);
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'Glossary', exact: true }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/glossary.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '32' || stage === '33') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1100 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'Free lab', exact: true }).click();
      await p.getByTestId('spawn-animal-cell').click();
      await p.getByTestId('spawn-leaf').click();
      await p.getByTestId('spawn-bacterium').click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/free-lab.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'en', theme: 'dark', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'Free lab', exact: true }).click();
      await p.getByTestId('spawn-plant-cell').click();
      await p.getByTestId('spawn-chloroplast').click();
      await p.getByTestId('lab-save').click();
      await p.getByRole('button', { name: 'Gallery', exact: true }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/gallery.png`, fullPage: true });
      await ctx.close();
    }
    if (stage === '33') {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'fa', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'گوشهٔ سازنده', exact: true }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/creator-corner-fa.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '30' || stage === '31') {
    const base = 'http://127.0.0.1:4173';
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByTestId('quiz-start').click();
      await p.getByTestId('quiz-option-0').click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/quiz-feedback.png`, fullPage: true });
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'en', theme: 'dark', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByTestId('quiz-start').click();
      for (let i = 0; i < 5; i++) {
        await p.getByTestId('quiz-option-0').click();
        await p.getByTestId('quiz-next').click();
      }
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/quiz-results.png`, fullPage: true });
      await ctx.close();
    }
    if (stage === '31') {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'fa', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'کارت‌ها', exact: true }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/flashcards-fa.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '28' || stage === '29') {
    const base = 'http://127.0.0.1:4173';
    const openMissionsCtx = async (lang: 'en' | 'fa', theme: 'light' | 'dark') => {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/missions`, {
        waitUntil: 'networkidle',
      });
      return { ctx, p };
    };
    {
      const { ctx, p } = await openMissionsCtx('en', 'light');
      await p.waitForTimeout(250);
      await p.screenshot({ path: `${outDir}/missions-path.png`, fullPage: true });
      await ctx.close();
    }
    {
      const { ctx, p } = await openMissionsCtx('en', 'dark');
      await p.getByTestId('mission-card-curious-heart').getByRole('button').click();
      await p.getByRole('button', { name: /Select part/ }).click();
      await p.getByRole('button', { name: /Run activity/ }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/mission-active.png`, fullPage: true });
      await ctx.close();
    }
    {
      const { ctx, p } = await openMissionsCtx('fa', 'light');
      await p.getByTestId('mission-card-curious-heart').getByRole('button').click();
      await p.getByRole('button', { name: /انتخاب بخش/ }).click();
      await p.getByRole('button', { name: /اجرای فعالیت/ }).click();
      await p
        .getByRole('button', { name: /بازگشت به مسیر/ })
        .last()
        .click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/badges-fa.png`, fullPage: true });
      await ctx.close();
    }
  } else if (stage === '26' || stage === '27') {
    const base = 'http://127.0.0.1:4173';
    const shoot = async (
      lang: 'en' | 'fa',
      theme: 'light' | 'dark',
      name: string,
      tab?: string,
    ) => {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/plants`, {
        waitUntil: 'networkidle',
      });
      if (tab) await p.getByRole('tab', { name: tab, exact: true }).click();
      await p.waitForTimeout(250);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    };
    await shoot('en', 'light', 'photosynthesis-lab.png');
    await shoot('en', 'dark', 'stomata.png', 'Leaf & stomata');
    if (stage === '27') {
      await shoot('en', 'light', 'flower-pollination.png', 'Pollination');
      await shoot('fa', 'dark', 'seasons-fa.png', 'فصل‌ها');
    }
  } else if (stage === '24' || stage === '25') {
    const base = 'http://127.0.0.1:4173';
    const shoot = async (
      lang: 'en' | 'fa',
      theme: 'light' | 'dark',
      name: string,
      tab?: string,
    ) => {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/micro`, {
        waitUntil: 'networkidle',
      });
      if (tab) await p.getByRole('tab', { name: tab, exact: true }).click();
      await p.waitForTimeout(250);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    };
    await shoot('en', 'light', 'bacteria-colony.png');
    await shoot('en', 'dark', 'virus-cycle.png', 'Virus cycle');
    await shoot('en', 'light', 'resistance-sim.png', 'Antibiotic resistance');
    if (stage === '25') {
      await shoot('fa', 'dark', 'microbiome-fa.png', 'میکروبیوم روده');
    }
  } else if (stage === '22' || stage === '23') {
    const base = 'http://127.0.0.1:4173';
    const shoot = async ({
      lang,
      theme,
      name,
      tab,
      home = false,
    }: {
      lang: 'en' | 'fa';
      theme: 'light' | 'dark';
      name: string;
      tab?: string;
      home?: boolean;
    }) => {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: lang, theme, quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(
        home
          ? `${base}/${lang === 'fa' ? '?lang=fa' : ''}#/`
          : `${base}/${lang === 'fa' ? '?lang=fa' : ''}#/explore/evolution`,
        { waitUntil: 'networkidle' },
      );
      if (tab) await p.getByRole('tab', { name: tab, exact: true }).click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    };
    await shoot({ lang: 'en', theme: 'light', name: 'home-en.png', home: true });
    await shoot({ lang: 'fa', theme: 'light', name: 'home-fa.png', home: true });
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'en', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/explore/evolution`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'Run 15 generations' }).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/selection-sim.png`, fullPage: true });
      await ctx.close();
    }
    await shoot({ lang: 'en', theme: 'dark', name: 'tree-of-life.png', tab: 'Tree of life' });
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
      await seed(ctx, { language: 'fa', theme: 'light', quality: 'high' });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa#/explore/evolution`, { waitUntil: 'networkidle' });
      await p.getByRole('tab', { name: 'خط زمانی سنگواره‌ها', exact: true }).click();
      await p.getByRole('button', { name: 'نمایش جزئیات سنگواره' }).nth(1).click();
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${outDir}/fossil-timeline.png`, fullPage: true });
      await ctx.close();
    }
    await shoot({ lang: 'fa', theme: 'dark', name: 'common-ancestor-fa.png', tab: 'درخت زندگی' });
  } else {
    const base = 'http://127.0.0.1:4173';
    // home fa light
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'fa', theme: 'light' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/`, { waitUntil: 'networkidle' });
      await p.screenshot({ path: `${outDir}/home-fa-light.png`, fullPage: true });
      await ctx.close();
    }
    // home en dark
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'en', theme: 'dark' });
      const p = await ctx.newPage();
      await p.goto(`${base}/`, { waitUntil: 'networkidle' });
      await p.screenshot({ path: `${outDir}/home-en-dark.png`, fullPage: true });
      await ctx.close();
    }
    // onboarding step2 fa
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await ctx.addInitScript(() => {
        localStorage.setItem(
          'biovia:settings',
          JSON.stringify({ version: 1, data: { language: 'fa', theme: 'light' } }),
        );
        localStorage.removeItem('biovia:onboarding');
      });
      const p = await ctx.newPage();
      await p.goto(`${base}/?lang=fa`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: /بعدی/ }).click();
      await p.screenshot({ path: `${outDir}/onboarding-step2-fa.png`, fullPage: true });
      await ctx.close();
    }
    // settings rtl
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await seed(ctx, { language: 'fa', theme: 'light' });
      const p = await ctx.newPage();
      await p.goto(`${base}/#/library`, { waitUntil: 'networkidle' });
      await p.getByRole('button', { name: 'تنظیمات' }).click();
      await p.screenshot({ path: `${outDir}/settings-rtl.png`, fullPage: true });
      await ctx.close();
    }
    // kit gallery (dev route)
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const p = await ctx.newPage();
      await p.goto('http://127.0.0.1:5174/__kit', { waitUntil: 'networkidle' });
      await p.screenshot({ path: `${outDir}/kit-gallery.png`, fullPage: true });
      await ctx.close();
    }
  }
  console.log('Screenshots written to', outDir);
} finally {
  await browser.close();
  preview.kill();
  dev.kill();
}
