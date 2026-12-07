import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const sharp = createRequire(new URL('../package.json', import.meta.url))('sharp');

export async function launchBrowser() {
  let playwright;
  if (process.env.PLAYWRIGHT_MODULE) {
    playwright = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE));
  } else {
    try { playwright = await import('playwright'); } catch {}
    const cache = process.env.npm_config_cache || (process.platform === 'win32'
      ? path.join(process.env.LOCALAPPDATA, 'npm-cache') : path.join(os.homedir(), '.npm'));
    for (const entry of await fs.readdir(path.join(cache, '_npx')).catch(() => [])) {
      if (playwright) break;
      const module = path.join(cache, '_npx', entry, 'node_modules/playwright/index.mjs');
      try { await fs.access(module); playwright = await import(pathToFileURL(module)); } catch {}
    }
  }
  if (!playwright) throw new Error('Prepare Playwright: npm exec --yes --package=playwright -- playwright --version');
  return playwright.chromium.launch(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH, headless: true }
    : { channel: 'chrome', headless: true });
}

export async function serveDist() {
  const dist = path.join(root, 'dist');
  await fs.access(path.join(dist, 'es/index.html'));
  const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const server = http.createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      let filename = path.resolve(dist, '.' + pathname);
      if (!filename.startsWith(dist + path.sep)) throw new Error('Invalid path');
      if ((await fs.stat(filename)).isDirectory()) filename = path.join(filename, 'index.html');
      response.writeHead(200, { 'Content-Type': mime[path.extname(filename)] || 'application/octet-stream' });
      response.end(await fs.readFile(filename));
    } catch { response.writeHead(404); response.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { base: `http://127.0.0.1:${server.address().port}`, close: () => new Promise(resolve => server.close(resolve)) };
}

export async function readyPage(page, url) {
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  if (!response?.ok()) throw new Error(`HTTP ${response?.status()}: ${url}`);
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
    await document.fonts.ready;
    await Promise.all([...document.images].map(async image => {
      try { await image.decode(); } catch {
        const rect = image.getBoundingClientRect();
        if (rect.width && rect.height && rect.top < innerHeight && rect.bottom > 0) {
          throw new Error(`Visible image failed to load: ${image.currentSrc || image.src}`);
        }
      }
    }));
    window.scrollTo(0, 0);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

// Move the proposed bottom edge to the nearest empty horizontal band above it.
// Element boxes protect whole headings, paragraphs, buttons and images; text
// ranges also protect unwrapped text on the external websites.
export async function safeCrop(page, target, clearance = 6) {
  return page.evaluate(({ target, clearance }) => {
    const boxes = [];
    const visible = element => {
      const style = getComputedStyle(element);
      return style.visibility !== 'hidden' && style.display !== 'none' && Number(style.opacity) !== 0;
    };
    const add = (rect, label) => {
      if (rect.width > 0 && rect.height > 0 && rect.right > 0 && rect.left < innerWidth && rect.bottom > 0) {
        boxes.push({ top: rect.top + scrollY, bottom: rect.bottom + scrollY, label });
      }
    };
    for (const element of document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,a,button,label,input,textarea,select,img,svg,video,canvas,summary')) {
      if (visible(element)) add(element.getBoundingClientRect(), `${element.tagName}: ${(element.textContent || element.getAttribute('alt') || '').trim().slice(0, 90)}`);
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let text; (text = walker.nextNode());) {
      if (!text.textContent.trim() || !visible(text.parentElement) || text.parentElement.closest('script,style,svg')) continue;
      const range = document.createRange();
      range.selectNodeContents(text);
      for (const rect of range.getClientRects()) add(rect, text.textContent.trim().slice(0, 90));
    }
    let height = Math.floor(target);
    for (;;) {
      const crossing = boxes.filter(box => box.top - clearance < height && box.bottom + clearance > height);
      if (!crossing.length) break;
      height = Math.floor(Math.min(...crossing.map(box => box.top)) - clearance);
    }
    if (height < 120) throw new Error(`No usable content gap above ${target}px`);
    const before = boxes.filter(box => box.bottom <= height).sort((a, b) => b.bottom - a.bottom)[0];
    const after = boxes.filter(box => box.top >= height).sort((a, b) => a.top - b.top)[0];
    return { target, height, clearance, crossing: 0, before, after };
  }, { target, clearance });
}

export async function captureInGap(page, width, height, scale = 2) {
  const crop = await safeCrop(page, height);
  const png = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width, height: crop.height }, animations: 'disabled' });
  // Keep the natural screenshot proportions and the required output ratio.
  // Extend only empty background after the measured safe edge; never recrop.
  const outputWidth = Math.round(width * scale);
  const outputHeight = Math.round(height * scale);
  const capturedHeight = Math.round(crop.height * scale);
  const image = sharp(png).resize(outputWidth, capturedHeight)
    .extend({ bottom: outputHeight - capturedHeight, extendWith: 'copy' });
  return { image, crop };
}

export async function saveWebp(input, filename, limit) {
  for (const quality of [84, 80, 76, 72, 68, 64]) {
    const buffer = await input.clone().webp({ quality, effort: 6 }).toBuffer();
    if (buffer.length < limit) {
      await fs.writeFile(filename, buffer);
      console.log(`${path.relative(root, filename)}: ${buffer.length} bytes`);
      return;
    }
  }
  throw new Error(`Image exceeds ${limit} bytes: ${filename}`);
}
