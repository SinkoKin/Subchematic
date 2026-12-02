import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
});
const page = await ctx.newPage();

for (const [name, url] of [
  ['psi', 'https://soundcloud.com/mehdi-kassori-895289668'],
  ['svg', 'https://soundcloud.com/ilyas-naim-852221500'],
]) {
  console.log(`\n=== ${name} ===`);
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  console.log('title:', await page.title());
  const links = await page.locator('a[href*="/' + (name === 'psi' ? 'mehdi-kassori-895289668' : 'ilyas-naim-852221500') + '/"]').evaluateAll((els) =>
    els.map((e) => ({ href: e.getAttribute('href'), text: (e.textContent || '').trim().slice(0, 80) }))
  );
  const uniq = new Map();
  for (const l of links) if (l.href && !uniq.has(l.href)) uniq.set(l.href, l.text);
  console.log([...uniq.entries()].slice(0, 30));
  const body = await page.locator('body').innerText();
  console.log(body.slice(0, 1500));
}

await browser.close();
