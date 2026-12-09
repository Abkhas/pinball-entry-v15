// probe-left.mjs — launch, ride the rail, and trace the ball down the left
// side at 50ms sampling, to find where it escapes the table (x < 48).
import { chromium } from 'playwright-core';

const CHROME = `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 960, height: 1280 } });
page.on('pageerror', (e) => console.log('PAGEERROR:', e.message));
await page.goto('http://localhost:8123/index.html', { waitUntil: 'load' });
await page.waitForTimeout(800);
await page.keyboard.press('Enter');
await page.waitForTimeout(500);
await page.keyboard.down('Space');
await page.waitForTimeout(900);
await page.keyboard.up('Space');
for (let i = 0; i < 80; i++) {
  await page.waitForTimeout(50);
  const s = await page.evaluate(() => {
    const g = window.__bluenote;
    const b = g.balls[0];
    return b ? { x: Math.round(b.x), y: Math.round(b.y), vx: Math.round(b.vx), vy: Math.round(b.vy), phase: g.phase } : { phase: g.phase, balls: 0 };
  });
  console.log(`t+${(i + 1) * 50}ms:`, JSON.stringify(s));
  if (s.phase === 'bonus' || s.phase === 'gameover') break;
  if (s.x !== undefined && s.x < 40) { console.log('ESCAPED LEFT'); break; }
}
await browser.close();
