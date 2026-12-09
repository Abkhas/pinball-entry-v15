// probe.mjs — load the game once and dump every console message plus the
// debug handle, so a silent module failure shows itself.
import { chromium } from 'playwright-core';

const CHROME = `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 960, height: 1280 } });
page.on('pageerror', (e) => console.log('PAGEERROR:', e.message));
page.on('console', (m) => console.log('CONSOLE', m.type(), ':', m.text().slice(0, 300)));
page.on('requestfailed', (r) => console.log('REQFAIL:', r.url(), r.failure()?.errorText));
await page.goto('http://localhost:8123/index.html', { waitUntil: 'load' });
await page.waitForTimeout(2000);
const probe = await page.evaluate(() => ({
  bluenote: typeof window.__bluenote,
  scoreLog: typeof window.__scoreLog,
  canvas: !!document.getElementById('game'),
}));
console.log('PROBE:', JSON.stringify(probe));
await browser.close();
