# Design system

Approved palette (unchanged): Paper `#F6F4ED`, Surface `#FFFFFF`, Ink `#202B27`, Muted `#58655D`, Bamboo `#2F6048`, Line `#CDD4CA`.
Body, navigation and mono labels retain their system stacks. H1–H3 and the header wordmark use self-hosted Bricolage Grotesque as the sole font exception. Content is capped at 72rem with 16px mobile / 32px larger-screen gutters. Spacing follows the 4px base. All primary content starts at the header logo's left edge; paragraph widths are limited to about 60ch without centering narrow wrappers.

## Logo mark and favicons

The shared ES/EN header pairs the supplied inline SVG cane mark (28px tall, 8px gap) with real HTML text spelled exactly "Tacuara Lab", without a trailing period. Both form one link to the current language's Home. The mark is decorative: `aria-hidden="true"`, no title; the HTML brand text remains the link's accessible name. Preserve the supplied geometry; adjust only the viewBox if needed to prevent clipping. The wordmark uses Bricolage Grotesque at weight 800 and retains its existing tracking.

Use Bamboo `#2F6048` for primary green and Paper `#F6F4ED` for cream. No dark green or leaf tokens exist in the palette: retain the artwork fallbacks `#0B4A37` (cane joints), `#5FA777` (header leaf) and `#A8D8B0` (favicon leaf). These artwork colors do not change UI tokens.

The favicon uses the separately supplied thicker cane and larger leaf on a rounded Bamboo badge (64×64 viewBox, radius 14, an icon-only exception to the UI radius rule). `public/favicon.svg` is the source; generate `favicon-32.png` (32×32) and `apple-touch-icon.png` (180×180) once with the existing sharp dependency and commit the outputs. The shared head links all three; no build step or client JavaScript is needed.

## Header and labels

Navigation uses the mono stack, uppercase labels, 0.1em tracking and no filled background. The active page retains `aria-current`, Ink text and a 2px Bamboo underline offset by 6px. The language link uses the same type and a 1px Line divider. Below 1024px, brand and language share the first row and all five navigation links share the second row. At widths up to 640px, navigation uses 0.6875rem with 0.04em tracking; links never wrap and retain 44px minimum height and width.

Eyebrows use Muted, the mono stack, 0.75rem type, uppercase and 0.14em tracking. Closing-band labels use Paper. The mono stack is `ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`.

## Type scale

All headings use weight 800, -0.025em tracking and line height 0.98–1.05, preserving sentence case. Home H1: `clamp(2.75rem, 9vw, 6rem)`. Other H1s: `clamp(2.5rem, 7vw, 4.5rem)`. H2: `clamp(2rem, 4.5vw, 3.25rem)`. Row and project titles: `clamp(1.5rem, 3vw, 2rem)`. Closing H2s grow to 4rem. Body: fluid 1.0625–1.125rem, line height 1.6. Package prices: 2.5rem, weight 800; list prices remain struck through.

`public/fonts/bricolage-grotesque-latin-800-normal.woff2` is a 19,220-byte **static weight-800** subset of the Latin 800 file from `@fontsource/bricolage-grotesque` 5.3.0, committed with its SIL OFL license. It replaces the 41,344-byte variable file (53.5% smaller), with identical outlines and metrics; H1–H3 and the wordmark retain the same appearance. No font package is installed and no external font request is made. Offline preparation uses `subset-font` 2.9.0 (HarfBuzz), retaining hinting, all layout features and copyright/license name records 0/13/14. Coverage is U+0020–00FF (including all precomposed Spanish accents, ü, ñ and inverted punctuation), plus U+2013–2014, U+2018–2019, U+201C–201D, U+2022, U+2026, U+2030, U+2039–203A, U+20AC, U+2122, U+2191, U+2193 and U+2212.

The shared head preloads the single WOFF2 exactly once with `crossorigin`; `@font-face` declares weight 800 and `font-display: swap`. The local Arial Bold fallback retains `size-adjust: 102%`, `ascent-override: 91.18%`, `descent-override: 26.47%` and zero line gap, matching the font's unchanged 930/270/1000 ascent/descent/em metrics. Deliberately delayed font checks confirm stable Home H1 geometry and CLS 0 in both languages. The Home LCP is the H1 text, which paints in fallback before the font arrives; no separate LCP image competes with the preload. Roadmap timing, heading balance, tracking and all other styling remain unchanged.

## Sections and rows

Content sections use a 1px Line top rule and `clamp(4rem, 8vw, 7rem)` vertical padding. Hero content has no top rule. Home keeps its left-aligned text, 34rem tagline and 1.5rem action gap; below 1024px the cane benefits follow the buttons with a 3rem gap. From 1024px the hero uses vertically centered 55/45 columns with a fluid 2–4rem gap. Its four mono trust labels have top and bottom rules, four columns on desktop and two on mobile. The existing Surface token supplies the Home hero and process backgrounds.

Home follows the cane benefits and facts strip with one package-preview section, then the process, Projects and closing band. Package previews are square Surface cards with a 1px Line border, 2rem padding and title/description only: stacked with a 1.5rem gap below 768px, two equal columns with a 2rem gap from 768px. The existing services text link sits below the cards. The process uses a compact ordered grid without step dividers: two columns below 1024px, four from 1024px, with 2rem row gaps and 1.5rem mobile / 2rem desktop column gaps. Step titles are 1.5rem; numbers retain the decorative mono, 0.75rem Muted style. Services process preserves its five complete sentences in an ordered list, with a number beside each sentence. Included/excluded items use unnumbered ruled lists. Extras, payment/ownership/credit and FAQ use label-or-question / text rows on desktop and stack on mobile.

Service packages are open flex columns, with a top rule, no enclosing box, and buttons aligned at the bottom with at least 1.5rem below the last list item. Projects use two open columns with top rules, no card padding or enclosing border, and existing 16:9 thumbnails with square corners and a 1px Line frame. About process reuses the numbered sentence rows from Services; both use inherited body size, capped at 1.125rem.

## Actions and bands

One filled primary action per section or independent service package. Buttons use Bamboo with Paper text, weight 700, square corners, 3.5rem minimum height and 1.75rem horizontal padding. Outline buttons use a 1px Bamboo border and the same dimensions. Text links keep their existing arrows and destinations. Keyboard outlines remain 3px Bamboo with 4px offset.

Home, Services, Projects and About end in a full-width Bamboo band outside the content container, with content aligned inside the shared container. Text and secondary links use Paper; the inverted button uses Paper with Bamboo text and square corners. Focus outlines in these bands use Paper.

No shadows or transitions. Gradients, animation and rounded cane joints are limited to the decorative Home benefits cane described below. Images have square corners; form inputs and the textarea have square corners.

## Home benefits cane

The shared `GrowthRoadmap` Astro component retains its structure and far/later/soon/now slot classes, rendering typed ES/EN benefits as an ordered list. From top to bottom: hours/services/location, Google, mobile and WhatsApp. Each row reserves a 52px decorative cane column and 20px gap from 1024px; below 1024px the column is 28px with a 16px gap, leaving more heading width. The unchanged 52px foliage wrappers stay centered on the narrower stalk column, extending 12px into the left gutter and gap, with 4px clearance from the viewport and text at 360px. Rows retain their 132px minimum height and 1rem text bottom padding. All copy, headings and benefit order remain as in commit `a15b05d`; artwork is absolutely positioned and text never animates. The list reserves 5rem above the cane for crown clearance (about 38px from the highest leaf to the heading). The heading uses `clamp(2rem, 3vw, 2.5rem)`, row H3s 1.2rem and descriptions .98rem with a 34ch limit. Descriptions retain the body stack; headings retain weight 800 and existing tracking.

The living-bamboo photo references inform seven artwork-only tokens scoped to the hero: `--cane-stalk` `#66AD42`, `--cane-stalk-light` `#6DB548`, `--cane-stalk-shade` `#5D9F3B`, `--cane-highlight` `#A9D97D`, `--cane-node` `#3F7A2E`, `--cane-leaf` `#4E9B3A`, and `--cane-leaf-bright` `#8CCB4A`. UI, logo and favicon colors remain unchanged. Every internode uses the same warm fresh-green shading: slightly lighter through its middle, darker toward its ends and a soft, translucent highlight stripe on the left. There is no grown/not-grown tone change or ghost track. Width still tapers from 20px at the base through 18/16px to 14px at the top; a fine tip extends 24px above the top node. Four olive node ridges keep their previous centers, stand 6px tall, extend 2px beyond each stalk side and have a thin bright-green lower edge. No tan/gold or minor nodes are used; the older cane-only theme tokens remain unused by this artwork.

A 16-leaf crown fans asymmetrically through three layers (5/6/5 leaves), with alternating left/right sprigs at all four nodes (6/6/5/4 leaves from top to bottom, progressively smaller toward the base). Leaves are long, narrow and pointed, with varied angles, lengths, droop and two shades of green. The shared, unstyled `CaneFoliage` component reuses one SVG symbol through use instances; matrices are calculated at build time. Added foliage markup and wrappers total 5,005 bytes raw / 981 bytes gzipped per page. All foliage stays inside its unchanged 52px wrapper; the crown reserves 128px height, extending 48px above the first node. Reference photos are not repository assets; no image files are added.

CSS reuses `grow` to reveal every segment in its final color from the bottom once per load over .7s with `cubic-bezier(.2,.7,.2,1)`, delayed 1.3/.95/.6/.15s from top to bottom. Internal segments overlap by 12px to avoid seams during the existing stagger. All four nodes reuse `pop` over .35s with `ease-out`, .55s after their segment starts. Once the top node finishes, sprigs open bottom to top at 2.2/2.32/2.44/2.56s, followed by the three crown layers at 2.68/2.8/2.92s. Fixed HTML wrappers use strict containment and reuse pop over .3s with transform/opacity only; layer hints are disabled for reduced motion. The former display/content-visibility animation is removed. There is no continuous sway. Under `prefers-reduced-motion: reduce`, stalk, nodes and foliage show the final state immediately with no animation. The entire cane artwork is `aria-hidden`; all text remains available without client JavaScript.

## About portrait and Contact

The original portrait lives at `src/assets/about-gus.jpg`; Astro generates 480w/800w WebP with explicit dimensions. Desktop layout starts at 768px: text left, 400px portrait right aligned with the heading. Mobile order is heading, portrait (max 360px), text. Portrait ratio is 4:5.

Contact details use three ruled rows: WhatsApp, phone, location; labels and values align in columns at 768px. The form uses an open wrapper and a filled submit button; its behavior is unchanged. About, Contact and case studies inherit shared typography, buttons, labels and section spacing through shared styles. Contact message prompts retain list semantics and use unnumbered ruled rows. Primary buttons stay Bamboo on hover; inverted band buttons stay Paper.
