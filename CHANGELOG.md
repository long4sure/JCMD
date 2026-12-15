# Changelog

All notable changes to the JCMD site are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Original spot illustrations for the ERP and Templates section headers and the contact panel, in the brand palette matching the hero.
- `404.html`: a branded "Page not found" page that matches the main site. GitHub Pages serves it automatically for unknown URLs.
- `CHANGELOG.md`: this file.
- Optimized icon set made from the logo: `assets/logo-128.png` (nav, footer and 404 page), `assets/apple-touch-icon.png` (180×180), `assets/favicon-32.png`, `assets/favicon-16.png`, and a root `favicon.ico` (16/32/48). The small sizes are trimmed to the emblem so it stays readable.
- SEO and social meta in `index.html`: an improved title and description, `author`, `theme-color`, a canonical URL (`https://jcmd.online/`), Open Graph tags, and a Twitter `summary_large_image` card. `og:image` uses the logo for now, until a proper 1200×630 image is made.
- `robots.txt` (allows everything and points to the sitemap) and a minimal `sitemap.xml` listing the home page.
- `assets/illustrations/hero-dashboard.svg`: an original hero illustration in the brand palette (blue `#4A90D9`, navy and gold from the logo). It shows a sales dashboard, a POS receipt, a storefront and a "works offline" badge.

### Changed
- `README.md`: the ERP demos are now described accurately. All four run offline on a `localStorage` mock (`js/supabase.js`) with no real backend; they don't need a Supabase project. Added `404.html`, `CHANGELOG.md` and a `/docs` section to the file list.
- `index.html`: renamed the coffee demo card from "CafePOS" to "BrewBooks" to match the demo's own name. The "Free ERP · Cafe POS" category tag is unchanged.
- Moved the reference SQL schemas into `docs/`: `schema.sql` → `docs/schema.sql` and `demos/brew-and-bean/brew-and-bean-schema.sql` → `docs/brew-and-bean-schema.sql`. Neither is loaded by the site.
- `assets/logo.png`: shrunk from 1254×1254 (1.2 MB) to a 512×512 master (≈109 KB). The original is still in git history. Nav, footer and 404 images now load `logo-128.png` with explicit width and height, and the favicon and apple-touch-icon links point at the new dedicated files.
- Hero section in `index.html`: now a responsive two-column layout, with text on the left and the new illustration on the right, centred and stacked at 860px and below. The badge, headline, description and buttons are unchanged.

### Removed
- `css/portfolio.css` and `js/portfolio.js`: leftovers from an earlier version of the home page. No page loaded them; `index.html` keeps its styles and scripts inline.
- The hidden `.hero-logo-wrap` markup and its CSS, replaced by the hero illustration.
