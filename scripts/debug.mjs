/**
 * Playwright debug sweep for the AdvanMind single-page site.
 *
 * Usage:  node scripts/debug.mjs  (preview/prod server must be running)
 * Env:    BASE_URL=http://127.0.0.1:4173/
 *
 * Produces: debug-output/report.json + full-page screenshots at 375/768/1280px
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const OUT = 'debug-output';
fs.mkdirSync(OUT, { recursive: true });

const report = {
  base: BASE,
  consoleIssues: [],
  pageErrors: [],
  networkIssues: [],
  checks: [],
  timings: null,
};

const check = (name, ok, detail = '') => {
  report.checks.push({ name, ok: Boolean(ok), detail });
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') {
    report.consoleIssues.push(`[${msg.type()}] ${msg.text()}`);
  }
});
page.on('pageerror', (err) => report.pageErrors.push(String(err)));
page.on('requestfailed', (req) => {
  report.networkIssues.push(`${req.method()} ${req.url()} → ${req.failure()?.errorText}`);
});
page.on('response', (res) => {
  if (res.status() >= 400) {
    report.networkIssues.push(`${res.request().method()} ${res.url()} → HTTP ${res.status()}`);
  }
});

await page.goto(BASE, { waitUntil: 'load', timeout: 30000 });

/* ------------------------------------------------------------------ */
/* 1. Document structure & SEO basics                                  */
/* ------------------------------------------------------------------ */
check('html[lang] is set', await page.getAttribute('html', 'lang'));
check('title mentions brand', (await page.title()).includes('AdvanMind'));
check('meta description present', await page.getAttribute('meta[name="description"]', 'content'));
check('single <h1>', (await page.locator('h1').count()) === 1);

const headingLevels = await page.$$eval('h1, h2, h3, h4, h5, h6', (els) =>
  els.map((el) => Number(el.tagName[1]))
);
const skips = [];
for (let i = 1; i < headingLevels.length; i += 1) {
  if (headingLevels[i] - headingLevels[i - 1] > 1) skips.push(`${headingLevels[i - 1]}→${headingLevels[i]}`);
}
check('heading levels never skip (+2)', skips.length === 0, skips.join(', ') || 'clean');

check('<header> landmark', (await page.locator('header').count()) >= 1);
check('<main> landmark', (await page.locator('main').count()) === 1);
check('<footer> landmark', (await page.locator('footer').count()) === 1);
check('nav has aria-label', await page.getAttribute('nav[aria-label]', 'aria-label'));
check('map iframe has title', (await page.getAttribute('iframe[title]', 'title')) !== null);
check('images all have alt (none expected)', (await page.locator('img:not([alt])').count()) === 0);

const ids = await page.$$eval('[id]', (els) => els.map((el) => el.id));
check('no duplicate element ids', ids.length === new Set(ids).size,
  [...ids.filter((id, i) => ids.indexOf(id) !== i)].join(', ') || 'all unique');

/* ------------------------------------------------------------------ */
/* 2. Brand-critical UI invariants                                     */
/* ------------------------------------------------------------------ */
const ctaBackgrounds = await page.$$eval(
  'a[href="#contact"], button[type="submit"]',
  (els) =>
    [...new Set(
      els
        .filter(
          (el) =>
            el.tagName === 'BUTTON' || el.textContent.trim() === '[Call to Action]'
        )
        .map((el) => getComputedStyle(el).backgroundColor)
    )]
);
check(
  `every primary CTA is brand red (${ctaBackgrounds.length} distinct)`,
  ctaBackgrounds.join() === 'rgb(198, 60, 68)',
  ctaBackgrounds.join(' | ')
);

const logoAnim = await page
  .locator('header nav a[href="#top"] > span:first-child')
  .evaluate((el) => getComputedStyle(el).animationName);
check('logo glow animation active', logoAnim.includes('pulse-glow'), logoAnim);

/* ------------------------------------------------------------------ */
/* 3. Responsive sweep 375 / 768 / 1280 (scroll first so reveals fire) */
/* ------------------------------------------------------------------ */
async function scrollThroughPage() {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = () => {
        y += 500;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) window.setTimeout(step, 70);
        else resolve();
      };
      step();
    });
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(450);
}

for (const [width, height, label] of [
  [375, 667, 'mobile-375'],
  [768, 1024, 'tablet-768'],
  [1280, 800, 'desktop-1280'],
]) {
  await page.setViewportSize({ width, height });
  await scrollThroughPage();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  check(`no horizontal overflow @ ${width}px`, overflow <= 0, `overflow: ${overflow}px`);

  const navVisible = await page.getByRole('navigation', { name: 'Primary' }).isVisible();
  check(`primary nav visible @ ${width}px`, navVisible);
  if (navVisible) await page.screenshot({ path: path.join(OUT, `${label}.png`), fullPage: true });
}

/* ------------------------------------------------------------------ */
/* 4. Mobile menu flow (at 375px)                                      */
/* ------------------------------------------------------------------ */
await page.setViewportSize({ width: 375, height: 667 });
const menuButton = page.locator('button[aria-controls="mobile-menu"]');
check('hamburger visible on mobile', await menuButton.isVisible());
await menuButton.click();
await page.waitForTimeout(350);
check('mobile menu opens', await page.locator('#mobile-menu').isVisible());
check('hamburger aria-expanded=true', (await menuButton.getAttribute('aria-expanded')) === 'true');
await page.locator('#mobile-menu a[href="#faq"]').click();
await page.waitForTimeout(450);
check('menu closes after link click', (await menuButton.getAttribute('aria-expanded')) === 'false');
await page.waitForTimeout(600);

/* ------------------------------------------------------------------ */
/* 5. FAQ accordion behaviour                                          */
/* ------------------------------------------------------------------ */
const faqButtons = page.locator('#faq h3 button');
check('six FAQ items', (await faqButtons.count()) === 6);
check('first FAQ open by default', (await faqButtons.nth(0).getAttribute('aria-expanded')) === 'true');
await faqButtons.nth(1).click();
await page.waitForTimeout(550);
check('clicking FAQ 2 opens it', (await faqButtons.nth(1).getAttribute('aria-expanded')) === 'true');
check('FAQ 1 auto-closes (single-open)', (await faqButtons.nth(0).getAttribute('aria-expanded')) === 'false');

/* ------------------------------------------------------------------ */
/* 6. Theme toggle + persistence                                       */
/* ------------------------------------------------------------------ */
const html = page.locator('html');
const startedDark = (await html.getAttribute('class'))?.includes('dark');
const themeButton = page.locator('header button[aria-label^="Switch to"]');
await themeButton.click();
const afterToggle = (await html.getAttribute('class'))?.includes('dark');
check('theme toggle flips .dark class', startedDark !== afterToggle);
check('choice persisted to localStorage', (await page.evaluate(() => localStorage.getItem('advanmind-theme'))) !== null);
await themeButton.click(); // restore
await page.waitForTimeout(200);

/* ------------------------------------------------------------------ */
/* 7. Contact form: validation → success                               */
/* ------------------------------------------------------------------ */
await page.locator('#contact').scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await page.locator('#contact form button[type="submit"]').click();
const alertCount = await page.locator('#contact [role="alert"]').count();
check('empty submit shows 4 field errors', alertCount === 4, `found ${alertCount}`);
check('focus moves to first invalid field', (await page.evaluate(() => document.activeElement?.id)) === 'contact-name');

await page.fill('#contact-name', 'Dr. Elena Vasquez');
await page.fill('#contact-email', 'elena.vasquez@meridianhealth.org');
await page.fill('#contact-message', 'We run a 14-clinic network and want to trial AI consultation.');
await page.check('#contact-consent');
await page.locator('#contact form button[type="submit"]').click();
await page.waitForSelector('text=Message received, Elena.', { timeout: 6000 });
check('success panel greets by first name', true);

/* ------------------------------------------------------------------ */
/* 8. Load timings                                                     */
/* ------------------------------------------------------------------ */
report.timings = await page.evaluate(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  return {
    domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
    loadEventMs: Math.round(nav.loadEventEnd),
  };
});

await browser.close();

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));

const failed = report.checks.filter((c) => !c.ok);
console.log(`\n=== Playwright debug sweep — ${report.checks.length - failed.length}/${report.checks.length} checks passed ===`);
failed.forEach((c) => console.log(`  ✗ ${c.name}${c.detail ? `  (${c.detail})` : ''}`));
console.log(`console issues: ${report.consoleIssues.length}`);
report.consoleIssues.slice(0, 5).forEach((m) => console.log(`  • ${m}`));
console.log(`page errors: ${report.pageErrors.length}`);
report.pageErrors.slice(0, 5).forEach((m) => console.log(`  • ${m}`));
console.log(`network issues: ${report.networkIssues.length}`);
report.networkIssues.slice(0, 8).forEach((m) => console.log(`  • ${m}`));
console.log(`timings: DCL ${report.timings.domContentLoadedMs}ms · load ${report.timings.loadEventMs}ms`);
console.log(`screenshots + report.json in ${OUT}/\n`);
process.exit(failed.length || report.pageErrors.length ? 1 : 0);
