import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'icons');
fs.mkdirSync(outDir, { recursive: true });

const svg = fs.readFileSync(path.join(root, 'public', 'favicon.svg'));
const deep = { r: 12, g: 57, b: 52, alpha: 1 };

await sharp(svg).resize(192, 192).png().toFile(path.join(outDir, 'icon-192.png'));
await sharp(svg).resize(512, 512).png().toFile(path.join(outDir, 'icon-512.png'));

const inner = await sharp(svg).resize(300, 300).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: deep } })
  .composite([{ input: inner, gravity: 'center' }])
  .png()
  .toFile(path.join(outDir, 'maskable-512.png'));

console.log('PWA icons written to public/icons/');
