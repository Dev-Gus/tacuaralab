import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { root, sharp } from './screenshot-utils.mjs';

// Run after each build. Pass --indexable only for the intended production
// fixture; this expectation is deliberately independent of the build's gate.
const indexable = process.argv.includes('--indexable');
const dist = path.join(root, 'dist');
const socialImage = 'https://tacuaralab.com/og/tacuara-lab-og.png';
const read = filename => fs.readFile(path.join(dist, filename), 'utf8');
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(match => attrs(match[0]));
async function htmlFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const groups = await Promise.all(entries.map(entry => {
    const filename = path.join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(filename) : filename.endsWith('.html') ? [filename] : [];
  }));
  return groups.flat();
}
const pages = [...await htmlFiles(path.join(dist, 'es')), ...await htmlFiles(path.join(dist, 'en'))];
assert.equal(pages.length, 16, 'Expected 16 localized content pages');
const canonicals = [];
for (const filename of pages) {
  const html = await fs.readFile(filename, 'utf8');
  const relative = path.relative(dist, filename).replaceAll(path.sep, '/');
  const canonical = `https://tacuaralab.com/${relative.replace(/index\.html$/, '')}`;
  canonicals.push(canonical);
  const meta = tags(html, 'meta');
  const property = key => {
    const found = meta.filter(tag => (tag.property || tag.name) === key);
    assert.equal(found.length, 1, `${relative}: ${key} must occur once`);
    return found[0].content;
  };
  const links = tags(html, 'link');
  assert.deepEqual(links.filter(tag => tag.rel === 'canonical').map(tag => tag.href), [canonical]);
  assert.equal(property('og:url'), canonical);
  assert.equal(property('og:image'), socialImage);
  assert.equal(property('og:image:width'), '1200');
  assert.equal(property('og:image:height'), '630');
  assert.match(property('og:image:alt'), relative.startsWith('es/') ? /Marca de caña/ : /cane mark/);
  assert.equal(property('twitter:card'), 'summary_large_image');
  assert.equal(property('twitter:image'), socialImage);
  const robots = meta.filter(tag => tag.name === 'robots');
  assert.deepEqual(robots.map(tag => tag.content), indexable ? [] : ['noindex, nofollow']);
  const alternates = links.filter(tag => tag.rel === 'alternate' && tag.hreflang);
  assert.deepEqual(alternates.map(tag => tag.hreflang).sort(), ['en', 'es', 'x-default']);
  assert(alternates.every(tag => tag.href.startsWith('https://tacuaralab.com/')));
  assert.equal(alternates.find(tag => tag.hreflang === 'x-default').href, alternates.find(tag => tag.hreflang === 'es').href);
}
const expectedRobots = indexable
  ? 'User-agent: *\nAllow: /\nSitemap: https://tacuaralab.com/sitemap-index.xml'
  : 'User-agent: *\nDisallow: /';
assert.equal((await read('robots.txt')).trim(), expectedRobots);
const sitemapFiles = (await fs.readdir(dist)).filter(name => /^sitemap.*\.xml$/.test(name));
if (indexable) {
  assert(sitemapFiles.includes('sitemap-index.xml'));
  const sitemapIndex = await read('sitemap-index.xml');
  const locations = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.equal(locations.length, 1);
  assert.equal(locations[0], 'https://tacuaralab.com/sitemap-0.xml');
  const sitemap = await read('sitemap-0.xml');
  const urls = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => match[1]);
  assert.equal(urls.length, 16);
  assert.deepEqual(urls.map(url => url.match(/<loc>([^<]+)<\/loc>/)[1]).sort(), canonicals.sort());
  for (const url of urls) {
    const alternates = tags(url, 'xhtml:link');
    assert.deepEqual(alternates.map(tag => tag.hreflang).sort(), ['en', 'es', 'x-default']);
    assert(alternates.every(tag => tag.href.startsWith('https://tacuaralab.com/')));
  }
} else {
  assert.deepEqual(sitemapFiles, [], 'Non-production builds must not leave stale sitemaps');
}
assert.equal((await read('_redirects')).trim(), '/ /es/ 301');
assert.match(await read('_headers'), /https:\/\/:version\.:subdomain\.workers\.dev\/\*\s+X-Robots-Tag: noindex, nofollow/);
const missingPage = await read('404.html');
assert(tags(missingPage, 'meta').some(tag => tag.name === 'robots' && tag.content === 'noindex, nofollow'));
for (const icon of ['/favicon.svg', '/favicon-32.png', '/apple-touch-icon.png']) {
  assert(tags(missingPage, 'link').some(tag => tag.href === icon));
  await fs.access(path.join(dist, icon.slice(1)));
}
const socialFile = path.join(dist, 'og/tacuara-lab-og.png');
const socialMetadata = await sharp(socialFile).metadata();
assert.equal(socialMetadata.width, 1200);
assert.equal(socialMetadata.height, 630);
assert.equal(socialMetadata.format, 'png');
const socialBytes = (await fs.stat(socialFile)).size;
assert(socialBytes < 250000);
for (const name of ['tacuara-lab', 'cero-yuyo', 'barbero-maykol']) {
  const filename = path.join(root, `src/assets/project-covers/${name}-mobile.webp`);
  const image = await sharp(filename).metadata();
  assert.equal(image.width, 720);
  assert.equal(image.height, 900);
  assert.equal(image.format, 'webp');
  assert((await fs.stat(filename)).size < 60000);
}
console.log(JSON.stringify({ indexable, contentPages: 16, ogImagePages: '16/16', noindexPages: indexable ? '0/16' : '16/16', robots: indexable ? 'Allow' : 'Disallow', sitemapUrls: indexable ? 16 : 0, canonicalAndAlternates: '16/16 production domain', rootRedirect: 301, workersDevNoindex: true, favicon404: true, socialBytes }));
