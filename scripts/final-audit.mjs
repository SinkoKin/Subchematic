import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';

const base = 'http://127.0.0.1:5173';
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

const browser = await chromium.launch();
const report = { routes: [], consoleErrors: [] };

for (const [label, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['tablet', { width: 834, height: 1112 }],
  ['mobile', { width: 390, height: 844 }],
]) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !msg.text().includes('Permissions policy')) {
      report.consoleErrors.push(`${label} ${page.url()} :: ${msg.text()}`);
    }
  });
  page.on('pageerror', (error) => report.consoleErrors.push(`${label} ${page.url()} :: ${error.message}`));

  for (const route of routes) {
    await page.goto(`${base}${route}?skipIntro=1`, { waitUntil: 'commit', timeout: 60000 });
    await page.waitForSelector('h1', { timeout: 60000 });
    await page.waitForTimeout(route === '/' ? 900 : 400);
    report.routes.push(
      await page.evaluate(
        (current) => {
          const de = document.documentElement;
          return {
            current,
            label: window.innerWidth,
            scrollWidth: de.scrollWidth,
            clientWidth: de.clientWidth,
            overflow: de.scrollWidth > de.clientWidth,
            h1: document.querySelectorAll('h1').length,
            title: document.title,
          };
        },
        `${label}${route}`,
      ),
    );
  }

  await context.close();
}

// Sound player
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${base}/sound?skipIntro=1`, { waitUntil: 'commit', timeout: 60000 });
  await page.waitForSelector('.player__play', { timeout: 60000 });
  await page.waitForTimeout(6000);
  report.player = await page.evaluate(() => ({
    frame: !!document.querySelector('.player__frame'),
    disabled: document.querySelector('.player__play')?.hasAttribute('disabled'),
    label: document.querySelector('.player__play-label')?.textContent?.trim(),
    error: document.querySelector('.player__error')?.textContent?.trim() ?? null,
  }));
  await context.close();
}

// Mobile intro
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'commit', timeout: 60000 });
  await page.waitForSelector('.intro', { timeout: 60000 });
  await page.waitForTimeout(1200);
  report.mobileIntro = await page.evaluate(() => {
    const wordmark = document.querySelector('.intro .wordmark');
    const rect = wordmark?.getBoundingClientRect();
    return {
      visible: !!wordmark,
      left: rect ? Math.round(rect.left) : null,
      right: rect ? Math.round(rect.right) : null,
      viewport: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
    };
  });
  await page.screenshot({ path: 'qa/hero-fix/intro-mobile.png' });
  await context.close();
}

await writeFile('qa/final-audit.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
