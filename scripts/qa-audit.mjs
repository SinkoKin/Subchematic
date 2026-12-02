import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = 'http://127.0.0.1:5173';
const out = 'qa';
await mkdir(out, { recursive: true });

const results = [];
const consoleErrors = [];

const browser = await chromium.launch();

async function audit(viewport, label, routes, shots = []) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`${label} ${page.url()} :: ${msg.text()}`);
  });
  page.on('pageerror', (error) => consoleErrors.push(`${label} ${page.url()} :: PAGEERROR ${error.message}`));

  for (const route of routes) {
    await page.goto(`${base}${route}?skipIntro=1`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(route === '/' ? 1800 : 900);
    const metrics = await page.evaluate(() => {
      const de = document.documentElement;
      const width = de.clientWidth;
      const overflowing = [...document.querySelectorAll('body *')]
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && (rect.right > width + 2 || rect.left < -2);
        })
        .slice(0, 5)
        .map((el) => `${el.tagName}.${String(el.className).slice(0, 60)}`);
      return {
        scrollWidth: de.scrollWidth,
        clientWidth: width,
        bodyHeight: document.body.scrollHeight,
        h1: document.querySelectorAll('h1').length,
        overflowing,
      };
    });
    results.push({ label, route, ...metrics });
    if (shots.includes(route)) {
      const name = route === '/' ? 'home' : route.replaceAll('/', '-').replace(/^-/, '');
      await page.screenshot({ path: `${out}/${name}-${label}.png`, fullPage: route === '/' ? true : false });
    }
  }

  await context.close();
}

const routes = [
  '/',
  '/programme',
  '/programme/velasco',
  '/sound',
  '/artists',
  '/artists/sanes',
  '/artists/psi',
  '/artists/svg',
  '/collective',
  '/archive',
  '/merch',
  '/contact',
  '/missing-page',
];

await audit({ width: 1440, height: 900 }, 'desktop', routes, routes);
await audit({ width: 834, height: 1112 }, 'tablet', routes, ['/', '/programme', '/archive', '/merch']);
await audit({ width: 390, height: 844 }, 'mobile', routes, ['/', '/programme', '/sound', '/artists', '/collective', '/archive', '/merch', '/contact']);

// Interaction checks
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto(`${base}/archive?skipIntro=1`, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(1200);
const firstEntry = page.locator('.archive-entry__media').first();
await firstEntry.click();
await page.waitForTimeout(700);
const lightboxOpen = await page.locator('.lightbox').isVisible();
await page.screenshot({ path: `${out}/lightbox-desktop.png` });
await page.keyboard.press('ArrowRight');
await page.waitForTimeout(300);
const lightboxIndex = await page.locator('.lightbox__top .mono').textContent();
await page.keyboard.press('Escape');
await page.waitForTimeout(500);
const lightboxClosed = !(await page.locator('.lightbox').isVisible().catch(() => false));

// Filters
await page.getByRole('button', { name: 'GATHERINGS' }).click();
await page.waitForTimeout(400);
const filteredCount = await page.locator('.archive-entry').count();
await page.screenshot({ path: `${out}/archive-filtered-desktop.png` });

// Mobile nav
const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mobile = await mobileContext.newPage();
await mobile.goto(`${base}/?skipIntro=1`, { waitUntil: 'domcontentloaded' });
await mobile.waitForTimeout(1200);
await mobile.getByRole('button', { name: /MENU/i }).click();
await mobile.waitForTimeout(800);
await mobile.screenshot({ path: `${out}/menu-mobile.png` });
const menuVisible = await mobile.locator('.menu').isVisible();
await mobile.keyboard.press('Escape');
await mobile.waitForTimeout(400);

// Sound player state
await page.goto(`${base}/sound?skipIntro=1`, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(6000);
const playerState = await page.evaluate(() => ({
  frame: !!document.querySelector('.player__frame'),
  buttonDisabled: document.querySelector('.player__play')?.hasAttribute('disabled'),
  playLabel: document.querySelector('.player__play-label')?.textContent?.trim(),
  error: document.querySelector('.player__error')?.textContent?.trim() ?? null,
}));

// Intro once per session
const introContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const introPage = await introContext.newPage();
await introPage.goto(base, { waitUntil: 'domcontentloaded' });
await introPage.waitForTimeout(1400);
const introVisible = await introPage.locator('.intro').isVisible();
await introPage.screenshot({ path: `${out}/intro-desktop.png` });
await introPage.waitForTimeout(4200);
const introGone = (await introPage.locator('.intro').count()) === 0;
const introSession = await introPage.evaluate(() => sessionStorage.getItem('subs-intro-seen'));

// Reduced motion
const reducedContext = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
});
const reducedPage = await reducedContext.newPage();
await reducedPage.goto(base, { waitUntil: 'domcontentloaded' });
await reducedPage.waitForTimeout(1000);
const reducedIntro = await reducedPage.locator('.intro').count();
await reducedPage.screenshot({ path: `${out}/home-reduced.png` });

console.log(
  JSON.stringify(
    {
      results,
      interactions: {
        lightboxOpen,
        lightboxIndex,
        lightboxClosed,
        filteredCount,
        menuVisible,
        playerState,
        introVisible,
        introGone,
        introSession,
        reducedIntro,
      },
      consoleErrors,
    },
    null,
    2,
  ),
);

await browser.close();
