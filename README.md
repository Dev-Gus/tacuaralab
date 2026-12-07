# Tacuara Lab

Static bilingual Astro + Tailwind portfolio with strict TypeScript, localized
case studies, Services/pricing and a WhatsApp-first contact page and form.

## Local development

Use Node **24.22.1** (see `.node-version`) and npm.

```sh
npm ci
npm run dev
```

```sh
npm run check
npm run build
npm run preview
```

`@emnapi/core` is explicitly installed for the WebAssembly runtime used by
Astro's checker on Windows.

After pricing or copy changes, run `npm ci` and `npm run build`; prepare the capture tool with `npm exec --yes --package=playwright -- playwright --version` (Google Chrome must be installed).
Run `node scripts/capture-case-study-screenshots.mjs` to regenerate the four mobile Home/Services screenshots (ES/EN) from the local build; set `CHROME_PATH` or `PLAYWRIGHT_MODULE` if needed. Captures are 390px wide at 2× density and end after the complete Home hero or first Services package, including its button.
Run `npm run build` again and review both languages before committing the updated WebP files in `src/assets/tacuara-lab/` and `src/assets/project-covers/`.

Run `node scripts/prepare-project-covers.mjs` for the three 720×900 portrait
WebP covers used by Home and Projects. It freshly renders Tacuara Lab from
`dist/es/`, Cero Yuyo from `https://cero-yuyo.tacuaralab.workers.dev/`, and
Barbero Maykol from `https://barberomaykol.netlify.app/`, at 390px mobile width.
Both capture scripts wait for fonts and images, measure text/element boxes at
the intended bottom edge, and move the crop to the nearest gap above it with
6px clearance. Portrait covers retain their proportions by extending the last
empty pixel row to 720×900; no text or button is cropped or stretched. They stay
below 60,000 bytes. No old cover or original PNG is used as input. Legacy 16:9
files remain untouched. Astro generates responsive 320/480/720w card images.

Run `node scripts/generate-social-image.mjs` to regenerate the language-neutral
1200×630 PNG at `public/og/tacuara-lab-og.png` (under 250,000 bytes). It reuses
the header cane mark and self-hosted wordmark font through Playwright/Sharp.
The shared head always uses the production-domain social image and canonical.

Indexing requires **both** `INDEXABLE=true` and `WORKERS_CI_BRANCH=main`.
Other builds stay noindex, block robots and omit sitemaps. Production builds
emit `/sitemap-index.xml` and its localized sitemap with ES/EN/x-default alternates.
This gate is in `src/data/indexing.ts`; it does not require editing source to enable.
After a build, run `node scripts/verify-seo-build.mjs` to verify preview indexing,
all 16 canonical/alternate/social tags, image dimensions, the redirect and 404
favicons. For a build made with `INDEXABLE=true` and `WORKERS_CI_BRANCH=main`,
pass `--indexable` instead to verify production indexing and all 16 sitemap URLs.

## Routes

- Spanish: `/es`, `/es/proyectos`, `/es/servicios`, `/es/sobre`, `/es/contacto`.
- English: `/en`, `/en/projects`, `/en/services`, `/en/about`, `/en/contact`.
- `/` redirects to `/es`. Astro emits an HTML redirect for local static previews;
  Cloudflare Workers static assets use `public/_redirects` for an HTTP 301.
- Every language link points to the matching page using `src/lib/pages.ts`.

## Cloudflare Workers static assets

- Root directory: repository root.
- Install dependencies: `npm ci`.
- Build command: **`npm run build`**.
- Deploy command: **`npx wrangler deploy`**.
- Build output directory: **`dist`**.
- Build environment: **`NODE_VERSION=24.22.1`**, also pinned in `.node-version`.
- Static output: no Cloudflare adapter, Worker script, or bindings required.

The root `wrangler.jsonc` configures the `tacuara-lab` Worker with compatibility
date `2026-11-17` and `assets.directory` set to `./dist`. It has no `main`
entry point: Cloudflare serves the static build directly. See the
[Workers static assets documentation](https://developers.cloudflare.com/workers/static-assets/).

`public/_redirects` is copied to `dist/_redirects`. Astro generates `dist/404.html`
from `src/pages/404.astro`; `assets.not_found_handling` is set to `404-page` so
unknown URLs return that page with HTTP 404.

Run the build command before deploying. For Git-connected Workers builds, select
`astro-rebuild` and use the build and deploy commands above.

## Design and scope

See `DESIGN.md` for the approved palette, self-hosted heading font, spacing scale
and shared styles. `PROJECT.md` records current status and remaining launch work.
