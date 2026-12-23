import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';

const tier = process.env.TIER ?? 'medium';
const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173'], {
  stdio: 'ignore',
});
await new Promise((r) => setTimeout(r, 1500));
const browser = await chromium.launch({
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.addInitScript((q) => {
  localStorage.setItem(
    'biovia:onboarding',
    JSON.stringify({ version: 1, step: 0, completed: true }),
  );
  localStorage.setItem(
    'biovia:settings',
    JSON.stringify({ version: 1, data: { theme: 'dark', quality: q } }),
  );
}, tier);
const cdp = await page.context().newCDPSession(page);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await page.goto('http://127.0.0.1:4173/#/explore', { waitUntil: 'load' });
await page.waitForTimeout(1800);
const result = (await page.evaluate(`new Promise((resolve) => {
  let frames = 0;
  const start = performance.now();
  function tick() {
    frames++;
    if (performance.now() - start >= 2000) {
      const ms = performance.now() - start;
      resolve({ frames, ms: Math.round(ms), fps: Number(((frames / ms) * 1000).toFixed(1)) });
    } else requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})`)) as { frames: number; ms: number; fps: number };
console.log(JSON.stringify({ tier, cpuThrottle: 4, ...result }));
await browser.close();
server.kill();
