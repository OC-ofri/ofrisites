/**
 * Draws the two link preview pictures: public/og-he.jpg and public/og-en.jpg
 * (1200 x 630, the picture WhatsApp, Facebook and others show beside a link).
 *
 * The headline and the line under it are read from the running page, so the
 * pictures always carry the page's own words, font and colors. Run it again
 * after one of those two lines changes:
 *
 *   npm run build && npx next start -p 3460     (in one terminal)
 *   node scripts/make-link-previews.mjs          (in another)
 *
 * It needs Playwright, which is not a dependency of the site:
 *   npm install --no-save playwright && npx playwright install chromium
 */
import { chromium } from 'playwright';

const SITE = process.env.SITE ?? 'http://localhost:3460';
const PAGES = { he: '/', en: '/en' };
const GOLD =
  'background:linear-gradient(180deg,#fdeea5 0%,#f0d27e 45%,#d8ad48 100%);' +
  '-webkit-background-clip:text;background-clip:text;color:transparent;';

const browser = await chromium.launch();
for (const [lang, path] of Object.entries(PAGES)) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(SITE + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate((gold) => {
    const headline = document.querySelector('h1').textContent;
    const sub = document.querySelector('h1 ~ p').textContent;
    const rtl = document.documentElement.dir === 'rtl';
    const card = document.createElement('div');
    card.dir = rtl ? 'rtl' : 'ltr';
    card.style.cssText =
      'position:fixed;inset:0;z-index:99999;width:1200px;height:630px;display:flex;flex-direction:column;' +
      'align-items:center;justify-content:center;color:#fff;font-family:var(--bot-font);' +
      'background:radial-gradient(120% 130% at 0% 100%,#1f2c66 0%,rgba(31,44,102,0.42) 36%,rgba(11,12,17,0) 70%),#0b0c11;';
    const part = (css, text = '') => {
      const el = document.createElement('div');
      el.style.cssText = css;
      el.textContent = text;
      return el;
    };
    const logo = part('position:absolute;top:44px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:9px');
    logo.dir = 'ltr';
    logo.append(
      part('font-family:var(--bot-logo-font);font-weight:700;font-size:40px;letter-spacing:0.08em;line-height:1;' + gold, 'OKAI'),
      part('width:46px;height:4px;border-radius:2px;background:#3554bd'),
    );
    card.append(
      logo,
      part(`margin-top:46px;padding-block:6px;font-weight:900;font-size:${rtl ? 124 : 116}px;line-height:1.1;letter-spacing:-0.01em;white-space:nowrap;` + gold, headline),
      part('width:120px;height:6px;border-radius:3px;background:#3554bd;margin-top:26px'),
      part('margin-top:30px;max-width:920px;font-size:34px;font-weight:500;line-height:1.5;text-align:center;text-wrap:balance', sub),
    );
    document.body.append(card);
  }, GOLD);
  await page.screenshot({ path: `public/og-${lang}.jpg`, type: 'jpeg', quality: 88 });
  await page.close();
  console.log(`public/og-${lang}.jpg written`);
}
await browser.close();
