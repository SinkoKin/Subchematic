import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = 'http://127.0.0.1:5173';
const out = 'qa/hero-fix';
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const results = {};

async function go(page, route) {
  await page.goto(`${base}${route}`, { waitUntil: 'commit', timeout: 60000 });
  await page.waitForSelector('.nav', { timeout: 60000 });
  await page.waitForTimeout(900);
}

async function pageAt(viewport) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !msg.text().includes('Permissions policy')) errors.push(msg.text());
  });
  return { context, page, errors };
}

for (const [label, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
]) {
  const { context, page, errors } = await pageAt(viewport);

  await go(page, '/?skipIntro=1');
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/home-${label}.png` });
  results[`home-${label}`] = await page.evaluate(() => {
    const wordmark = document.querySelector('.nav__wordmark');
    const title = document.querySelector('.hero__title');
    return {
      wordmark: wordmark?.getBoundingClientRect().toJSON(),
      title: title?.getBoundingClientRect().toJSON(),
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    };
  });

  await go(page, '/artists?skipIntro=1');
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/artists-${label}.png` });
  results[`artists-${label}`] = await page.evaluate(() => {
    const title = document.querySelector('.page-hero__title');
    const lines = [...document.querySelectorAll('.page-hero__title .line-inner')].map((line) => ({
      text: line.textContent?.trim(),
      width: Math.round(line.getBoundingClientRect().width),
      height: Math.round(line.getBoundingClientRect().height),
      scrollWidth: line.scrollWidth,
      fontSize: getComputedStyle(line).fontSize,
      lineHeight: getComputedStyle(line).lineHeight,
    }));
    return { titleWidth: title?.getBoundingClientRect().width, lines };
  });

  results[`errors-${label}`] = errors;
  await context.close();
}

// Contact CTA alignment
{
  const { context, page, errors } = await pageAt({ width: 1440, height: 900 });
  await go(page, '/contact?skipIntro=1');
  await page.waitForTimeout(100);
  await page.screenshot({ path: `${out}/contact-desktop.png` });
  results.contactCtas = await page.evaluate(() =>
    [...document.querySelectorAll('.contact-channel')].map((card) => {
      const cta = card.querySelector('.contact-channel__cta');
      const cardRect = card.getBoundingClientRect();
      const ctaRect = cta?.getBoundingClientRect();
      return {
        title: card.querySelector('h2')?.textContent,
        cardBottom: Math.round(cardRect.bottom),
        ctaBottom: ctaRect ? Math.round(ctaRect.bottom) : null,
        offset: ctaRect ? Math.round(cardRect.bottom - ctaRect.bottom) : null,
      };
    }),
  );
  results.contactErrors = errors;
  await context.close();
}

// Merch colorway sync
{
  const { context, page, errors } = await pageAt({ width: 1440, height: 900 });
  await go(page, '/merch?skipIntro=1');
  await page.waitForTimeout(100);
  const read = () =>
    page.evaluate(() => ({
      selected: document.querySelector('.merch-product__selected strong')?.textContent,
      stage: document.querySelector('.merch-product__stage img')?.getAttribute('src'),
      code: document.querySelector('.merch-product__code')?.textContent,
    }));
  const white = await read();
  await page.locator('.merch-thumb').nth(1).click();
  await page.waitForTimeout(400);
  const blue = await read();
  await page.screenshot({ path: `${out}/merch-desktop.png` });
  results.merch = { white, blue };
  results.merchErrors = errors;
  await context.close();
}

// Programme state
{
  const { context, page } = await pageAt({ width: 1440, height: 900 });
  await go(page, '/programme?skipIntro=1');
  results.programme = await page.evaluate(() => ({
    title: document.querySelector('.page-hero__title')?.textContent?.replace(/\s+/g, ' ').trim(),
    outro: document.querySelector('.programme-outro h2')?.textContent?.trim(),
    hasSub001: document.body.textContent?.includes('SUB.001') ?? false,
  }));
  await context.close();
}

console.log(JSON.stringify(results, null, 2));
await browser.close();
