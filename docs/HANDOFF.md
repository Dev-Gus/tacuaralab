# Tacuara Lab handoff

Start with [PROJECT.md](../PROJECT.md), then [AGENTS.md](../AGENTS.md). PROJECT.md holds status/decisions; AGENTS.md governs every task. This guide uses only repo evidence/history and the owner's instructions in this thread, reviewed 2026-12-11. `UNVERIFIED` is intentional, not permission to guess.

## Safe start

Before anything else, in the repository root:

```powershell
git remote -v
git branch -a
git status
```

Expected origin `https://github.com/Dev-Gus/tacuaralab`, current branch `astro-rebuild`, clean tree. Stop if a condition fails. Never switch to/modify main to repair a mismatch. Remote-tracking refs are local snapshots; “up to date” does not prove remote/deployment state. Initial refs are in PROJECT.md; no fetch was performed for this handoff.

## Run, build and check

Use **Node 24.22.1**, pinned in `.node-version` and documented for Cloudflare. Engine range is `>=22.23.4`; satisfying it does not establish equivalence to the tested deployment version. Historical npm: 11.19.1. The handoff environment reports Node 26.13.1 / npm 11.6.1; no app checks were run on that pair for this documentation task.

```powershell
npm ci
npm run dev
```

For build verification and local audits:

```powershell
npm run check
npm run build
node scripts/verify-seo-build.mjs
npm run preview -- --host 127.0.0.1 --port 4321
```

Read the server's printed URL; when port 4321 is available, use `http://127.0.0.1:4321/es/` and `/en/`. Stop the server afterward. Use the built preview for audits, not the development server. Never use `npx wrangler deploy` as a local check: it publishes the configured Worker.

`npm ci` uses the committed lockfile. `@emnapi/core` is explicitly installed for the Windows checker runtime. Do not remove optional emnapi lock entries: previous Status records that removing them broke clean installs. Avoid incidental dependency/lockfile changes.

There is **no npm test script or committed general browser/Lighthouse runner** identified. Available automated checks are Astro check, build and the SEO verifier. Historical browser/form/overflow audits are reports, not a reusable checked-in suite.

### Indexing fixtures

`src/data/indexing.ts` requires exact strings `INDEXABLE=true` AND `WORKERS_CI_BRANCH=main`. These are build-time values. To check all modes locally in PowerShell without switching branches:

```powershell
$handoffOriginalIndexable = $env:INDEXABLE
$handoffOriginalBranch = $env:WORKERS_CI_BRANCH
try {
    Remove-Item Env:INDEXABLE -ErrorAction SilentlyContinue
    Remove-Item Env:WORKERS_CI_BRANCH -ErrorAction SilentlyContinue
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Default build failed' }
    node scripts/verify-seo-build.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Default SEO check failed' }

    $env:INDEXABLE = 'true'
    $env:WORKERS_CI_BRANCH = 'main'
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Production fixture failed' }
    node scripts/verify-seo-build.mjs --indexable
    if ($LASTEXITCODE -ne 0) { throw 'Production SEO check failed' }

    $env:WORKERS_CI_BRANCH = 'astro-rebuild'
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Preview branch fixture failed' }
    node scripts/verify-seo-build.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Preview branch SEO check failed' }

    Remove-Item Env:INDEXABLE -ErrorAction SilentlyContinue
    Remove-Item Env:WORKERS_CI_BRANCH -ErrorAction SilentlyContinue
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Final noindex build failed' }
    node scripts/verify-seo-build.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Final noindex SEO check failed' }
} finally {
    $env:INDEXABLE = $handoffOriginalIndexable
    $env:WORKERS_CI_BRANCH = $handoffOriginalBranch
}
```

These are local fixtures, never deployments. If interrupted after an indexable fixture, rebuild noindex before preview/deployment. An ordinary build also needs a known environment: inherited production variables change output.

The SEO verifier checks 16 localized pages, production canonicals/alternates/social tags, robots/sitemap expectations, configured redirect/headers, noindex 404/favicons, social-image dimensions and cover dimensions/byte limits. It imports Sharp through `scripts/screenshot-utils.mjs`, so install dependencies first. It inspects generated files, **not live HTTP behavior or Cloudflare header enforcement**.

## Browser and form verification

Check both languages and every affected page type:

| Page | Spanish | English |
| --- | --- | --- |
| Home | `/es/` | `/en/` |
| Projects | `/es/proyectos/` | `/en/projects/` |
| Services | `/es/servicios/` | `/en/services/` |
| About | `/es/sobre/` | `/en/about/` |
| Contact | `/es/contacto/` | `/en/contact/` |

Each Projects base has `tacuara-lab/`, `cero-yuyo/` and `barbero-maykol/` case studies: eight pages/language, 16 total. Also check `/`, an unknown URL and `/404.html` as appropriate.

- Check 320/390/768/1100/1440px widths for overflow, clipped text, complete image boundaries, package label/button alignment and usable navigation. Historical visual captures also used 360/1280px.
- Keyboard-check skip link, visible focus, active nav, matching language switch, mobile menu Escape/focus restoration, link close, rapid reopen and breakpoint changes. Check reduced motion and JavaScript-disabled content/navigation separately.
- Mock form API/captcha responses for required fields, email/length validation, success, errors, timeout/retry, duplicate-submit blocking and token reset. Test delayed captcha loading/scrolling for layout shift. Current CSS reserves a measured 138px captcha slot; sticky Contact requires sufficient width/height.
- Native POST markup does not prove no-JavaScript hCaptcha. Mandatory captcha needs JavaScript; verify WhatsApp/call alternatives.
- External destination, server-side captcha enforcement and mailbox receipt need account acceptance. Do not send a real test without authorization. Prior live-test reports do not independently prove current destination/enforcement.

On deployed URLs, separately verify status/redirects, 404, robots/sitemap, metadata and headers. Local helpers/preview do not prove Cloudflare `_redirects`/`_headers` behavior. Cloudflare should issue HTTP 301 `/` → `/es/`; local Astro output uses an HTML redirect. Preview must be noindex without sitemap; only production may allow robots and emit 16 sitemap URLs. Canonical/OG URLs intentionally use tacuaralab.com even on preview. Verify workers.dev noindex headers on actual relevant hostnames.

## Mobile Lighthouse measurement

Historical work used mobile Lighthouse, three or five runs per page/language, usually reporting medians. Exact Chrome/Lighthouse versions, throttling and host conditions are **UNVERIFIED**; no pinned runner/raw reports were identified. Do not claim exact reproduction.

Procedure for new site work:

1. Record commit, Node/npm, Chrome/Lighthouse versions, URL and indexing/build mode. Build once, serve generated output, and use identical setup for unchanged baseline and candidate.
2. Select mobile mode and record throttling/device settings. Run one audit at a time with unrelated work quiet. Save reports and settings. Chrome DevTools Lighthouse is one possible method; its exact UI availability is UNVERIFIED here.
3. Use five runs per affected page in each language going forward. Include Home for shared styles/interactions plus every changed page type. Earlier tasks did not all use five.
4. Save HTML/JSON reports outside tracked source unless requested. Report all scores or ranges, median Performance per page, Accessibility, Best Practices, SEO, CLS and warnings. Include LCP/TBT when diagnosing Home. Retain failed/warning runs and explain reruns; never select only the best run.
5. Measure the deployed final domain separately before publishing result claims. Distinguish local Lighthouse, live Lighthouse and PageSpeed Insights.

Historical general target: 90+, with stricter task targets of Home 98/100 and often 100/100/100. Latest Services historical runs: all 100/100/100, three per language. Last broad copy pass: Home medians ES 97 / EN 93, five per language; Home 100 remains unmet locally. Deliberate preview noindex reduces SEO; never remove it to inflate scores. For documentation-only work, report Lighthouse not run because no rendered site changed.

## Deploy flow

| Environment | Branch | Worker | URL |
| --- | --- | --- | --- |
| Preview | `astro-rebuild` | `tacuara-lab` | https://tacuara-lab.tacuaralab.workers.dev |
| Live | `main` | `tacuaralab` | https://tacuaralab.com |

Repository-documented Cloudflare settings: root is repo root; install `npm ci`; build `npm run build`; deploy `npx wrangler deploy`; output `dist`; Node 24.22.1. Current dashboard settings are UNVERIFIED. Checked-in preview config serves static assets without an adapter, Worker script entry point or bindings. Live needs INDEXABLE=true plus WORKERS_CI_BRANCH=main; preview remains non-indexable.

1. Finish authorized work on astro-rebuild, update Status, verify, review diff and commit. Report hash/files/checks/mobile Lighthouse/limits.
2. Stop before pushing unless the owner says exactly `Approved: push commit <hash> to origin <branch> (<repo>)`, matching the commit, astro-rebuild and Dev-Gus/tacuaralab. This task explicitly ends with one local commit and **no push**.
3. After an approved push, check preview Worker Cloudflare Deployments: **top row Ready**, correct commit/branch. Keep checking while pending; record evidence. Failed/inaccessible blocks a deployment-success claim even if an old site returns 200.
4. Prepare a PR with base main, head astro-rebuild (draft by default). Inspect the whole release diff. Main Worker must remain tacuaralab, preview tacuara-lab. **Never edit any Wrangler file** to resolve differences. If the PR would change the live name or has a configuration conflict, report for owner handling. Safe resolution mechanism is UNVERIFIED; never guess or merge main into preview.
5. With release authorization, merge only that PR using a **merge commit**. No squash/rebase, direct main push or source-branch deletion. Hash-specific push approval does not authorize release/merge.
6. Verify live top deployment row Ready for the merge commit, then live URL/indexing/redirect/404, form acceptance and relevant audits. Keep astro-rebuild permanently. Never merge main back into it. Any later branch-divergence resolution that cannot follow these rules is a blocker to report, not a reason to edit Wrangler.

The recorded historical launch → main release is not the future release procedure. Local main refs do not show the recorded Astro launch; do not use them as live-content evidence.

## Config and content map

| Location | Responsibility |
| --- | --- |
| `PROJECT.md`, `AGENTS.md`, `docs/HANDOFF.md` | Status/decisions, rules, operating guide |
| `README.md`, `DESIGN.md` | Existing setup notes, approved visuals; README deploy guide is preview-oriented |
| `package.json`, `package-lock.json`, `.node-version`, `tsconfig.json` | Scripts/dependencies/Node/strict TypeScript |
| `astro.config.mjs` | Static output, production domain, trailing slashes, sitemap alternates, Tailwind |
| `wrangler.jsonc` | Preview Worker/static assets; read only, never edit |
| `src/pages/[lang]/[...slug].astro` | Localized routes, page selection/metadata |
| `src/pages/index.astro`, `404.astro`, `robots.txt.ts` | HTML root redirect, bilingual 404, build-time robots |
| `src/lib/pages.ts`, `src/data/projectSlugs.ts` | Page/language dictionary, paths and case-study slugs |
| `src/lib/home.ts`, `about.ts`, `projects.ts`, `contactPage.ts` | Typed bilingual page/case-study content |
| `src/components/ServicesPage.astro` | Inline ES/EN service prices/checklists/FAQs; no services.ts content module |
| `src/components/*Page.astro`, `ProjectCard.astro`, `ProjectInvitation.astro` | Page rendering and portfolio UI |
| `src/layouts/BaseLayout.astro`, `src/components/SeoHead.astro` | Shared layout/nav/footer/fonts/head metadata |
| `src/data/site.ts`, `indexing.ts`, `src/lib/structuredData.ts` | Production/contact constants, indexing gate, JSON-LD |
| `src/lib/contact.ts`, `contactForm.ts` | WhatsApp helper; form strings and public service identifiers |
| `src/scripts/contactForm.js`, `interactions.js` | Form/captcha behavior; menu/reveal interactions |
| `src/styles/global.css`, `redesign.css` | Shared tokens/styles and page-specific redesign |
| `src/components/GrowthRoadmap.astro`, `CaneFoliage.astro`, `src/lib/growthRoadmap.ts` | Home cane/benefits |
| `src/assets/` | Portrait, project originals, optimized covers/case-study/sketch captures |
| `public/fonts/`, favicon files, `public/og/` | Font/license, icons and social PNG |
| `public/_headers`, `_redirects` | workers.dev noindex, Cloudflare root 301 |
| `scripts/verify-seo-build.mjs`, `screenshot-utils.mjs` | SEO checks; Sharp/Playwright discovery, static server and safe-crop helpers |
| `docs/redesign-copy-changes.json` | Historical 2026-12-06 copy record, not current package specification |

## Image regeneration

Only regenerate for an authorized site/image task: these scripts write assets. Chrome must be installed; prepare Playwright without adding a dependency:

```powershell
npm exec --yes --package=playwright -- playwright --version
npm run build
node scripts/capture-case-study-screenshots.mjs
node scripts/prepare-project-covers.mjs
node scripts/generate-social-image.mjs
npm run build
node scripts/verify-seo-build.mjs
```

Helper discovers Playwright in npm exec cache or via PLAYWRIGHT_MODULE; CHROME_PATH selects a binary. Case-study script renders local Home/Services ES/EN at 390px, 2× density, through the whole hero/first package including its button. Cover script renders Tacuara Lab locally and the Cero Yuyo/Barbero Maykol external URLs in README; their current availability/content are UNVERIFIED here. It produces three 720×900 mobile WebP covers under 60,000 bytes each.

Safe crops measure text/element boxes, stop in an empty gap with 6px clearance, and extend only empty final rows when needed. Never cut headings/buttons or stretch content. Preserve originals/legacy covers unless asked otherwise. Rebuild and visually review each changed image and both languages. Social script writes public/og/tacuara-lab-og.png, language-neutral 1200×630 PNG under 250,000 bytes; shared head uses its production-domain URL.

## Gotchas learned the hard way

- Worker spelling matters: tacuaralab and tacuara-lab are different environments. Main-to-preview merges break the preview name. Never fix conflicts by editing Wrangler.
- Git push, local refs and a reachable old site are not deployment evidence. Check top Cloudflare row Ready for the intended commit after every push.
- INDEXABLE alone cannot enable preview indexing. Never deploy production fixtures. Static SEO checks do not establish live header behavior.
- Optional emnapi lockfile cleanup broke clean installs. Keep entries and use pinned Node for comparable verification.
- Home scores vary with interactions/copy/TBT; good Services scores do not establish Home performance. Compare repeated baseline/candidate runs and retain warnings.
- Self-projects and screenshots demonstrate implementation, not paid-client history or business results. Fictional sketches must stay labeled fictional.
- Approved scope differs from copy: gallery is missing; annual maintenance needs reconciliation. Planned tool/logo/three-month changes stay off-site until built/tested. Do not conflate them with current support/maintenance.
- No-JavaScript content is not no-JavaScript captcha. Mocks do not prove receipt or account enforcement.
- Old phase/pending lists are stale in places: About portrait, form and bilingual routes exist. Read current Status/source before restarting old work.

Finish each task with a truthful report: hash, files, checks, mobile Lighthouse or reason not run, and what could NOT be verified. Commit each task; push only after exact approval.
