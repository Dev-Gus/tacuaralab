import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

// Originals stay outside the repository. Reuse the screenshot pipeline's Sharp
// dependency and asset directory without overwriting its legacy 16:9 captures.
const root = fileURLToPath(new URL('../', import.meta.url));
const loadDependency = createRequire(new URL('../package.json', import.meta.url));
const sharp = loadDependency('sharp');
const source = process.argv[2];
if (!source) throw new Error('Usage: node scripts/prepare-project-covers.mjs <screenshot-directory>');
const output = path.join(root, 'src/assets/project-covers');
await fs.mkdir(output, { recursive: true });

for (const name of ['barbero-maykol', 'cero-yuyo', 'tacuara-lab']) {
  const input = sharp(path.resolve(source, `${name}.png`));
  const { width, height } = await input.metadata();
  if (width !== 750 || height !== 1334) throw new Error(`Expected 750×1334: ${name}.png`);
  // Fit the full width; anchor at the very top (4:5 before resizing).
  const portrait = input.resize(720, 900, { fit: 'cover', position: 'top' });
  let buffer;
  for (const quality of [80, 78, 76, 74, 72]) {
    buffer = await portrait.clone().webp({ quality, effort: 6 }).toBuffer();
    if (buffer.length < 60000) break;
  }
  if (buffer.length >= 60000) throw new Error(`Cover exceeds 60 KB: ${name}`);
  const filename = path.join(output, `${name}-mobile.webp`);
  await fs.writeFile(filename, buffer);
  console.log(`${path.relative(root, filename)}: 720×900, ${buffer.length} bytes`);
}
