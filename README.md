# JCMD — Portfolio Website

**Live site:** [jcmd.online](https://jcmd.online)

JCMD is an open-source passion project based in Calamba City, Laguna. A young, emerging developer initiative focused on continuous learning and open sharing — building free, offline-capable ERP systems, native desktop utilities, and custom static websites.

---

## What's in this repo

### `/demos` — Free ERP & POS Simulators
Simulated ERP dashboards that keep all their data in the browser's `localStorage`. There is no real backend: each demo loads with sample data, runs completely offline, and any changes you make stay in your own browser.

| Demo | Description |
|---|---|
| `demos/fastfood/` | **KarindERP** — POS and viand stock manager for karinderyas and food stalls |
| `demos/store/` | **StoreERP** — Retail inventory, purchase orders, and expense tracker for sari-sari stores |
| `demos/coffee/` | **BrewBooks** — Cafe POS with inventory, sales ledger, and expense log |
| `demos/brew-and-bean/` | **Brew & Bean** — Advanced cafe admin panel with relational order records, staff directory, and analytics |

### `/templates` — Static Website Templates
Handcrafted business website templates deployed via GitHub Pages or Netlify at zero cost.

| Template | Business Type |
|---|---|
| `templates/brew-co/` | Cortado Coffee — Cafe |
| `templates/shear-style/` | Long & Polished — Salon & Beauty |
| `templates/corner-bites/` | Misa's Corner — Neighborhood Retail |
| `templates/music-artist/` | Long Live Showcase — Music Artist |

### `/css` — Shared Styles
- `css/style.css` — Shared ERP dashboard styles (sidebar, mobile header, drawer, modals, POS layout)

### `/js` — Shared Scripts
- `js/supabase.js` — Offline mock database for KarindERP, StoreERP and BrewBooks. It stands in for a Supabase-style client (`sb.from(...)`) but reads and writes `localStorage`, seeds sample data, and fakes sign-in (any login works). Also holds shared UI helpers (modals, toasts, formatting).

### Root files
- `index.html` — Main JCMD portfolio page (styles and scripts are inline)
- `404.html` — Not-found page, served automatically by GitHub Pages
- `CHANGELOG.md` — Release notes

### `/docs` — Reference SQL schemas
Not used by the live demos, which run on the `localStorage` mock. Kept as documentation of what a real backend would look like.
- `docs/schema.sql` — Supabase schema for KarindERP, StoreERP and BrewBooks
- `docs/brew-and-bean-schema.sql` — PostgreSQL schema for the Brew & Bean admin

---

## Tech stack

- Pure HTML, Vanilla CSS, and JavaScript — no frameworks, no build tools
- [Tabler Icons](https://tabler.io/icons) webfont for all UI icons
- Browser `localStorage` for all ERP demo data. No server, database or account needed
- GitHub Pages / Netlify for free static hosting

---

## Running locally

No build step required. Open any HTML file directly in a browser, or serve the root with any static file server:

```bash
npx serve .
```

All four ERP demos run fully offline via `localStorage`, with no backend setup. To reset a demo to its sample data, clear the site's local storage in your browser's dev tools.

---

## Mobile responsiveness

All ERP dashboards include a responsive sliding sidebar drawer on screens ≤ 768px, triggered by a sticky mobile header with a hamburger toggle. Brew & Bean includes a fixed bottom navigation bar on mobile for tab switching.

---

## Contact

**Jerome Misa** · Calamba City, Laguna
- Email: jeromemisa2020@gmail.com
- Facebook: [facebook.com/jeromemisa2020](https://www.facebook.com/jeromemisa2020/)
- Phone: 0961-497-5156
