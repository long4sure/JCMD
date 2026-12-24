# Changelog

All notable changes to the JCMD site are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-25

### Added
- `templates/bright-smile/`: a new website template for "Bright Smile Dental Clinic", a fictional family dental clinic in Calamba, Laguna. It follows the same structure as the other templates (the JCMD sample-site banner, footer credit, `index.html`, `style.css` and `script.js`) and covers the clean, calm, trustworthy end of the set. The palette is white and airy blue-white with a calm medical teal, deep teal-navy text and a soft coral accent, set in Lexend and Public Sans.
  - A hand-drawn SVG hero of a shining tooth with twinkling sparkles, a "Next available" appointment card and a "Sterilized" badge, under the headline "Gentle dental care, walang kaba."
  - Six services (Cleaning & Check-up, Fillings, Braces & Orthodontics, Teeth Whitening, Tooth Extraction, Pedia Dental), each with a spot icon and a "starts at" ₱ price.
  - A "Why choose us" section with four trust signals (licensed dentists, modern equipment, gentle care, HMOs accepted), and three dentist profiles with illustrated portraits.
  - An appointment form (name, mobile number, service, preferred date and time) that validates in the browser. It flags missing fields, non-PH mobile numbers, past dates and Sundays (the clinic is closed) with inline messages, then shows a friendly "we'll text you to confirm" message. It is clearly labelled as a demo and sends nothing anywhere.
  - Clinic hours, a fictional address on Chipeco Avenue, Brgy. Halang, and an open-now status in Philippine time.
  - The script also handles the hamburger menu (50px links, closes on link tap or Escape) and scroll reveal. Motion (reveal, sparkles, hover lifts) only runs when reduced motion isn't requested, and all content stays visible without JavaScript.
- A "Bright Smile Dental Clinic" card in the Templates showcase on `index.html`, with a new `tag-teal` "Template · Clinic" tag and the dental icon, linking to the new template. With seven templates, this card is a full-width "featured" card on screens 700px and wider, with the preview beside the text. The last row reads as deliberate instead of a single stray card: 3 + 3 + featured on desktop, 2 + 2 + 2 + featured at two columns. It stacks normally on phones.
- `templates/iron-pulse/`: a new website template for "Iron Pulse Fitness", a fictional strength and conditioning gym in Calamba, Laguna. It follows the same structure as the other templates (the JCMD sample-site banner, footer credit, `index.html`, `style.css` and `script.js`). It is the bold, dark one of the set: near-black and graphite with an electric-lime accent, set in Big Shoulders Display and Manrope.
  - A hand-drawn SVG hero of a loaded barbell with a heartbeat line running through it, plus "NEW PR" and heart-rate badges, under the headline "Walang shortcut. Puro reps."
  - Six class cards (Strength Lab, HIIT Burn, Boxing Basics, Spin Rush, Functional Fit, Yoga & Recovery), each with a spot icon, length, intensity meter and weekly schedule.
  - Three membership plans (Walk-in ₱150, Monthly ₱1,499 marked "Most popular", Annual ₱14,999) with feature lists.
  - A "Why Iron Pulse" row with four icons, three coach profiles, and a Visit section with hours, a fictional address and contact details, and a free-trial call to action.
  - The script handles the hamburger menu (52px links, closes on link tap or Escape), scroll reveal, and an open-now status in Philippine time.
  - Motion (reveal, the heartbeat line drawing itself, a beating heart, hover lifts) only runs when reduced motion isn't requested, and all content stays visible without JavaScript.
- An "Iron Pulse Fitness" card in the Templates showcase on `index.html`, with a new `tag-lime` "Template · Fitness" tag and the barbell icon, linking to the new template. The Templates grid is now an even 3 + 3 on desktop.
- `templates/lutong-bahay/`: a new website template for "Lutong Bahay ni Aling Nena", a fictional family karinderya in Calamba, Laguna. It follows the same structure as the other templates (the JCMD sample-site banner, `index.html`, `style.css` and `script.js`) with its own warm look: terracotta, deep red, warm yellow and cream, set in Fraunces, Figtree and Caveat.
  - A hand-drawn SVG hero of rice and chicken adobo on a banana leaf, with a steaming bowl of sinigang on a woven bilao, under a fiesta banderitas strip.
  - A menu-board section with 26 dishes in four groups (Ulam, Silog, Meryenda, Inumin), with ₱ prices, dotted leaders, short Taglish descriptions and a few badges, plus a bilao-order callout.
  - A features row with four small SVG icons, an "Our Story" section with stats, and a Visit Us section with hours, a fictional address and contact details, and a simple illustrated map.
  - The script adds an "ulam of the day" that changes by weekday and a "Bukas na / Sarado na" (open / closed) status, both in Philippine time. It also handles a hamburger menu (48px links, closes on link tap or Escape) and scroll reveal.
  - Motion (reveal, rising steam, hover lifts and a bobbing map pin) only runs when reduced motion isn't requested, and all content stays visible without JavaScript.
- A "Lutong Bahay ni Aling Nena" card in the Templates showcase on `index.html`, with a new `tag-clay` "Template · Eatery" tag, linking to the new template. The Templates grid is now 3 + 2 on desktop.
- `privacy.html` (served at `/privacy`): a plain-language privacy policy in the main site's style, with the same nav look, footer, logo and palette. It covers the inquiry form and its fields, Formspree as the form processor, the fact that there are no analytics and no cookies, local storage (the future consent choice, and demo data that never leaves the device), the outside services the site relies on (GitHub Pages, Google Fonts, jsDelivr), no selling of data, and how to ask for an inquiry to be deleted. It ends with a "not legal advice" note. A "Privacy" link was added to the footers of `index.html`, `privacy.html` and `404.html`, and the page was added to `sitemap.xml`.
- `js/analytics.js`: consent and analytics plumbing that is complete but switched off (`ANALYTICS_ENABLED = false`). It loads nothing external and sends nothing.
  - A consent API (`getConsent`, `setConsent`, `resetConsent`), stored in `localStorage` with try/catch.
  - `trackEvent` and `trackPageview` stubs that only run when analytics is enabled and the visitor has accepted. A browser Global Privacy Control signal counts as declined.
  - An on-brand consent banner with Accept and Decline, a privacy link and 44px tap targets. It slides in only when reduced motion isn't requested, and on phones it is full-width with a "decide later" close button. It is created only when analytics is enabled and no choice has been stored, so it never appears today.
  - Hidden consent controls on the privacy page that appear once analytics is enabled.
  - `index.html` calls `trackEvent` for project link clicks and successful inquiries (project type only, never personal details). Both calls are no-ops for now.
  - To switch on analytics: add a backend call in `send()`, flip the flag, and update the privacy page.
- Animation polish on `index.html`. Every new effect runs only when reduced motion isn't requested:
  - Scroll reveals now cascade in reading order among the elements entering together, so a row of cards fills in left to right. Each card's delay is cleared after it appears, so hover effects respond immediately.
  - A project card's preview icon lifts slightly when the card is hovered, and step illustrations lift with their card.
  - The arrows on "Get in Touch", "Launch Demo" and "Send Inquiry" nudge right on hover, and external-link icons nudge up and right.
  - The privacy page fades its content up on load, and its back arrows nudge left on hover.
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
- Hero headline in `index.html`: "Everything I've built, live on the internet." now reads "Everything we've built, live on the internet.", matching JCMD's voice as a maker identity rather than one person.
- Contact form success message in `index.html`: "Message sent! I'll get back to you within 24 hours." now reads "Message sent! We'll get back to you within 24 hours.", so all of JCMD's own copy speaks as a maker rather than one person.
- Reduced-motion handling in `index.html`: looping animations (hero float, background blobs, badge pulse) now play once and stop instead of looping at near-zero duration, which could flicker. Animation and transition delays are also removed, so content appears immediately.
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

### Fixed
- The logo now has a transparent background instead of a white square, so the favicon and browser tab show a clean circle on light and dark themes. All logo files were regenerated from the original 1254px artwork with the same file names and sizes, so no page references changed:
  - `assets/logo.png` (512), `logo-256.png` and `logo-128.png` keep the full emblem, ring plus stars and dots, with everything outside it transparent and soft edges with no white fringe.
  - `favicon.ico` (16/32/48), `favicon-32.png` and `favicon-16.png` are a clean circle cut at the ring's outer edge. The small stars and dots, which were unreadable at tab size, are left out.
  - `assets/apple-touch-icon.png` stays opaque on purpose, because iOS turns transparency black. It now sits on a soft light-blue tile matching the site background instead of plain white.
  - Files are saved as 256-colour PNGs with alpha, which keeps them at or below their previous sizes.
- ERP demo dashboards (BrewBooks, KarindERP and StoreERP): on phones the mobile header was hidden at every width, so the menu button was missing and the sidebar couldn't be opened. In `css/style.css`, a `.mobile-header { display: none; }` rule placed after the 768px media query overrode it. That rule is now the desktop default before the query, and the query shows the header at 768px and below. The shell also stacks the header above the content at that width, so it no longer squeezes the dashboard into a narrow column. Desktop is unchanged.
- Music-artist template ("Long Live"): its demo booking form posted to JCMD's real Formspree endpoint, so test submissions from the sample site landed in JCMD's actual inbox. The form now has no submission target, and its Formspree-only hidden fields (`_subject`, `_replyto`) are gone. The script validates in the browser as before (required fields, now including the message, and email format), shows a brief "Sending…" state, then a demo success message saying nothing was sent, and resets the form. It makes no network request, matching the client-side demo forms in the other templates.
