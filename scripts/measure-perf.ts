import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';

const urlPath = process.env.PATHNAME ?? '/';
const cpu = Number(process.env.CPU_THROTTLE ?? '4');
const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173'], {
  stdio: 'ignore',
});
await new Promise((r) => setTimeout(r, 1500));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const cdp = await page.context().newCDPSession(page);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
const start = Date.now();
await page.goto(`http://127.0.0.1:4173${urlPath}`, { waitUntil: 'load' });
const interactive = await page.evaluate(() => {
  const nav = performance.getEntriesByType('navigation')[0] as
    PerformanceNavigationTiming | undefined;
  return nav ? Math.round(nav.domContentLoadedEventEnd) : null;
});
const wall = Date.now() - start;
console.log(
  JSON.stringify({
    path: urlPath,
    cpuThrottle: cpu,
    domContentLoadedMs: interactive,
    wallMs: wall,
  }),
);
await browser.close();
server.kill();
