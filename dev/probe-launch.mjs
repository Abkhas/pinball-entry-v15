// probe-launch.mjs — launch the ball and trace its trajectory, to find why a
// full launch falls back into the lane instead of orbiting the dome.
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
const before = await page.evaluate(() => {
  const g = window.__bluenote;
  return { charge: g.plunger.charge, charging: g.plunger.charging, ballReady: g.plunger.ballReady };
});
console.log('before release:', JSON.stringify(before));
await page.keyboard.up('Space');
for (let i = 0; i < 30; i++) {
  await page.waitForTimeout(100);
  const s = await page.evaluate(() => {
    const g = window.__bluenote;
    const b = g.balls[0];
    return b ? { x: Math.round(b.x), y: Math.round(b.y), vx: Math.round(b.vx), vy: Math.round(b.vy), rail: !!b.rail, ready: g.plunger.ballReady } : null;
  });
  console.log(`t+${(i + 1) * 100}ms:`, JSON.stringify(s));
  if (s && s.y > 1170) break;
}
await browser.close();
