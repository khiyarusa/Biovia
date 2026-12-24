import { chromium, type BrowserContext } from '@playwright/test';
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

const stage = process.env.STAGE ?? '40';
const outDir = `docs/screenshots/stage-${stage}`;
const perfDir = 'docs/perf';
mkdirSync(outDir, { recursive: true });
mkdirSync(perfDir, { recursive: true });

const BASE = 'http://127.0.0.1:4173';
const DEV = 'http://127.0.0.1:5174';
const onboarding = { version: 1, step: 0, completed: true };

async function seed(context: BrowserContext, settings: Record<string, unknown>) {
  await context.addInitScript(
    ([s, o]) => {
      localStorage.setItem('biovia:settings', JSON.stringify({ version: 1, data: s }));
      localStorage.setItem('biovia:onboarding', JSON.stringify(o));
    },
    [settings, onboarding],
  );
}

const servers: ChildProcess[] = [];
function startServer(args: string[]): ChildProcess {
  const child = spawn('npm', args, { stdio: 'ignore' });
  servers.push(child);
  return child;
}

function bundleMetrics() {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const p = join(dir, name);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  if (!existsSync('dist/assets')) return { entryJsKb: 0, lazyJsKb: 0, cssKb: 0 };
  const assets = walk('dist/assets');
  const js = assets.filter((f) => f.endsWith('.js'));
  const html = readFileSync('dist/index.html', 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="\/assets\/([^"]+\.js)"/g)].map(
    (m) => `dist/assets/${m[1]}`,
  );
  const entry = js.filter((f) => refs.includes(f));
  const lazy = js.filter((f) => !entry.includes(f));
  const gz = (files: string[]) => files.reduce((s, f) => s + gzipSync(readFileSync(f)).length, 0);
  const css = assets.filter((f) => f.endsWith('.css'));
  return {
    entryJsKb: Number((gz(entry) / 1024).toFixed(1)),
    lazyJsKb: Number((gz(lazy) / 1024).toFixed(1)),
    cssKb: Number((gz(css) / 1024).toFixed(1)),
  };
}

startServer(['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173']);
startServer(['run', 'dev', '--', '--host', '127.0.0.1', '--port', '5174']);
await new Promise((r) => setTimeout(r, 2200));

const browser = await chromium.launch({
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});

interface ShotSpec {
  name: string;
  url: string;
  lang?: 'en' | 'fa';
  theme?: 'light' | 'dark';
  quality?: string;
  viewport?: { width: number; height: number };
  reduceMotion?: boolean;
  postEffects?: boolean;
  act?: (page: import('@playwright/test').Page) => Promise<void>;
}

async function shoot(spec: ShotSpec) {
  const ctx = await browser.newContext({
    viewport: spec.viewport ?? { width: 1280, height: 900 },
  });
  if (!spec.url.startsWith(DEV)) {
    await seed(ctx, {
      language: spec.lang ?? 'en',
      theme: spec.theme ?? 'dark',
      quality: spec.quality ?? 'high',
      reduceMotion: spec.reduceMotion ?? false,
      ...(spec.postEffects === false ? { postEffects: false } : {}),
    });
  }
  const page = await ctx.newPage();
  try {
    await page.goto(spec.url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(spec.url.includes('/explore') ? 1500 : 400);
    if (spec.act) await spec.act(page);
    await page.screenshot({ path: `${outDir}/${spec.name}.png`, fullPage: true });
  } catch (err) {
    console.error(`shot failed: ${spec.name}`, err instanceof Error ? err.message : err);
    await page.screenshot({ path: `${outDir}/${spec.name}.png`, fullPage: true }).catch(() => {});
  } finally {
    await ctx.close();
  }
}

function exploreUrl(section: string, lang: 'en' | 'fa' = 'en') {
  const q = lang === 'fa' ? '?lang=fa' : '';
  const hash = section === 'body' ? '#/explore' : `#/explore/${section}`;
  return `${BASE}/${q}${hash}`;
}
function homeUrl(lang: 'en' | 'fa' = 'en') {
  return `${BASE}/${lang === 'fa' ? '?lang=fa' : ''}#/`;
}

async function measureScene(quality: string, postEffects = true) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await seed(ctx, {
    language: 'en',
    theme: 'dark',
    quality,
    ...(postEffects ? {} : { postEffects: false }),
  });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const start = Date.now();
  await page.goto(`${BASE}/#/explore`, { waitUntil: 'load' });
  const dcl = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] as
      PerformanceNavigationTiming | undefined;
    return nav ? Math.round(nav.domContentLoadedEventEnd) : null;
  });
  const wallMs = Date.now() - start;
  await page.waitForTimeout(3200);
  await page
    .getByRole('button', { name: 'More', exact: true })
    .click()
    .catch(() => {});
  const fps = (await page.evaluate(`new Promise((resolve) => {
    let frames = 0;
    const start = performance.now();
    function tick() {
      frames++;
      if (performance.now() - start >= 1200) {
        const ms = performance.now() - start;
        resolve(Number(((frames / ms) * 1000).toFixed(1)));
      } else requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })`)) as number;
  const diagnostics =
    (await page
      .getByTestId('perf-diagnostics')
      .textContent()
      .catch(() => '')) ?? '';
  const heapMb = await page.evaluate(() => {
    const perf = performance as Performance & { memory?: { usedJSHeapSize: number } };
    return perf.memory ? Number((perf.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1)) : null;
  });
  await ctx.close();
  return { quality, postEffects, cpuThrottle: 4, dclMs: dcl, wallMs, fps, heapMb, diagnostics };
}

try {
  const common: ShotSpec[] = [
    { name: 'home-en-dark', url: homeUrl('en'), lang: 'en', theme: 'dark' },
    { name: 'home-fa-light', url: homeUrl('fa'), lang: 'fa', theme: 'light' },
    {
      name: 'body-high-en',
      url: exploreUrl('body', 'en'),
      lang: 'en',
      theme: 'dark',
      quality: 'high',
    },
    {
      name: 'body-potato-fa',
      url: exploreUrl('body', 'fa'),
      lang: 'fa',
      theme: 'dark',
      quality: 'potato',
    },
  ];

  const stageExtras: Record<string, ShotSpec[]> = {
    '40': [
      { name: 'cell-en', url: exploreUrl('cell', 'en'), lang: 'en', theme: 'light' },
      { name: 'cell-fa', url: exploreUrl('cell', 'fa'), lang: 'fa', theme: 'light' },
      { name: 'dna-en', url: exploreUrl('dna', 'en'), lang: 'en', theme: 'light' },
      { name: 'dna-fa', url: exploreUrl('dna', 'fa'), lang: 'fa', theme: 'dark' },
      { name: 'genetics-en', url: exploreUrl('genetics', 'en'), lang: 'en', theme: 'light' },
      { name: 'physiology-en', url: exploreUrl('physiology', 'en'), lang: 'en', theme: 'light' },
      { name: 'ecology-en', url: exploreUrl('ecology', 'en'), lang: 'en', theme: 'light' },
      { name: 'evolution-en', url: exploreUrl('evolution', 'en'), lang: 'en', theme: 'dark' },
      { name: 'micro-en', url: exploreUrl('micro', 'en'), lang: 'en', theme: 'light' },
      { name: 'plants-en', url: exploreUrl('plants', 'en'), lang: 'en', theme: 'light' },
      { name: 'missions-en', url: `${BASE}/#/missions`, lang: 'en', theme: 'light' },
      { name: 'library-en', url: `${BASE}/#/library`, lang: 'en', theme: 'light' },
    ],
    '41': [
      { name: 'kit-en-light', url: `${DEV}/__kit`, lang: 'en', theme: 'light' },
      { name: 'kit-fa-dark', url: `${DEV}/__kit?lang=fa`, lang: 'fa', theme: 'dark' },
      { name: 'kit-fa-light', url: `${DEV}/__kit?lang=fa`, lang: 'fa', theme: 'light' },
      { name: 'kit-en-dark', url: `${DEV}/__kit`, lang: 'en', theme: 'dark' },
      {
        name: 'body-mobile-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'light',
        viewport: { width: 390, height: 844 },
      },
    ],
    '42': [
      {
        name: 'home-mobile-fa',
        url: homeUrl('fa'),
        lang: 'fa',
        theme: 'light',
        viewport: { width: 390, height: 844 },
      },
      {
        name: 'body-mobile-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'medium',
        viewport: { width: 390, height: 844 },
      },
      {
        name: 'body-desktop-light',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'light',
      },
    ],
    '43': [
      { name: 'loading-en', url: exploreUrl('body', 'en'), lang: 'en', theme: 'dark' },
      {
        name: 'reduced-motion-fa',
        url: homeUrl('fa'),
        lang: 'fa',
        theme: 'light',
        reduceMotion: true,
      },
    ],
    '45': [
      {
        name: 'body-ultra-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'ultra',
      },
      {
        name: 'body-low-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'light',
        quality: 'low',
      },
    ],
    '46': [
      { name: 'body-high-light-en', url: exploreUrl('body', 'en'), lang: 'en', theme: 'light' },
      {
        name: 'body-medium-fa',
        url: exploreUrl('body', 'fa'),
        lang: 'fa',
        theme: 'dark',
        quality: 'medium',
      },
    ],
    '47': [
      {
        name: 'body-post-off-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        postEffects: false,
      },
      {
        name: 'body-medium-fa',
        url: exploreUrl('body', 'fa'),
        lang: 'fa',
        theme: 'dark',
        quality: 'medium',
      },
    ],
    '49': [
      {
        name: 'body-ultra-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'ultra',
      },
      {
        name: 'body-layers-muscle-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'high',
        act: async (p) => {
          await p.getByRole('button', { name: 'More', exact: true }).click();
          await p.getByRole('button', { name: 'Muscle', exact: true }).click();
          await p.waitForTimeout(500);
        },
      },
      {
        name: 'body-high-fa',
        url: exploreUrl('body', 'fa'),
        lang: 'fa',
        theme: 'light',
        quality: 'high',
      },
    ],
    '50': [
      {
        name: 'organ-heart-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        act: async (p) =>
          p
            .getByRole('button', { name: 'Heart', exact: true })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organ-lungs-fa',
        url: exploreUrl('body', 'fa'),
        lang: 'fa',
        theme: 'dark',
        act: async (p) =>
          p
            .getByRole('button', { name: 'شش‌ها', exact: true })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organ-brain-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        act: async (p) =>
          p
            .getByRole('button', { name: 'Brain', exact: true })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organ-liver-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        act: async (p) =>
          p
            .getByRole('button', { name: 'Liver', exact: true })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organ-kidneys-fa',
        url: exploreUrl('body', 'fa'),
        lang: 'fa',
        theme: 'dark',
        act: async (p) =>
          p
            .getByRole('button', { name: 'کلیه‌ها', exact: true })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organ-heart-potato-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'potato',
        act: async (p) =>
          p
            .getByRole('button', { name: 'Heart', exact: true })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
    ],
    '51': [
      { name: 'tissue-en', url: exploreUrl('tissue', 'en'), lang: 'en', theme: 'light' },
      { name: 'tissue-fa', url: exploreUrl('tissue', 'fa'), lang: 'fa', theme: 'dark' },
      {
        name: 'tissue-muscle-en',
        url: exploreUrl('tissue', 'en'),
        lang: 'en',
        theme: 'dark',
        act: async (p) => p.getByRole('button', { name: 'Muscle tissue', exact: true }).click(),
      },
      {
        name: 'tissue-blood-fa',
        url: exploreUrl('tissue', 'fa'),
        lang: 'fa',
        theme: 'light',
        act: async (p) => p.getByRole('button', { name: 'بافت خون', exact: true }).click(),
      },
      {
        name: 'tissue-nerve-potato-en',
        url: exploreUrl('tissue', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'potato',
        act: async (p) => p.getByRole('button', { name: 'Nerve tissue', exact: true }).click(),
      },
    ],
    '52': [
      {
        name: 'cell-high-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
        quality: 'high',
      },
      {
        name: 'cell-potato-fa',
        url: exploreUrl('cell', 'fa'),
        lang: 'fa',
        theme: 'dark',
        quality: 'potato',
      },
      {
        name: 'cell-neuron-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
        quality: 'high',
        act: async (p) => p.getByRole('button', { name: 'Neuron', exact: true }).click(),
      },
      {
        name: 'cell-muscle-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
        quality: 'high',
        act: async (p) => p.getByRole('button', { name: 'Muscle cell', exact: true }).click(),
      },
      {
        name: 'cell-redblood-fa',
        url: exploreUrl('cell', 'fa'),
        lang: 'fa',
        theme: 'dark',
        quality: 'high',
        act: async (p) => p.getByRole('button', { name: 'گلبول قرمز', exact: true }).click(),
      },
      {
        name: 'cell-plant-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
        quality: 'high',
        act: async (p) => p.getByRole('button', { name: 'Plant cell', exact: true }).click(),
      },
    ],
    '53': [
      {
        name: 'organelle-mitochondria-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
        act: async (p) =>
          p
            .getByRole('button', { name: /Mitochondria/ })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organelle-nucleus-fa',
        url: exploreUrl('cell', 'fa'),
        lang: 'fa',
        theme: 'dark',
        act: async (p) =>
          p
            .getByRole('button', { name: /هسته/ })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organelle-golgi-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
        act: async (p) =>
          p
            .getByRole('button', { name: /Golgi/ })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organelle-lysosome-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
        act: async (p) =>
          p
            .getByRole('button', { name: /Lysosome/ })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'organelle-ribosome-fa',
        url: exploreUrl('cell', 'fa'),
        lang: 'fa',
        theme: 'dark',
        act: async (p) =>
          p
            .getByRole('button', { name: /ریبوزوم/ })
            .first()
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
    ],
    '54': [
      { name: 'dna-build-en', url: exploreUrl('dna', 'en'), lang: 'en', theme: 'light' },
      { name: 'dna-build-fa', url: exploreUrl('dna', 'fa'), lang: 'fa', theme: 'dark' },
      {
        name: 'dna-transcribe-en',
        url: exploreUrl('dna', 'en'),
        lang: 'en',
        theme: 'light',
        reduceMotion: true,
        act: async (p) => {
          await p.getByRole('tab', { name: 'Transcribe' }).click();
          await p.getByRole('button', { name: 'Run transcription' }).click();
          await p.waitForTimeout(300);
        },
      },
      {
        name: 'dna-translate-fa',
        url: exploreUrl('dna', 'fa'),
        lang: 'fa',
        theme: 'dark',
        reduceMotion: true,
        act: async (p) => {
          await p.getByRole('tab', { name: 'ترجمه', exact: true }).click();
          await p.getByRole('button', { name: 'نمایش کل زنجیره', exact: true }).click();
          await p.waitForTimeout(300);
        },
      },
      {
        name: 'dna-mutate-en',
        url: exploreUrl('dna', 'en'),
        lang: 'en',
        theme: 'light',
        act: async (p) => p.getByRole('tab', { name: 'Mutation lab' }).click(),
      },
      {
        name: 'dna-fold-fa',
        url: exploreUrl('dna', 'fa'),
        lang: 'fa',
        theme: 'dark',
        act: async (p) => p.getByRole('tab', { name: 'تاخوردگی پروتئین', exact: true }).click(),
      },
    ],
    '55': [
      { name: 'micro-en', url: exploreUrl('micro', 'en'), lang: 'en', theme: 'light' },
      { name: 'plants-fa', url: exploreUrl('plants', 'fa'), lang: 'fa', theme: 'dark' },
      { name: 'ecology-en', url: exploreUrl('ecology', 'en'), lang: 'en', theme: 'light' },
      { name: 'evolution-en', url: exploreUrl('evolution', 'en'), lang: 'en', theme: 'dark' },
    ],
    '56': [
      { name: 'physiology-en', url: exploreUrl('physiology', 'en'), lang: 'en', theme: 'light' },
      { name: 'physiology-fa', url: exploreUrl('physiology', 'fa'), lang: 'fa', theme: 'dark' },
    ],
    '66': [
      {
        name: 'after-explore-desktop-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'potato',
      },
      {
        name: 'after-explore-mobile-fa',
        url: exploreUrl('body', 'fa'),
        lang: 'fa',
        theme: 'light',
        quality: 'potato',
        viewport: { width: 390, height: 844 },
      },
      {
        name: 'after-cell-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
      },
      {
        name: 'after-dna-fa',
        url: exploreUrl('dna', 'fa'),
        lang: 'fa',
        theme: 'dark',
      },
    ],
    '65': [
      {
        name: 'mobile-home-en',
        url: homeUrl('en'),
        lang: 'en',
        theme: 'dark',
        viewport: { width: 390, height: 844 },
      },
      {
        name: 'mobile-body-fa',
        url: exploreUrl('body', 'fa'),
        lang: 'fa',
        theme: 'dark',
        quality: 'potato',
        viewport: { width: 390, height: 844 },
      },
      {
        name: 'mobile-cell-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
        viewport: { width: 390, height: 844 },
      },
      {
        name: 'mobile-tissue-fa',
        url: exploreUrl('tissue', 'fa'),
        lang: 'fa',
        theme: 'dark',
        viewport: { width: 390, height: 844 },
      },
      {
        name: 'tablet-dna-en',
        url: exploreUrl('dna', 'en'),
        lang: 'en',
        theme: 'light',
        viewport: { width: 768, height: 1024 },
      },
      {
        name: 'desktop-micro-fa',
        url: exploreUrl('micro', 'fa'),
        lang: 'fa',
        theme: 'dark',
        viewport: { width: 1440, height: 900 },
      },
    ],
    '64': [
      {
        name: 'zoom-frame-1-body-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'potato',
        act: async (p) =>
          p
            .getByRole('button', { name: 'Cell explorer', exact: true })
            .click({ timeout: 8000 })
            .catch(() => {}),
      },
      {
        name: 'zoom-frame-2-mid-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'potato',
        act: async (p) => p.waitForTimeout(80),
      },
      {
        name: 'zoom-frame-3-settled-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'dark',
        quality: 'potato',
        act: async (p) => p.waitForTimeout(520),
      },
      {
        name: 'zoom-dna-frame-fa',
        url: exploreUrl('dna', 'fa'),
        lang: 'fa',
        theme: 'dark',
        act: async (p) => p.waitForTimeout(120),
      },
    ],
    '60': [
      {
        name: 'journey-body-en',
        url: exploreUrl('body', 'en'),
        lang: 'en',
        theme: 'dark',
      },
      {
        name: 'journey-heart-fa',
        url: exploreUrl('body', 'fa'),
        lang: 'fa',
        theme: 'dark',
        act: async (p) => p.getByTestId('journey-next').click(),
      },
      {
        name: 'journey-cell-en',
        url: exploreUrl('cell', 'en'),
        lang: 'en',
        theme: 'light',
      },
      {
        name: 'journey-dna-fa',
        url: exploreUrl('dna', 'fa'),
        lang: 'fa',
        theme: 'dark',
      },
    ],
  };
  const defaultExtras: ShotSpec[] = [
    { name: 'cell-en', url: exploreUrl('cell', 'en'), lang: 'en', theme: 'light' },
    { name: 'dna-fa', url: exploreUrl('dna', 'fa'), lang: 'fa', theme: 'dark' },
  ];
  const shots = [...common, ...(stageExtras[stage] ?? defaultExtras)];
  for (const shot of shots) await shoot(shot);

  const perf = {
    stage,
    date: new Date().toISOString(),
    profile: 'Chromium headless SwiftShader WebGL + 4x CPU throttle (container lower bound)',
    bundle: bundleMetrics(),
    scenes: [
      await measureScene('high'),
      await measureScene('potato'),
      ...(stage === '47' ? [await measureScene('high', false)] : []),
    ],
  };
  writeFileSync(`${perfDir}/stage-${stage}.json`, JSON.stringify(perf, null, 2) + '\n');
  console.log(
    `v2 harness: ${shots.length} screenshots -> ${outDir}; perf -> ${perfDir}/stage-${stage}.json`,
  );
} finally {
  await browser.close();
  for (const s of servers) s.kill();
}
