import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = 'http://127.0.0.1:5173';
const out = 'qa/visual';
await mkdir(out, { recursive: true });

const browser = await chromium.launch();

async function warm(page) {
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const step = Math.round(window.innerHeight * 0.6);
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y);
      await sleep(90);
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await sleep(600);
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
}

async function shot(page, name) {
  await page.screenshot({ path: `${out}/${name}.png` });
}

async function section(page, selector, name) {
  const element = page.locator(selector).first();
  await element.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await shot(page, name);
}

async function run(viewport, label) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !msg.text().includes('Outdated Optimize Dep')) errors.push(msg.text());
  });

  await page.goto(`${base}/?skipIntro=1`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1600);
  await shot(page, `home-hero-${label}`);

  const measurements = await page.evaluate(() => {
    const rects = {};
    for (const sel of ['.hero', '.programme-home', '.sound-home', '.artists-home', '.collective-home', '.archive-strip', '.merch-home', '.footer']) {
      const el = document.querySelector(sel);
      rects[sel] = el ? Math.round(el.getBoundingClientRect().height) : null;
    }
    return { rects, width: innerWidth, height: innerHeight };
  });

  await warm(page);
  await page.screenshot({ path: `${out}/home-full-${label}.png`, fullPage: true });

  for (const [selector, name] of [
    ['.programme-home', 'home-programme'],
    ['.sound-home', 'home-sound'],
    ['.artists-home', 'home-artists'],
    ['.collective-home', 'home-collective'],
    ['.archive-strip', 'home-archive'],
    ['.merch-home', 'home-merch'],
    ['.footer', 'home-footer'],
  ]) {
    await section(page, selector, `${name}-${label}`);
  }

  const imageAudit = await page.evaluate(() =>
    [...document.images].map((img) => ({
      src: img.getAttribute('src'),
      complete: img.complete,
      width: img.naturalWidth,
      alt: img.alt?.slice(0, 40),
    })),
  );

  console.log(JSON.stringify({ label, measurements, errors, images: imageAudit.filter((image) => !image.complete || image.width === 0) }, null, 2));

  if (label === 'desktop') {
    const pages = [
      ['/programme', 'programme'],
      ['/programme/velasco', 'velasco'],
      ['/sound', 'sound'],
      ['/artists', 'artists'],
      ['/artists/psi', 'artist-psi'],
      ['/collective', 'collective'],
      ['/archive', 'archive'],
      ['/merch', 'merch'],
      ['/contact', 'contact'],
      ['/missing-page', '404'],
    ];

    for (const [route, name] of pages) {
      await page.goto(`${base}${route}?skipIntro=1`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1400);
      await shot(page, `${name}-top`);
      await warm(page);
      await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(400);
    }

    // Page-specific sections
    await page.goto(`${base}/archive?skipIntro=1`, { waitUntil: 'domcontentloaded' });
    await warm(page);
    await section(page, '.archive-grid', 'archive-grid');
    await page.goto(`${base}/merch?skipIntro=1`, { waitUntil: 'domcontentloaded' });
    await warm(page);
    await section(page, '.merch-product', 'merch-product');
    await page.goto(`${base}/artists?skipIntro=1`, { waitUntil: 'domcontentloaded' });
    await warm(page);
    await section(page, '.artist-profile', 'artists-profile');
    await page.goto(`${base}/collective?skipIntro=1`, { waitUntil: 'domcontentloaded' });
    await warm(page);
    await section(page, '.collective-manifesto', 'collective-manifesto');
    await section(page, '.collective-outro', 'collective-outro');
  }

  await context.close();
}

await run({ width: 1440, height: 900 }, 'desktop');
await run({ width: 390, height: 844 }, 'mobile');

await browser.close();
