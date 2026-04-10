import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, '..', 'public');

const assets = [
  // Images
  { url: 'https://cdn.bellavranic.com/isabella-headshot.png', dest: 'images/isabella-headshot.png' },
  { url: 'https://cdn.bellavranic.com/noem.jpeg', dest: 'images/noem.jpeg' },
  { url: 'https://cdn.bellavranic.com/farfetch.jpeg', dest: 'images/farfetch.jpeg' },
  { url: 'https://cdn.bellavranic.com/cleaning.jpeg', dest: 'images/cleaning.jpeg' },
  { url: 'https://cdn.bellavranic.com/Car.jpeg', dest: 'images/car.jpeg' },
  { url: 'https://cdn.bellavranic.com/black-mirror.jpeg', dest: 'images/black-mirror.jpeg' },
  { url: 'https://cdn.bellavranic.com/tonic.jpeg', dest: 'images/tonic.jpeg' },
  { url: 'https://cdn.bellavranic.com/starbucks.jpeg', dest: 'images/starbucks.jpeg' },
  { url: 'https://cdn.bellavranic.com/leadership.jpeg', dest: 'images/leadership.jpeg' },
  { url: 'https://bellavranic.com/ogimage.jpg', dest: 'seo/ogimage.jpg' },
  // Favicons
  { url: 'https://bellavranic.com/favicon.jpg', dest: 'seo/favicon.jpg' },
  { url: 'https://bellavranic.com/webclip.jpg', dest: 'seo/webclip.jpg' },
  // Fonts
  { url: 'https://bellavranic.com/_app/immutable/assets/PPNeueMontreal-Regular.C0RgVexg.woff2', dest: 'fonts/PPNeueMontreal-Regular.woff2' },
  { url: 'https://bellavranic.com/_app/immutable/assets/PPNeueMontreal-Medium.CCwdazGK.woff2', dest: 'fonts/PPNeueMontreal-Medium.woff2' },
];

async function download(asset) {
  const destPath = join(publicDir, asset.dest);
  const dir = dirname(destPath);
  if (!existsSync(dir)) await mkdir(dir, { recursive: true });

  try {
    const res = await fetch(asset.url);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${asset.url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(destPath, buf);
    console.log(`✓ ${asset.dest} (${(buf.length / 1024).toFixed(1)} KB)`);
  } catch (e) {
    console.error(`✗ ${asset.dest}: ${e.message}`);
  }
}

// Download 4 at a time
async function main() {
  console.log(`Downloading ${assets.length} assets...`);
  for (let i = 0; i < assets.length; i += 4) {
    await Promise.all(assets.slice(i, i + 4).map(download));
  }
  console.log('Done!');
}

main();
