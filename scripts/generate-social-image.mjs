import fs from 'node:fs/promises';
import path from 'node:path';
import { launchBrowser, root, sharp } from './screenshot-utils.mjs';

// Reuse the actual header mark and self-hosted font without a new dependency.
const layout = await fs.readFile(path.join(root, 'src/layouts/BaseLayout.astro'), 'utf8');
const mark = layout.match(/<svg class="shrink-0"[\s\S]*?<\/svg>/)?.[0];
if (!mark) throw new Error('Header cane mark not found');
const font = await fs.readFile(path.join(root, 'public/fonts/bricolage-grotesque-latin-800-normal.woff2'));
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head><style>
    @font-face { font-family: Bricolage; src: url(data:font/woff2;base64,${font.toString('base64')}); font-weight: 800; }
    * { box-sizing: border-box; }
    body { margin: 0; width: 1200px; height: 630px; background: #F6F4ED; color: #202B27; display: flex; flex-direction: column; justify-content: center; padding: 76px 88px; }
    .brand { display: flex; align-items: center; gap: 32px; }
    svg { width: 100px; height: 152px; flex-shrink: 0; }
    h1 { margin: 0; font: 800 112px/1.05 Bricolage; letter-spacing: -0.025em; white-space: nowrap; }
    p { margin: 58px 0 0; padding-top: 28px; border-top: 1px solid #CDD4CA; color: #58655D; font: 24px/1.5 ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace; }
  </style></head><body><div class="brand">${mark}<h1>Tacuara Lab</h1></div><p>Tacuarembó, Uruguay · tacuaralab.com</p></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png', animations: 'disabled' });
  const buffer = await sharp(png).png({ palette: true, colours: 128, compressionLevel: 9 }).toBuffer();
  const metadata = await sharp(buffer).metadata();
  if (metadata.width !== 1200 || metadata.height !== 630 || buffer.length >= 250000) throw new Error('Invalid social image dimensions or size');
  const output = path.join(root, 'public/og/tacuara-lab-og.png');
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, buffer);
  console.log(`${path.relative(root, output)}: 1200×630, ${buffer.length} bytes`);
} finally { await browser.close(); }
