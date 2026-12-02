import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const out = (p) => path.resolve('public/media', p);
await fs.mkdir(path.resolve('public/media/sound'), { recursive: true });

async function webp(src, dest, width, { height, fit = 'inside', quality = 80, position = 'centre' } = {}) {
  const image = sharp(src, { failOn: 'none' }).rotate();
  if (width || height) {
    image.resize({ width, height, fit, position, withoutEnlargement: !height });
  }
  await image.webp({ quality, effort: 5 }).toFile(out(dest));
  const meta = await sharp(out(dest)).metadata();
  console.log(`${dest}  ${meta.width}x${meta.height}  ${Math.round((await fs.stat(out(dest))).size / 1024)}KB`);
}

async function jpg(src, dest, width, quality = 84) {
  const image = sharp(src, { failOn: 'none' }).rotate();
  if (width) image.resize({ width, withoutEnlargement: true });
  await image.jpeg({ quality, mozjpeg: true }).toFile(out(dest));
  const meta = await sharp(out(dest)).metadata();
  console.log(`${dest}  ${meta.width}x${meta.height}  ${Math.round((await fs.stat(out(dest))).size / 1024)}KB`);
}

const cap = (f) => path.resolve('research-assets/captured', f);
const raw = (f) => path.resolve('research-assets', f);

await webp(cap('ref-chatgpt-01.png'), 'programme/sub-001.webp', 1100, { quality: 88 });
await webp(cap('ig-recap-00.jpg'), 'archive/velasco-01.webp', 1800, { height: 1800, fit: 'cover' });
await webp(cap('ig-recap-01.jpg'), 'archive/velasco-02.webp', 1600, { height: 1600, fit: 'cover' });
await webp(cap('ig-velasco-00.jpg'), 'archive/velasco-poster.webp', 896, { quality: 88 });
await webp(cap('ig-launch-00.jpg'), 'archive/transmission-000.webp', 1254, { quality: 88 });
await webp(cap('ref-chatgpt-00.jpg'), 'brand/emblem-plate.webp', 1200, { height: 1200, fit: 'cover', quality: 82 });

await webp(raw('ig-sanes-post.jpg'), 'artists/sanes.webp', 640, { quality: 84 });
await webp(raw('ig-psi-avatar.jpg'), 'artists/psi.webp', 300, { height: 300, fit: 'cover', quality: 82 });
await webp(raw('svg-portrait.webp'), 'artists/svg-portrait.webp', 1080, { quality: 82 });
for (const n of ['01', '04', '05', '06', '07']) {
  await webp(raw(`svg-gallery-${n}.webp`), `artists/svg-${n}.webp`, 1000, { quality: 80 });
}

await webp(cap('ref-chatgpt-02.jpg'), 'merch/underground-white.webp', 1152, { quality: 86 });
await webp(cap('ref-chatgpt-03.jpg'), 'merch/underground-blue.webp', 1152, { quality: 86 });
await webp(raw('underground-shirt.png'), 'merch/underground-product.webp', 1300, { quality: 86 });
await webp(raw('underground-shirt.png'), 'merch/underground-detail.webp', 900, { height: 900, fit: 'cover', quality: 86 });

const soundArt = {
  'psi-moorish.jpg': 'https://i1.sndcdn.com/artworks-tobQXzfslB0EF5Vz-7CMkZA-t500x500.jpg',
  'psi-kala.jpg': 'https://i1.sndcdn.com/artworks-p3LWscBpMhSNBIbx-tCyq9Q-t500x500.jpg',
  'psi-covered.jpg': 'https://i1.sndcdn.com/artworks-LT1uyD6erAr80qEA-6zIVZw-t500x500.jpg',
  'psi-apophenia.jpg': 'https://i1.sndcdn.com/artworks-mhnqw4T2f4288iLR-heMdtQ-t500x500.jpg',
};
for (const [file, url] of Object.entries(soundArt)) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`artwork ${url} -> ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const tmp = out(`sound/${file}`);
  await fs.writeFile(tmp, buf);
  await webp(tmp, `sound/${file.replace('.jpg', '.webp')}`, 600, { quality: 88 });
  await fs.unlink(tmp);
}

console.log('done');
