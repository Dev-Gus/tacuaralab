import fs from 'node:fs/promises';
import path from 'node:path';
import { launchBrowser, serveDist, readyPage, captureInGap, saveWebp, root } from './screenshot-utils.mjs';

// Run after npm ci && npm run build. Project cards now have their own script.
const server = await serveDist();
let browser;
try {
  browser = await launchBrowser();
  const assets = path.join(root, 'src/assets/tacuara-lab');
  await fs.mkdir(assets, { recursive: true });
  for (const lang of ['es', 'en']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: lang === 'es' ? 'es-UY' : 'en-US', reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      for (const [name, route] of [['home', `/${lang}/`], ['services', lang === 'es' ? '/es/servicios/' : '/en/services/']]) {
        await readyPage(page, server.base + route);
        // Include the entire benefits cane on Home and the complete first
        // package (including its button) on Services. No partial cards/artwork.
        const boundary = await page.locator(name === 'home' ? '.home-hero' : '.service-package').first().boundingBox();
        if (!boundary) throw new Error(`Capture boundary missing: ${route}`);
        const target = Math.ceil(boundary.y + boundary.height + (name === 'services' ? 12 : 0));
        await page.setViewportSize({ width: 390, height: Math.max(844, target) });
        const { image, crop } = await captureInGap(page, 390, target);
        await saveWebp(image, path.join(assets, `tacuara-lab-${name}-${lang}.webp`), 140000);
        console.log(JSON.stringify({ name: `${name}-${lang}`, ...crop }));
      }
    } finally { await context.close(); }
  }
} finally {
  if (browser) await browser.close();
  await server.close();
}
