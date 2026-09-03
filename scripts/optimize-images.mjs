// चित्रकोट जलप्रपात — छवि अनुकूलन स्क्रिप्ट
// public/images/*.jpg को mozjpeg (progressive) के साथ पुनः-संपीड़ित करता है,
// EXIF orientation ठीक करता है और लंबे किनारे को target width तक सीमित करता है।
// उपयोग: node scripts/optimize-images.mjs   (या package.json script: optimize:images)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const imgDir = path.join(root, 'public', 'images');

// फ़ाइल नाम → लंबे किनारे की अधिकतम चौड़ाई (px)
const targetWidth = {
  'chitrakote-hero.jpg': 1920,
  'chitrakote-flow.jpg': 1800,
};
const DEFAULT_MAX = 1600;
const QUALITY = 82;

const files = fs.readdirSync(imgDir).filter((f) => f.toLowerCase().endsWith('.jpg') && !f.startsWith('.'));
if (files.length === 0) {
  console.log('optimize-images: कोई JPEG नहीं मिली');
  process.exit(0);
}

let totalBefore = 0;
let totalAfter = 0;
const report = [];

for (const file of files) {
  const src = path.join(imgDir, file);
  const max = targetWidth[file] ?? DEFAULT_MAX;
  const before = fs.statSync(src).size;
  totalBefore += before;
  const tmp = path.join(imgDir, `.tmp-${file}`);
  try {
    const img = sharp(src);
    const meta = await img.metadata();
    const longEdge = Math.max(meta.width || 0, meta.height || 0);
    const width = longEdge > max ? max : undefined;
    await img
      .rotate() // EXIF orientation के अनुसार घुमाएँ
      .resize({ width, withoutEnlargement: true })
      .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true, chromaSubsampling: '4:2:0' })
      .toFile(tmp);
    const after = fs.statSync(tmp).size;
    if (after < before) {
      fs.renameSync(tmp, src);
      totalAfter += after;
      report.push(`${file}: ${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB  (-${(100 - (after / before) * 100).toFixed(0)}%)`);
    } else {
      fs.unlinkSync(tmp);
      totalAfter += before;
      report.push(`${file}: ${(before / 1024).toFixed(0)}KB → (छोड़ा गया, पहले से इष्टतम)`);
    }
  } catch (err) {
    if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
    report.push(`${file}: त्रुटि — ${err.message}`);
  }
}

console.log(report.join('\n'));
const saved = ((1 - totalAfter / totalBefore) * 100).toFixed(1);
console.log(`कुल: ${(totalBefore / 1024 / 1024).toFixed(2)}MB → ${(totalAfter / 1024 / 1024).toFixed(2)}MB  (-${saved}%)`);
