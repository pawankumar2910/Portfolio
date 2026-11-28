// Web versions of the posters: a small WebP thumbnail for the grid and a larger WebP for the lightbox.
//   node scripts/posters.mjs "<folder of originals>"
// The originals are mapped to ids in src/data.js by file name (see MAP below).
import sharp from 'sharp';
import { mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SRC = process.argv[2];
if (!SRC) throw new Error('usage: node scripts/posters.mjs <folder>');
const OUT = 'public/media/posters';
mkdirSync(join(OUT, 'thumb'), { recursive: true });

const MAP = {
  'Black and White Modern Bag Instagram Post.png': 'modern-essential',
  'Black White and Gold Bold New Arrival Handbag Promotion Instagram Story.png': 'new-arrival',
  'Brown and Cream Modern Fashion Item Clothing Instagram Post.jpeg': 'essential-classics',
  'IMG_0053.JPG': 'leather-pump',
  'IMG_0176.JPG': 'new-collection-atcozy',
  'IMG_0278.JPG': 'handbag-collection',
  'IMG_0280.JPG': 'new-shop-now',
  'IMG_0282.JPG': 'love-for-elegance',
  'IMG_0341.JPG': 'style-on-the-go',
  'IMG_0343.JPG': 'new-collection',
  'IMG_0348.JPG': 'timeless-elegance',
  'IMG_0353.JPG': 'velvet-rouge',
  'IMG_0356.JPG': 'bellara',
  'IMG_0381.JPG': 'nocturne-majeste',
  'Untitled design.jpeg': 'editorial-campaign',
};

for (const [file, id] of Object.entries(MAP)) {
  const src = join(SRC, file);
  if (!existsSync(src)) { console.warn('missing', file); continue; }
  const img = () => sharp(src).rotate();
  await img().resize({ width: 560, withoutEnlargement: true }).webp({ quality: 72, effort: 6 }).toFile(join(OUT, 'thumb', `${id}.webp`));
  await img().resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(join(OUT, `${id}.webp`));
  const m = await img().metadata();
  console.log(id, m.width, m.height);
}
