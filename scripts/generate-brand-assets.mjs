import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const displayFont = await readFile(
  path.join(root, 'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'),
);
const monoFont = await readFile(
  path.join(root, 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'),
);

const display = displayFont.toString('base64');
const mono = monoFont.toString('base64');

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'Space Grotesk';
    src: url(data:font/woff2;base64,${display}) format('woff2');
    font-weight: 300 700;
  }
  @font-face {
    font-family: 'IBM Plex Mono';
    src: url(data:font/woff2;base64,${mono}) format('woff2');
    font-weight: 400;
  }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  body {
    background: #0A0A0A;
    color: #F0EFE9;
    font-family: 'Space Grotesk', sans-serif;
    position: relative;
    overflow: hidden;
  }
  .frame { position: absolute; inset: 28px; border: 1px solid rgba(240,239,233,.18); }
  .top {
    position: absolute; top: 52px; left: 64px; right: 64px;
    display: flex; justify-content: space-between; align-items: center;
    font-family: 'IBM Plex Mono'; font-size: 12px; letter-spacing: .16em; color: #888780;
    text-transform: uppercase;
  }
  .brand { display: inline-flex; align-items: baseline; font-weight: 600; font-size: 26px; letter-spacing: -.055em; color: #F0EFE9; line-height: .8; }
  .bars { display: inline-flex; align-items: flex-end; gap: 2px; width: 13px; margin: 0 1px; }
  .bars i { display: block; width: 3px; height: 19px; background: currentColor; }
  .bars i:last-child { height: 13px; background: #C6FF32; }
  sup { font-family: 'IBM Plex Mono'; font-size: 7px; margin-left: 4px; position: relative; top: -15px; letter-spacing: 0; }
  .main { position: absolute; left: 64px; right: 64px; bottom: 146px; }
  .eyebrow { font-family: 'IBM Plex Mono'; font-size: 12px; letter-spacing: .16em; color: #C6FF32; text-transform: uppercase; margin-bottom: 22px; }
  h1 { font-size: 104px; font-weight: 500; line-height: .84; letter-spacing: -.058em; text-transform: uppercase; }
  .rule { position: absolute; left: 64px; right: 64px; bottom: 112px; height: 1px; background: rgba(240,239,233,.2); }
  .rule::after { content: ''; position: absolute; left: 0; top: 0; width: 30%; height: 1px; background: #C6FF32; }
  .bottom {
    position: absolute; left: 64px; right: 64px; bottom: 48px;
    display: flex; justify-content: space-between; align-items: flex-end;
    font-family: 'IBM Plex Mono'; font-size: 11px; letter-spacing: .14em; color: #888780;
    text-transform: uppercase;
  }
  .emblem { position: absolute; right: 56px; top: 96px; width: 170px; height: 170px; opacity: .85; }
  .side { position: absolute; right: 46px; top: 50%; transform: translateY(-50%) rotate(180deg); writing-mode: vertical-rl; font-family: 'IBM Plex Mono'; font-size: 9px; letter-spacing: .2em; color: #888780; text-transform: uppercase; }
</style>
</head>
<body>
  <div class="frame"></div>
  <div class="top">
    <span class="brand">SUBSCHEMAT<span class="bars"><i></i><i></i></span>C<sup>®</sup></span>
    <span>TRANSMISSION 001 / MARRAKECH</span>
  </div>
  <svg class="emblem" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="94" stroke="#F0EFE9" stroke-opacity=".24" stroke-width=".8"/>
    <circle cx="100" cy="100" r="79" stroke="#F0EFE9" stroke-opacity=".12" stroke-width=".6"/>
    ${Array.from({ length: 8 })
      .map(
        (_, index) => `<g transform="rotate(${index * 45} 100 100)">
      <g stroke="#F0EFE9" stroke-width="1.6" stroke-linecap="square">
        <circle cx="100" cy="31" r="4.2" fill="#F0EFE9" stroke="none"/>
        <path d="M100 36v17M90.5 42.5h19M100 53l-6 12M100 53l6 12"/>
      </g>
    </g>`,
      )
      .join('')}
    <circle cx="100" cy="100" r="2.4" fill="#C6FF32"/>
  </svg>
  <div class="main">
    <div class="eyebrow">INDEPENDENT ELECTRONIC MUSIC COLLECTIVE</div>
    <h1>SOUND FOR THE<br/>SPACES BETWEEN.</h1>
  </div>
  <div class="rule"></div>
  <div class="bottom">
    <span>MARRAKECH, MOROCCO / 31.6295° N</span>
    <span>THE FREQUENCY SOCIETY</span>
  </div>
  <div class="side">SUBSCHEMATIC® — 2026</div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, 'public/og.png'), type: 'png' });
await browser.close();

await sharp(path.join(root, 'public/og.png'))
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(path.join(root, 'public/og.jpg'));

const svg = await readFile(path.join(root, 'public/favicon.svg'));
await sharp(svg, { density: 384 }).resize(180, 180).png().toFile(path.join(root, 'public/apple-touch-icon.png'));
await sharp(svg, { density: 384 }).resize(32, 32).png().toFile(path.join(root, 'public/favicon-32.png'));

console.log('Brand assets generated: og.jpg, og.png, apple-touch-icon.png, favicon-32.png');
