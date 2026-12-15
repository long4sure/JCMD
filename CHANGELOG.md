# Changelog

All notable changes to the JCMD site are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `assets/logo-256.png`: a retina (2×) logo made from the original 1254px source, trimmed and padded exactly like `logo-128.png`. The nav and footer logos in `index.html` and the logo on `404.html` now offer both sizes through `srcset` and `sizes`, so the browser picks the smallest file that is sharp enough at each screen density. Display sizes are unchanged.
- `LICENSE`: the MIT License, "Copyright (c) 2026 JCMD (long4sure)". The code was already public, but with no license it was legally all rights reserved. With MIT, the site's "open source" and "free to use and build on" wording is accurate.
- "About JCMD" section in `index.html`, between the hero and Live Projects. It has a short intro to JCMD and a four-step "How JCMD helps" row: Pick a tool, Free and offline, Made for local business, and Open source. "About" links were added to the desktop nav, mobile nav and footer.
- Step illustrations for the About section: `assets/illustrations/step-pick.svg`, `step-offline.svg`, `step-local.svg` and `step-open.svg`. They are original SVGs that reuse the register, storefront, offline-badge and code motifs.
- `assets/og-image.png`: a 1200×630 social preview card with the logo, the JCMD wordmark, the tagline "Free, offline tools for local shops." and the hero illustration. The text is in Inter, converted to outlines.
- Original spot illustrations for the ERP and Templates section headers and the contact panel, in the brand palette matching the hero.
- `404.html`: a branded "Page not found" page that matches the main site. GitHub Pages serves it automatically for unknown URLs.
- `CHANGELOG.md`: this file.
- Optimized icon set made from the logo: `assets/logo-128.png` (nav, footer and 404 page), `assets/apple-touch-icon.png` (180×180), `assets/favicon-32.png`, `assets/favicon-16.png`, and a root `favicon.ico` (16/32/48). The small sizes are trimmed to the emblem so it stays readable.
- SEO and social meta in `index.html`: an improved title and description, `author`, `theme-color`, a canonical URL (`https://jcmd.online/`), Open Graph tags, and a Twitter `summary_large_image` card.
- `robots.txt` (allows everything and points to the sitemap) and a minimal `sitemap.xml` listing the home page.
- `assets/illustrations/hero-dashboard.svg`: an original hero illustration in the brand palette (blue `#4A90D9`, navy and gold from the logo). It shows a sales dashboard, a POS receipt, a storefront and a "works offline" badge.

### Changed
- Mobile responsiveness pass on `index.html`, checked at 360, 390 and 768px. No horizontal overflow at any of them. Layout itself is unchanged:
  - Touch targets are at least 44px tall on phones (≤640px) and on any touch screen, tablets included. This covers the nav links, the mobile menu items, the hamburger button (now 44×44), all buttons (hero, project cards, ERP demos, Facebook), contact form inputs and select (submit 48px), the contact phone and email links, and the footer links.
  - Small labels (card tags, card specs, form labels) go from 10px to 11px at 860px and below.
  - Project card buttons no longer wrap, so the Library Management System's "Download ZIP" stays on one line.
  - Footer links wrap as a centred 3 + 2 block instead of leaving "Contact" alone on its own line.
  - About "How JCMD helps" step cards: tighter padding and a smaller illustration at 420px and below, which gives the text more width. Step descriptions use `text-wrap: pretty` to avoid one-word last lines.
- `templates/music-artist/style.css`: added the standard `appearance: none` next to `-webkit-appearance: none` on the form inputs.
- Contact form inputs in `index.html`: added the standard `appearance: none` next to `-webkit-appearance: none`. This clears the CSS lint warning and is spec-compliant.
- About intro wording, which no longer leaves a single word on the last line at desktop widths. It now ends "Everything here is made by JCMD, shared openly, and built while learning along the way." The final three words are kept together, and the paragraph uses `text-wrap: pretty`.
- `og:image` and `twitter:image` now point to the 1200×630 `assets/og-image.png` (with matching width, height, type and alt text) in place of the square logo. The placeholder TODO in the page head has been removed.
- `README.md`: the ERP demos are now described accurately. All four run offline on a `localStorage` mock (`js/supabase.js`) with no real backend; they don't need a Supabase project. Added `404.html`, `CHANGELOG.md` and a `/docs` section to the file list.
- `index.html`: renamed the coffee demo card from "CafePOS" to "BrewBooks" to match the demo's own name. The "Free ERP · Cafe POS" category tag is unchanged.
- Moved the reference SQL schemas into `docs/`: `schema.sql` → `docs/schema.sql` and `demos/brew-and-bean/brew-and-bean-schema.sql` → `docs/brew-and-bean-schema.sql`. Neither is loaded by the site.
- `assets/logo.png`: shrunk from 1254×1254 (1.2 MB) to a 512×512 master (≈109 KB). The original is still in git history. Nav, footer and 404 images now load `logo-128.png` with explicit width and height, and the favicon and apple-touch-icon links point at the new dedicated files.
- Hero section in `index.html`: now a responsive two-column layout, with text on the left and the new illustration on the right, centred and stacked at 860px and below. The badge, headline, description and buttons are unchanged.

### Removed
- `css/portfolio.css` and `js/portfolio.js`: leftovers from an earlier version of the home page. No page loaded them; `index.html` keeps its styles and scripts inline.
- The hidden `.hero-logo-wrap` markup and its CSS, replaced by the hero illustration.
