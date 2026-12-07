import fs from 'node:fs/promises';
import path from 'node:path';
import { launchBrowser, serveDist, readyPage, captureInGap, saveWebp, root } from './screenshot-utils.mjs';

// Fresh browser renders only: no old cropped covers or supplied PNG inputs.
const server = await serveDist();
let browser;
try {
  browser = await launchBrowser();
  const output = path.join(root, 'src/assets/project-covers');
  await fs.mkdir(output, { recursive: true });
  for (const [name, url] of [
    ['tacuara-lab', `${server.base}/es/`],
    ['cero-yuyo', 'https://cero-yuyo.tacuaralab.workers.dev/'],
    ['barbero-maykol', 'https://barberomaykol.netlify.app/'],
  ]) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'es-UY', reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      await readyPage(page, url);
      const { image, crop } = await captureInGap(page, 390, 487.5, 720 / 390);
      await saveWebp(image, path.join(output, `${name}-mobile.webp`), 60000);
      console.log(JSON.stringify({ name, source: name === 'tacuara-lab' ? 'local dist /es/' : url, ...crop }));
    } finally { await context.close(); }
  }
} finally {
  if (browser) await browser.close();
  await server.close();
}
