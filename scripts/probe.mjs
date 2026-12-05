import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 375, height: 667 } });
await page.goto(process.env.BASE_URL || 'http://127.0.0.1:4173/', { waitUntil: 'load' });

await page.evaluate(async () => {
  await new Promise((resolve) => {
    let y = 0;
    const step = () => {
      y += 500;
      window.scrollTo(0, y);
      if (y < document.body.scrollHeight) window.setTimeout(step, 50);
      else resolve();
    };
    step();
  });
});
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);

const offenders = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const out = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 || r.left < -1) {
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed') return; // ignore fixed layers
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: String(el.className).slice(0, 110),
        left: Math.round(r.left),
        right: Math.round(r.right),
        width: Math.round(r.width),
        text: (el.textContent || '').trim().slice(0, 40),
      });
    }
  });
  return { vw, scrollWidth: document.documentElement.scrollWidth, out: out.slice(0, 15) };
});
console.log(JSON.stringify(offenders, null, 2));

const ctaProbe = await page.evaluate(() =>
  [...document.querySelectorAll('a[href="#contact"], button[type="submit"]')].map((el) => ({
    text: el.textContent.trim().slice(0, 24),
    cls: String(el.className).slice(0, 80),
    bg: getComputedStyle(el).backgroundColor,
    visible: el.offsetParent !== null || getComputedStyle(el).position === 'fixed',
  }))
);
console.log(JSON.stringify(ctaProbe, null, 2));

await browser.close();
