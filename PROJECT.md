# Tacuara Lab: portfolio site

## Goal
Website for Tacuara Lab, a one-person web studio in Tacuarembó, Uruguay.
Sells websites to small businesses in Uruguay first, remote clients later.
The site must build trust fast, show proof, and make contact effortless.

## Decisions
- Name: Tacuara Lab (never "Labs"). Domain: tacuaralab.com. Instagram: @tacuara.lab
- Stack: Astro + Tailwind, React islands only where interactive, hosted on Cloudflare Workers static assets
- Languages: Spanish primary (/es), English secondary (/en), real routes, not a toggle
- Tone: plain, direct Spanish (voseo), no jargon
- Contact: WhatsApp first (wa.me/59898871858 with prefilled message), real form second
- Pricing: 2-3 packages, low "launch" prices at first (TBD)

## Pages
Home, Projects (grid + one case study page per project), Services & pricing, About, Contact

## Must-haves
- Founder name + photo + Tacuarembó story (the "tacuara" meaning)
- No "coming soon" promises; only list what is offered today
- Uruguay in titles/meta descriptions, sitemap, structured data, social preview images
- Fast (Lighthouse 90+), mobile first
- Privacy-friendly analytics

## Status
- [x] Services package copy update (ES/EN), 2026-12-09: Presencia/Presence now uses the supplied six-item list; removed only the Google Business step-by-step guide bullet from Sitio completo/Full site. Other copy, prices, revision rounds, support days, delivery times, design, dependencies and Wrangler files unchanged.
  Validation: build and Astro check passed (0 errors/warnings/hints); exact rendered lists and all content outside the four package checklists verified; both Services pages passed overflow checks at 320/390/768/1100/1440px. Mobile Lighthouse (3 runs/language): Performance/Accessibility/Best Practices 100/100/100 in all six runs, CLS 0, no warnings.
- [x] Copy pass applied (ES/EN), 2026-12-09: requested Home/Projects/Barbero Maykol strings, Services includes labels and two-item sketch trust list, and bilingual noindex 404. Root redirect, pages dictionary, Projects short tags, WhatsApp links and dependencies preserved.
  Validation: Node 24.22.1 / npm 11.19.1 clean install, build and Astro check (0 errors/warnings/hints) passed; SEO verifier passed for all 16 content pages; 80 responsive layouts passed with no overflow and aligned package labels. Mobile Lighthouse medians (5 runs/page): Home ES 97 / EN 93, Services ES/EN 100/100, Contact ES/EN 100/100; Accessibility/Best Practices 100 and CLS 0 in all 30 runs. Pre-change Home baseline medians from a temporary HEAD snapshot: ES 99 / EN 99. Requested Home Performance 100 target remains unmet locally; no performance code changes made in this copy-only pass.
- [x] Social sharing and screenshot refresh (ES/EN), 2026-12-07: one language-neutral 1200×630 PNG with reproducible Playwright/Sharp generator; production-domain OG/Twitter metadata in the shared head; fresh mobile project covers with measured clear crop edges; refreshed Home/Services case-study images with complete hero/package boundaries; 404 favicon links. No Cloudflare configuration changes.
  Validation: Node 24.22.1 / npm 11.19.1; Astro check 0 errors/warnings/hints. Default, `INDEXABLE=true` + `main`, and `INDEXABLE=true` + `astro-rebuild` builds pass, followed by a final no-variable build. All modes have OG/Twitter images and production canonicals/alternates on 16/16 content pages; only production emits the 16-URL sitemap and allows robots. Preview modes stay noindex with no sitemap; root 301, workers.dev noindex and 404 favicons verified. PNG: 9,718 bytes. All three 720×900 covers and four complete-boundary case-study images opened and visually checked; no cut text/buttons or old navigation/Services layout.
- [x] Clean-install repair, 2026-12-07: restored the exact two optional `@emnapi/core` / `@emnapi/runtime` lock entries removed by `6ee7d2c`; package.json unchanged. Node 24.22.1 / bundled npm 11.19.1 clean install and baseline build pass, with 0 vulnerabilities.
- [x] Indexing is production-only (`INDEXABLE=true` plus `WORKERS_CI_BRANCH=main`); previews stay noindex, with a 301 root redirect to /es/ and workers.dev noindex headers.
- [x] Tax wording RESOLVED: DGI replied on 2026-12-01 that IVA mínimo literal E does not charge IVA; Services keeps "Precio final, sin IVA adicional" / "Final price. No VAT added." The only open tax item is asking dacontri@dgi.gub.uy how to invoice a 50/50 payment.
- [x] Services/Contact layout fixes (ES/EN), 2026-12-06: intrinsic package rows, responsive icon badges/prices/facts, single-divider trust → Boceto/Sketch → Custom, sticky desktop contact copy and measured 138px captcha slot; Home output unchanged; INDEXABLE=false.
  npm ci/build/check, 16 routes (200), 80 overflow layouts, copy/form preservation, sticky checks and delayed live captcha/scrolling CLS 0 passed; mobile LH medians (5/page): Services ES/EN 100/100, Contact ES/EN 100/100 (HEAD baseline all 100), Accessibility 100.
- [x] Barbero Maykol case study (ES/EN), 2026-12-06: shared template, three integrated-browser WebP captures, supplied/visible facts only and same-tab Home/Projects cards; INDEXABLE=false.
  npm ci/build/check, 16 routes (200), 80 layouts and CLS 0 passed; mobile LH medians (5/page, ES/EN): case 100/100, Home 98/99 (previous 97/98), Projects 100/100 (previous 100/100); Accessibility 100; case Best Practices 96 (390px capture resolution).
- [ ] Projects/Services/Contact redesign (ES/EN), 2026-12-06: framed single-link cards, package/trust/extras/process/sketch layouts and contact columns; two integrated-browser WebP captures; facts/prices/form and Home content/layout preserved; INDEXABLE=false.
  npm ci/build/check, 14 routes, 70 layouts, 6 axe pages and CLS 0 passed; mobile LH medians (5/page, ES/EN): Home 97/98, Projects 100/100, Services 99/100, Contact 100/100; Accessibility 100; original Home ES 99 baseline / 98 floor remains unmet.
- [x] Mobile menu closing (ES/EN), 2026-12-06: matching 220ms fade/scale out, immediate pointer/keyboard blocking, safe reopen and immediate reduced-motion cancellation; INDEXABLE=false.
  npm ci/build/check and 20 JS/no-JS close cases passed; Escape focus, live reduced motion, rapid reopen, link close, desktop access and stable layout/overflow verified.
- [ ] Site-wide interaction polish (ES/EN), 2026-12-06: native mobile menu, shared hover/focus/press, text-only arrow underlines, clipped image hover and once-only reduced-motion-safe reveals implemented; INDEXABLE=false.
  npm ci/build/check, 14 routes (200), 70 layouts, keyboard/no-JS, live reduced motion and CLS 0 passed; mobile LH medians (5/page, ES/EN): Home 99/99 baseline → 96/97 final, Projects 100/100, Services 96/98, Accessibility 100; Home ≥98 target unmet (remaining TBT cause not isolated).
- [x] Pricing trust lines and Projects intro (ES/EN), 2026-12-05: owner-supplied copy added with existing styles; prices/presentation preserved; INDEXABLE=false.
  npm ci, build/check, 14 routes (200/noindex) and 70 layouts at 320/390/768/1100/1440px passed; mobile Lighthouse medians (3/page): Home ES 95 / EN 96, Pricing ES 97 / EN 98; Home misses the requested 97 floor.
- [x] Projects cards/covers (ES/EN), 2026-12-03: shared Home/Projects grid, Barbero Maykol external link and three 720×900 portrait WebP covers; original screenshots and capture script preserved.
  Build/check, all 14 localized routes (200), 28 layouts at 320–1440px and CLS 0 passed; mobile Lighthouse medians (3/language) ES 97 / EN 99, Accessibility/Best Practices 100; INDEXABLE=false.
- [x] Home sections restructure (ES/EN), 2026-12-02: duplicate benefits removed, package cards/compact process added and cane text widened; DESIGN.md updated.
  Build/check, 12 layouts, requested captures, preserved copy/Pricing and CLS 0 passed; mobile LH medians ES 99 / EN 97 (paired EN 98 vs unchanged 3452a25 95), Accessibility/Best Practices 100; EN 98 floor inconsistent on host; INDEXABLE=false.
- [ ] Hero cane refinement (ES/EN), 2026-12-02: photo-guided fresh greens, four ridges/sprigs, 16-leaf crown and reserved clearance implemented; DESIGN.md updated; 100/100 Performance target not met on this host.
  Build/check, visual 360/1280px + crown/mid-frame, reduced motion and CLS checks passed; mobile LH medians ES 99 / EN 98 (gzip 98/97; untouched a15b05d 98/98), Accessibility/Best Practices 100, CLS 0; INDEXABLE=false.
- [x] Hero cane redraw (ES/EN), 2026-12-02: uniform Bamboo taper, thin green nodes, 12-leaf crown and two four-leaf sprigs; copy/layout from `080fc75` preserved; DESIGN.md updated.
  Build/check, visual 360/1280px + mid-animation, reduced motion and 360–1280px layouts passed; mobile Lighthouse medians (3 runs/language) ES 100 / EN 100, Accessibility/Best Practices 100, CLS 0; INDEXABLE=false.
- [x] Hero roadmap → benefits (ES/EN), 2026-12-02: supplied copy, four CSS-only growing segments/rings and tip leaf, reduced-motion final state; DESIGN.md updated.
  Build/check and 360–1280px layouts passed; mobile Lighthouse medians (3 runs/language) ES 100 / EN 100, Accessibility/Best Practices 100, CLS 0; INDEXABLE stays false.
- [x] Bricolage performance fix (ES/EN), 2026-12-01: static 800 Latin font reduced to 19,220 bytes with identical appearance; build/check passed. Mobile Lighthouse medians ES 99 / EN 100, Accessibility/Best Practices 100, CLS 0.
- [x] Home growth roadmap + Bricolage Grotesque (ES/EN), 2026-12-01: shared CSS-only cane, self-hosted weight-only Latin font and responsive hero; design docs/history updated. Build/check passed; mobile Lighthouse ES 86/100/100, EN 83/100/100, CLS 0.
- [x] Restyle consistency fixes (ES/EN), 2026-11-26: primary buttons stay Bamboo in default/hover states, with Paper inverted CTA buttons; About reuses numbered sentence rows and a full-width closing band; Services/About process sentences inherit body size (max 1.125rem); Contact has square inputs and unnumbered ruled message prompts; heading tracking is -0.025em, with no extra punctuation overrides needed after visual review. Preserved all copy, routes, section order, palette, thumbnails/case study images, metadata, form behavior and executable scripts across 16 HTML pages; no new dependencies, client JavaScript or images. DESIGN.md updated. Build and Astro check passed with zero diagnostics; all 14 localized routes returned 200, with 28 layouts at 360/1280px passing overflow, single-row navigation, alignment, button color/hover, process size, form border/radius and keyboard-focus checks; JavaScript-disabled navigation passed. Reviewed eight requested screenshots plus enlarged Home/CTA heading crops. Local Lighthouse mobile Home, About (/es/sobre/), Contact and Services: 100/100/100 (Performance/Accessibility/Best Practices), CLS 0, no run warnings; SEO remains limited by the unchanged noindex gate.
- [x] Reference visual restyle (ES/EN), 2026-11-26: 800-weight headings, system mono labels/navigation, square 56px buttons, stacked Home hero, numbered Home/process rows, open Services/Projects layouts, aligned package buttons and full-width Bamboo/Paper closing bands. Reused Surface for the Home hero/process; preserved all copy, routes, section/heading order, palette, logo SVG, images, form behavior, metadata, noindex and executable scripts across all 16 HTML pages. About, Contact and case study components unchanged. DESIGN.md updated; no new dependencies, fonts, client JavaScript, images or colors. Build and Astro check passed with zero diagnostics; all 14 localized routes returned HTTP 200 and passed 98 layouts at 320/360/390/640/768/1024/1280px, with single-row navigation and no horizontal overflow. Reviewed eight requested 360/1280px screenshots; checked keyboard focus, JavaScript-disabled navigation, full-width bands and package alignment. Muted/Paper contrast 5.56:1; Paper/Bamboo 6.61:1. Local mobile Lighthouse ES Home, Services, Projects and EN Home: 100/100/100 (Performance/Accessibility/Best Practices), CLS 0, no run warnings; SEO 66/66/69/66 under the unchanged noindex gate. EN Home initially scored 98 Performance, then 100 on an isolated repeat; both reports retained. Services process keeps its five complete original sentences beside the numbers, with no added titles.
- [x] Tacuara Lab Projects cover fix (ES/EN), 2026-11-24: matching framed 16:9 covers, complete hero captures and documented covers-only reruns; build, check and mobile audits passed.
- [x] Projects/case study polish (ES/EN), 2026-11-24: tighter spacing, single-row mobile navigation, localized WebP covers and portable capture script; layout, build/check and mobile audits passed.
- [x] Projects copy and Tacuara Lab case study redesign (ES/EN), 2026-11-24: supplied copy, responsive local screenshots, open facts and build note; build/check and mobile audits passed; noindex retained.
- [x] SEO + structured data done (2026-11-24); indexing defaults to false and requires both `INDEXABLE=true` and `WORKERS_CI_BRANCH=main`.
- [x] Header logo mark and favicon set (ES/EN), 2026-11-23: decorative 28px cane, HTML wordmark and SVG/PNG/Apple icons; responsive navigation, accessibility, build/check and mobile audits passed.
- [x] Case study and Home Projects fixes (ES/EN), 2026-11-23: removed repeated section eyebrows, aligned hero labels and applied exact Home Projects copy/links; build/check and browser audits passed.
- [x] Cero Yuyo case study (ES/EN), 2026-11-23: typed shared case study, project cards and three original supplied images with responsive WebP output; build/check, layouts and mobile audits passed.
- [x] Mobile navigation and spacing polish (ES/EN), 2026-11-22: Spanish “Sobre mí”, compact two-row header and reduced About/Home mobile gaps; accessible navigation, build/check and mobile audits passed.
- [x] Visual pass (ES/EN), 2026-11-22: ruled sections, numbered process, open pricing, original portrait and Contact styling; design docs, form mocks, layouts and build/check verified.
- [x] Contact form copy refresh (ES/EN), 2026-11-22: supplied question headings, intros and submit labels; existing form behavior preserved; mocked submissions and build/check passed.
- [x] Phase 3: Contact form implementation (ES/EN), 2026-11-22: shared localized Web3Forms form, lazy hCaptcha, accessible validation and failure/retry handling; mocked submissions, browser audits and build/check passed.
- [ ] Contact form external acceptance: verify the destination and enable mandatory hCaptcha in the Web3Forms account, then let the owner send one real test after deploy. The dashboard required login, so account destination and server-side enforcement could not be independently confirmed. The native POST markup is present without JavaScript, but a fully JavaScript-disabled submission cannot satisfy mandatory hCaptcha; the documented captcha integration requires JavaScript. That requirement conflict remains unresolved; WhatsApp and phone remain available without JavaScript.
- [x] Contact page (ES/EN), 2026-11-20: supplied typed copy, WhatsApp-first contact, telephone links and shared layout/metadata; responsive, JavaScript-disabled and build/check verification passed.
- [x] Home page (ES/EN), 2026-11-20: supplied typed copy, shared seven-section component, localized links and WhatsApp; responsive, JavaScript-disabled and build/check verification passed.
- [x] Layout centering fix: shared 72rem container and centered narrow blocks/cards; all localized routes, responsive layouts and build/check passed.
- Decisions (Phase 2)
  - Services: two fixed packages plus one by-quote option. Presencia (1 page) and Sitio completo (up to 5 pages). A medida has no listed price and is quoted per project.
  - English package names are Presence / Full site / Custom; Spanish names stay Presencia / Sitio completo / A medida.
  - Presencia: list US$250 / launch US$200. 1 page (about, services, hours, map), WhatsApp + tap-to-call buttons, 2 revision rounds, 30 days support, 7 business days, Spanish only, no contact form.
  - Sitio completo: list US$450 / launch US$350. Everything in Presencia plus up to 5 pages, contact form, Google Business Profile guide, optional ES/EN version (same pages translated, no new content), 3 revision rounds, 60 days support, 15 business days.
  - Both include: custom mobile-first design, text wordmark (full logo quoted separately), copy written from a short interview, .com domain and hosting included the first year (domain in the client's name; .com.uy passed at cost, verify), email forwarding, SEO basics + local business markup + social preview image, basic privacy-friendly analytics.
  - Extras: simple extra page US$50. Optional maintenance US$15/month or US$150/year (about 2 small edits per month), shown as a separate line.
  - Launch pricing: shown as regular vs launch price side by side. First 5 clients, in exchange for a testimonial and permission to show the work in the portfolio. No live counter. List prices are unverified until real clients pay them; review after client #5.
  - Terms: 50% to start / 50% on delivery. Client owns domain and content; files handed over on request. Small "Sitio por Tacuara Lab" footer credit. Timelines start when the client sends the requested material.
  - Not included: logo design, long-form copy, professional photography, store/booking/logins (A medida), social media/ads, mailbox hosting, English version in Presencia, redesign after approval, ranking guarantees.
  - Prices shown in USD only; FAQ says payment is in pesos at the exchange rate on the day of payment. Do not show peso prices.
  - Niche (leaning, not final): private dental and physio practices in Tacuarembó. Top prospects to contact first: four businesses chosen from a local scan.
  - Offer: keep launch prices US$200 (Presencia) and US$350 (Sitio completo); list US$250 / US$450. First 5 clients get launch price in exchange for a testimonial and portfolio permission.
  - Sales approach: a custom mockup of the prospect's site is shown before they pay, only after they reply to a first message.
  - Case studies: no fake client projects. Projects shows Tacuara Lab and Cero Yuyo as honest self-projects, plus Barbero Maykol, with localized case-study links and the first-client invitation. Tacuara Lab Lighthouse numbers still need measurement on the final domain before publication.
  - Phase 3 to-do: build and test a reusable client contact form template before client #1.
- [x] Lighthouse mobile after housekeeping: Performance 100, Accessibility 100, Best Practices 100, SEO 100.
- [x] Cleanup: removed the wordmark period; Node engine >=22.23.4, deployment pin 24.22.1.
- [x] Task 1: Astro + Tailwind foundation configured with strict TypeScript and static output; old skeleton removed. No React.
- [x] Task 2: Five placeholder pages per language, localized real routes, and root redirect.
- [x] Task 3: Reusable color, spacing, system font, button, and card tokens. Palette approved by owner; see DESIGN.md.
- [x] Task 4: Shared header/footer, mobile-first visible navigation, active states, skip link, and plain same-page language links.
- [x] Task 5: Cloudflare Workers static assets and custom 404 configured in wrangler.jsonc; build/deploy settings documented and verified, 2026-11-17.
- [x] Preview: https://tacuara-lab.tacuaralab.workers.dev; original mobile Lighthouse 100/100/96/91 (Performance/Accessibility/Best Practices/SEO).
- [x] Phase 1: Astro foundation, bilingual routes, design system, layout and deployment readiness complete; build/check, route responses and JavaScript-free navigation verified.
- [ ] Phase 2: content and trust (About, services, pricing, case study template)
- [x] Phase 2: Projects page and shared typed case study template (ES/EN), with honest self-project, first-client invitation and localized metadata/links; routes and build/check passed.
- [ ] Self-project results and Lighthouse numbers: pending measurement on tacuaralab.com; no Results section or performance figures published in the case study.
- [x] Phase 2: About page (ES/EN), initially with an optional photo slot; localized routes, metadata, content and build/check passed; portrait added in the later visual pass.
- [x] Phase 2: Services and pricing page (ES/EN): approved packages, localized routes/metadata and exact content; build/check passed; no peso prices; approved tax wording recorded above.
- [x] English package names: Presence / Full site / Custom; Spanish names preserved; routes and build/check passed.
- [ ] Phase 3: features (form, WhatsApp, estimator, ES/EN, SEO, analytics)
- [x] Phase 4: COMPLETE. The Astro site is live on tacuaralab.com; the launch branch was merged into main with a merge commit on December 7, 2026.
  - Live Worker: `tacuaralab`, builds `main`, with `INDEXABLE=true` set as a build variable and build command `npm run build`.
  - Preview Worker: `tacuara-lab`, builds `astro-rebuild`, noindex.
  - The wrangler name differs by branch on purpose (`main`: `tacuaralab`; `astro-rebuild`: `tacuara-lab`). Never merge main into astro-rebuild: doing so would break the preview Worker.
  - PSI on the live domain: 100/100/100/100 (Performance/Accessibility/Best Practices/SEO). Form tested live.
  - Pending: Search Console and sitemap submission, www redirect, copy pass ES/EN, About page photo, outreach.
  - Regeneration: `scripts/generate-social-image.mjs`, `scripts/prepare-project-covers.mjs` (fresh live/local captures), and `scripts/capture-case-study-screenshots.mjs` (Home/Services ES/EN).

## Rules for agents
Read this file first. Update Status when you finish something. Commit after each task.
