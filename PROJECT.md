# Tacuara Lab: project source of truth

Read this file first, then [AGENTS.md](AGENTS.md) and [docs/HANDOFF.md](docs/HANDOFF.md). This handoff uses only repository evidence and the owner's instructions in this thread, reviewed 2026-12-11. `UNVERIFIED` means there is no current confirmation. Historical reports are not fresh checks. Decisions below supersede conflicting older notes; detailed earlier task history remains available with `git show b179ac4:PROJECT.md`.

## Goal

Tacuara Lab is a one-person web studio in Tacuarembó, Uruguay, selling websites to small businesses in Uruguay first, remote clients later. Explain the offer quickly, show honest examples, and make contact effortless. The free sketch before paying is the key selling point.

## Status

### What exists

- Static Astro + Tailwind site, strict TypeScript, no React dependency. Shared layout/design tokens, self-hosted Bricolage Grotesque, cane artwork, responsive navigation and progressive interaction scripts.
- Spanish and English Home, Projects, Services/pricing, About and Contact, plus three localized case studies (Tacuara Lab, Cero Yuyo, Barbero Maykol): 16 content pages. Root redirect and bilingual noindex 404 also exist.
- Home includes offer/package previews, process, project cards and WhatsApp calls to action. Services includes two priced packages, Custom/A medida, a fictional free-sketch example, inclusions/exclusions, extras, terms and FAQs.
- About already includes the portrait `src/assets/about-gus.jpg`; the old launch note calling the photo pending is stale.
- Contact has WhatsApp, call links and a localized Web3Forms form with lazy hCaptcha, validation and error/retry handling. Implementation does not establish external account acceptance.
- SEO has production canonicals, ES/EN/x-default alternates, structured data, social image, sitemap/robots gate, root 301 configuration and workers.dev noindex headers. Covers and case-study images have regeneration scripts.
- [x] Documentation handoff completed, 2026-12-11: PROJECT.md reorganized, AGENTS.md expanded, docs/HANDOFF.md added. Documentation only, one local commit, no push. Repository/source/history and documentation diff reviewed; local Markdown links, PowerShell example syntax, documentation-only scope and `git diff --check` passed. No fresh application build, mobile Lighthouse, dashboard or live-site checks. The handoff hash is in the final task report and `git log -1`; a commit cannot contain its own hash.

### Latest commits before this handoff

These are local `astro-rebuild` history, not proof of deployment.

| Commit | Change |
| --- | --- |
| `b179ac4ef5a53ba389d1be71191d33e929174308` | Services package copy ES/EN; starting HEAD for this handoff |
| `64f6d9677ac1409ff83074d9c5cd1fed23d57f67` | Bilingual copy pass, Services and 404 copy |
| `4b4ab4588265145d1233757f03a04c14a7d54702` | Recorded Phase 4 live launch |
| `68d5a338ec2fa92a7a44762ed4b8baf1f8970f59` | Social image, covers and case-study screenshots |
| `6ee7d2cd3d1207291060369d58ce11bde5a6a9a8` | Production-only indexing, workers.dev headers, root 301, tax decision |
| `fcee4924e81a7a82bf8fd4e2316a317d7f7a0f53` | Services/Contact layout fixes ES/EN |
| `e308e2d75fec0cc3a4e403a902b6aaa2a7d1e83b` | Barbero Maykol case study ES/EN |

### Deployment map and evidence

| Environment | Branch | Worker | Address | Indexing |
| --- | --- | --- | --- | --- |
| Live | `main` | `tacuaralab` | https://tacuaralab.com | Only with `INDEXABLE=true` AND `WORKERS_CI_BRANCH=main` |
| Preview | `astro-rebuild` | `tacuara-lab` | https://tacuara-lab.tacuaralab.workers.dev | Noindex, no sitemap |

The owner confirms this map in this thread. Previous Status records a launch via a merge commit from `launch` into `main` on 2026-12-07, live PSI 100/100/100/100 and a live form test. These are historical reports only. Current deployed hashes, top Cloudflare Deployments rows, live headers, form delivery and current scores: **UNVERIFIED**.

Initial checks: origin fetch/push URL `https://github.com/Dev-Gus/tacuaralab`, branch `astro-rebuild`, clean tree; Git reported up to date with local `origin/astro-rebuild`. No fetch/push performed. Local `main` and `origin/main` both point to `1605015bde06bf0c15f27634bfe593abec4ca22b` (old site history), which does not corroborate the recorded Astro launch. Treat these refs as potentially stale; never infer live contents or merge them into preview.

### Historical checks (not rerun for this task)

- Latest Services copy task (`b179ac4`): build/Astro check passed, zero diagnostics; Services ES/EN overflow checks passed at 320/390/768/1100/1440px. Mobile Lighthouse, three runs/language: Performance/Accessibility/Best Practices 100/100/100 throughout, CLS 0, no warnings.
- Copy pass (`64f6d96`): Node 24.22.1 / npm 11.19.1 clean install, build/check, 16-page SEO verifier and 80 responsive layouts passed. Mobile medians, five runs/page: Home ES 97 / EN 93, Services ES/EN 100/100, Contact ES/EN 100/100; Accessibility/Best Practices 100, CLS 0 in all 30 runs. Home baseline ES/EN 99/99; requested Home Performance 100 remains unmet locally.
- Social/SEO task: default, production-gate and preview-branch-gate fixtures passed, followed by a default build. Only production emitted the 16-URL sitemap. Images and crop boundaries were visually reviewed.
- Older Home work had unmet 98/100 targets and timing/TBT variation with cause not isolated. Barbero Maykol case-study Best Practices was previously 96 due to 390px capture resolution. Neither is proven resolved.

## Next steps (ordered)

1. Establish deployment truth read-only: compare current remote refs and Cloudflare deployment commits/branches against the map. Record the relevant top Deployments row and `Ready` state. Verify live/preview URLs, root 301, 404, robots, sitemap and workers.dev headers. Never fix discrepancies by merging main into preview or editing Wrangler.
2. Finish external contact acceptance: verify Web3Forms destination and mandatory server-side hCaptcha in the account; have the owner confirm receipt of an authorized live test. The old live-test report does not prove current destination/enforcement. Build/test the reusable client contact-form template before client #1; its readiness is UNVERIFIED.
3. In a separately authorized implementation task, reconcile approved scope and site copy: add the missing Sitio completo photo-gallery inclusion in both languages, check summaries, and review the existing annual-maintenance line against the latest monthly decision. Preserve free sketch, final tax wording and 50/50 terms; keep planned additions off-site.
4. Measure Home mobile performance ES/EN against an unchanged baseline using identical settings. Investigate the unresolved regression before declaring 100 achieved. Measure the final domain before publishing Tacuara Lab case-study results/scores.
5. Verify Search Console ownership/sitemap submission and `www` redirect (previously pending, current state UNVERIFIED). Verify analytics setup; no analytics integration was identified in inspected source.
6. Build/test the planned Sitio completo tool, logo deliverable and three months of small changes before adding them to the site. Choose the tool with the owner; no implementation has been chosen here.
7. Continue outreach with the free sketch and honest portfolio. Older notes leaned toward dental/physio practices in Tacuarembó; niche/prospect identities are UNVERIFIED/not final. Resolve the recorded 50/50 invoicing question with the owner; do not reopen approved price/tax copy.
8. Release verified work only through the approval and PR/merge-commit procedure in AGENTS.md and docs/HANDOFF.md. This handoff must not be pushed without the required explicit approval.

## Known issues

- Current deployments/hashes are UNVERIFIED; local main refs conflict with the historical launch report. README's deployment section describes preview and is not a complete live-release guide.
- Sitio completo checklists currently list up to five pages, optional ES/EN and form, but omit the approved photo gallery. Delivery/implementation readiness of the gallery is UNVERIFIED. This handoff changes no site copy.
- Services currently also offers US$150/year maintenance. Latest owner instruction fixes US$15/month and supplies no annual decision. Annual continuation is UNVERIFIED; do not treat the older line as fresh approval or silently alter it during a documentation task.
- Current site quotes full logos separately and excludes logo design. The planned included logo is not released; do not publish it as a current promise.
- Form destination/account-side captcha enforcement are UNVERIFIED. Native POST markup exists, but a JavaScript-disabled form cannot complete mandatory hCaptcha. WhatsApp/call links remain alternatives.
- Home performance targets are unresolved. No committed Lighthouse runner/raw audit reports were identified; old runs used three or five repetitions, and exact Lighthouse/Chrome versions/throttling are UNVERIFIED.
- Final-domain Tacuara Lab results, Search Console, sitemap submission, `www` redirect and analytics account state remain UNVERIFIED. Do not borrow another site's scores or imply paid-client outcomes.
- Previous Status records a DGI reply on 2026-12-01 about IVA mínimo literal E and a pending question to dacontri@dgi.gub.uy on invoicing 50/50 payments. The correspondence itself is UNVERIFIED in this repo. Preserve approved wording; do not send messages without authorization.

## Decisions already made, do not reopen

### Identity, copy and sales

- Name: **Tacuara Lab**, never “Labs”. Domain tacuaralab.com; Instagram @tacuara.lab. One person in Tacuarembó, Uruguay.
- Spanish primary, direct voseo; English secondary on real routes. Preserve localized parity. WhatsApp first, form second; +59898871858.
- **Free sketch before paying is the key selling point.** Show the prospect's name/details; the Services example is explicitly fictional. Older sales notes say to show a custom sketch after the prospect replies to the first message.
- Copy is straight to the point, never implies paid client work or invents testimonials/results. Tacuara Lab and Cero Yuyo are self-projects; Barbero Maykol's payment/client status is UNVERIFIED. Never repeat the owner's name where “I” already says it.
- Never say **“pago único”**, because payment is **50% to start / 50% on delivery**.
- Existing launch terms: first five clients receive launch prices in exchange for testimonial/portfolio permission, no live counter. Do not invent remaining slots. A medida/Custom is quoted per project, no listed price.

### Prices and packages

Prices are **USD, final, with no additional IVA**. **“Precio final, sin IVA adicional” stays**; English currently says “Final price. No VAT added.”

| Item | List | Launch/current charge |
| --- | --- | --- |
| Presencia / Presence | US$250 | US$200 launch |
| Sitio completo / Full site | US$450 | US$350 launch |
| Extra simple page | — | US$50 |
| Optional maintenance | — | US$15 per month |

No peso price tags. Existing FAQ says payment in pesos at the exchange rate on the payment day. The annual-maintenance line is an unresolved discrepancy, not a replacement for the monthly decision.

**Presencia includes:** one page; price list or menu on the page; WhatsApp and call buttons; Google Business Profile and WhatsApp Business set up for the client; .com domain and hosting for the first year; Spanish only.

**Sitio completo adds:** up to five pages; optional ES/EN; contact form; photo gallery. Gallery is approved scope, absent from current checklists, readiness UNVERIFIED.

**Planned for Sitio completo, NOT on the site until built and tested:** one business tool chosen with the owner (request form, order cart or booking request), a logo, and three months of small changes. These are future additions, not current promises.

Existing terms retained unless the owner changes them: Presencia two revision rounds, 30 days support, seven business days; Sitio completo three rounds, 60 days support, 15 business days. Timelines begin once requested material arrives. Client owns domain/content; domain in their name; files on request; small footer credit. Current general inclusions include mobile-first custom design, interview-based copy, text wordmark, email forwarding and SEO basics. Do not conflate support days/paid maintenance with the planned three months of small changes.

### Technical and release decisions

- Astro static output + Tailwind; React only where needed for interaction (none installed). Preserve DESIGN.md's approved visuals, accessibility, reduced motion and progressive enhancement.
- Work only on `astro-rebuild`; never delete it, merge main into it, or edit any Wrangler file. Live Worker `tacuaralab`; preview Worker `tacuara-lab`.
- Live changes only through a PR **astro-rebuild into main with a merge commit**. No direct main push, squash/rebase merge or source-branch deletion.
- Indexing requires **INDEXABLE=true AND WORKERS_CI_BRANCH=main**. Preview stays noindex even with INDEXABLE=true. Never hardcode a bypass.
- Commit after each task and update Status. Never push without the owner's explicit message: `Approved: push commit <hash> to origin <branch> (<repo>)`. After every push, check the relevant top Cloudflare Deployments row says **Ready** and matches the intended commit/Worker.
- Finish every task with hash, files, checks, mobile Lighthouse (or reason not run) and what could NOT be verified.
