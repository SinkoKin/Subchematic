import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const out = path.resolve('research-assets/captured');
await fs.mkdir(out, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1100 },
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
});
const page = await context.newPage();

async function grabImages(name, url, wait = 5000) {
  console.log(`\n=== ${name} ===`);
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(wait);
    const title = await page.title();
    console.log('title:', title);
    const imgs = await page.locator('img').evaluateAll((els) =>
      els.map((el) => ({
        src: el.currentSrc || el.src,
        alt: el.alt,
        w: el.naturalWidth,
        h: el.naturalHeight,
      }))
    );
    const seen = new Set();
    let i = 0;
    for (const img of imgs) {
      if (!img.src || img.src.startsWith('data:') || seen.has(img.src)) continue;
      seen.add(img.src);
      if (img.w < 200 || img.h < 200) continue;
      const ext = img.src.includes('.webp') ? 'webp' : img.src.includes('.png') ? 'png' : 'jpg';
      const file = path.join(out, `${name}-${String(i).padStart(2, '0')}.${ext}`);
      try {
        const res = await context.request.get(img.src, { timeout: 30000 });
        if (res.ok()) {
          const buf = await res.body();
          if (buf.length > 5000) {
            await fs.writeFile(file, buf);
            console.log('saved', path.basename(file), buf.length, img.w, img.h, img.alt.slice(0, 80));
            i++;
          }
        }
      } catch (e) {
        console.log('img failed', e.message.slice(0, 80));
      }
    }
    await page.screenshot({ path: path.join(out, `${name}-page.png`), fullPage: true });
    const html = await page.content();
    await fs.writeFile(path.join(out, `${name}.html`), html);
    console.log('page screenshot + html saved; images:', i);
  } catch (e) {
    console.log('ERROR', e.message.slice(0, 200));
  }
}

await grabImages('ref-chatgpt', 'https://subschematic.thankfulbull8.chatgpt.site/', 9000);
await grabImages('ig-recap', 'https://www.instagram.com/subschematic.collective/p/DfVCITCgtll/', 7000);
await grabImages('ig-velasco', 'https://www.instagram.com/subschematic.collective/p/DfFZV8nC-E_/', 7000);
await grabImages('ig-launch', 'https://www.instagram.com/subschematic.collective/p/DbohYusixmP/', 7000);
await grabImages('sc-dub', 'https://soundcloud.com/mehdi-kassori-895289668/the-dub-continuum', 6000);
await grabImages('sc-profile', 'https://soundcloud.com/mehdi-kassori-895289668', 6000);

await browser.close();
console.log('\nDONE');
