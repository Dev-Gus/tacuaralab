import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { INDEXABLE } from './src/data/indexing.ts';
import { SITE_URL, absoluteUrl } from './src/data/site.ts';
import { projectSlugs } from './src/data/projectSlugs.ts';
import { languages, pageIds, pageUrl } from './src/lib/pages.ts';

// The same localized slugs drive both the page routes and sitemap alternates.
const pairs = [
  ...pageIds.map((page) => ({ es: pageUrl('es', page), en: pageUrl('en', page) })),
  ...Object.values(projectSlugs).map((slugs) => ({
    es: `${pageUrl('es', 'projects')}${slugs.es}/`,
    en: `${pageUrl('en', 'projects')}${slugs.en}/`,
  })),
];
const sitemapLinks = new Map(pairs.flatMap((paths) => {
  const links = [
    ...languages.map((lang) => ({ lang, url: absoluteUrl(paths[lang]) })),
    { lang: 'x-default', url: absoluteUrl(paths.es) },
  ];
  return languages.map((lang) => [absoluteUrl(paths[lang]), links]);
}));

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  integrations: INDEXABLE ? [sitemap({
    filter: (url) => sitemapLinks.has(url),
    serialize: (item) => ({ ...item, links: sitemapLinks.get(item.url) }),
  })] : [],
  vite: { plugins: [tailwindcss()] },
});
