import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const stage = process.env.STAGE ?? '00';
const outDir = `docs/screenshots/stage-${stage}`;
mkdirSync(outDir, { recursive: true });

const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173'], {
  stdio: 'ignore',
});
await new Promise((r) => setTimeout(r, 1500));

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${outDir}/home-placeholder-desktop.png`, fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4173/?lang=fa', { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${outDir}/home-placeholder-mobile.png`, fullPage: true });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://127.0.0.1:4173/?demo=error', { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${outDir}/error-boundary.png`, fullPage: true });
  console.log('Screenshots written to', outDir);
} finally {
  await browser.close();
  server.kill();
}
