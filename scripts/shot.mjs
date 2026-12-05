import { chromium } from 'playwright';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const browser = await chromium.launch();

for (const [w, h, name, colorScheme] of [
  [1280, 850, 'hero-desktop', 'dark'],
  [375, 740, 'hero-mobile', 'dark'],
]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  // scroll through so IntersectionObserver reveals fire before capture
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = () => {
        y += 500;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) window.setTimeout(step, 60);
        else resolve();
      };
      step();
    });
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `debug-output/${name}.png`, fullPage: name.includes('mobile') });
  await ctx.close();
}
await browser.close();
console.log('screenshots saved');
