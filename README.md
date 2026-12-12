# TrackingbyGTM — Digital Marketing Landing Page

A modern marketing landing page for **TrackingbyGTM (Arif Hossain)** — Google
Ads, Meta Ads, TikTok Ads & Server-Side Conversion Tracking (GTM Server-Side,
Meta CAPI, TikTok Events API, Google Enhanced Conversions).

Built with **Vite + React 18 + React Router**, migrated from the legacy
Gatsby 2 / React 16 Dimon template. No `--openssl-legacy-provider` needed —
it runs natively on modern Node.js (≥ 20).

## Tech Stack

| Package | Version | Purpose |
|---|---|---|
| `vite` | ^6.3.5 | Dev server & build tool |
| `@vitejs/plugin-react` | ^4.3.4 | React + JSX support |
| `react` / `react-dom` | ^18.3.1 | UI library |
| `react-router-dom` | ^7.1.5 | Client-side routing |
| `swiper` | ^11.2.6 | Testimonial / brand / screenshot carousels |
| `react-countup` | ^6.5.3 | Animated counters |
| `react-modal-video` | ^2.0.2 | YouTube video popup |

## Prerequisites

- **Node.js ≥ 20** (`node --version`)
- **Yarn** (recommended, lockfile included) or npm

## Getting Started

```bash
# 1. Install dependencies (first time only)
yarn install

# 2. Start the development server
yarn dev
```

Then open:

- **Site:** http://localhost:8000/
- **Home 2:** http://localhost:8000/index-2
- **News:** http://localhost:8000/news
- **News Details:** http://localhost:8000/news-details

> The dev server port (8000) is set in `vite.config.js`.

## Available Scripts

| Command | Description |
|---|---|
| `yarn dev` | Start Vite dev server on port 8000 |
| `yarn build` | Production build into `dist/` |
| `yarn preview` | Preview the production build on port 4173 |

If you use npm instead of Yarn, replace `yarn` with `npm run` (e.g. `npm run dev`).

## Pages / Routes

Defined in `src/App.jsx` (React Router):

| Route | Page file | Description |
|---|---|---|
| `/` | `src/pages/index.jsx` | Home 01 — full landing page |
| `/index-2` | `src/pages/index-2.jsx` | Home 02 — alternate header/banner |
| `/news` | `src/pages/news.jsx` | Blog/news listing |
| `/news-details` | `src/pages/news-details.jsx` | Single news article |
| `*` | — | Redirects to `/` |

## Page Sections (Home)

Composed in `src/pages/index.jsx` from components in `src/components/`:

- `NavOne` / `NavTwo` — header navigation (sticky + mobile menu)
- `Banner` / `BannerTwo` — hero sections
- `Features` — Google Ads, Meta Ads & CAPI, TikTok Ads & Events API, Server-Side Tracking
- `Video` — YouTube popup (`https://youtu.be/dA604pUXWMk`,
  "Founder of TrackingbyGTM | Expert on GA4 | GTM | Facebook Conversion API…")
- `CallToAction` / `CallToActionTwo` — server-side tracking & platform highlights
- `Pricing` — monthly/yearly pricing toggle
- `Testimonial` — client reviews carousel (Swiper)
- `Brands` — brand logo carousel (Swiper)
- `Counter` — animated stats (scroll-triggered count-up)
- `Screenshots` — app/interface screenshot carousel (Swiper)
- `Faq` — accordion FAQ (`AccordionItem`)
- `NewsHome` — latest news cards
- `Subscribe` — newsletter signup form
- `Footer` — links, contact info, social links, back-to-top button
- `Layout` — page wrapper, global CSS imports, dynamic page `<title>`
- `PageHeader` — breadcrumb header for inner pages

## Project Structure

```
.
├── index.html                  # Entry HTML (title, meta, Google Font)
├── vite.config.js              # Vite config (dev port 8000, preview 4173)
├── package.json
├── yarn.lock
├── src/
│   ├── main.jsx                # React root + BrowserRouter
│   ├── App.jsx                 # Route definitions
│   ├── pages/                  # index, index-2, news, news-details (.jsx)
│   ├── components/             # Nav, Banner, Features, Pricing, Footer, …
│   └── assets/
│       ├── css/                # bootstrap, font-awesome, animate, style, responsive
│       ├── scss/               # SCSS sources
│       ├── plugins/dimon-icons/# Icon font
│       └── images/             # Local images (logos, backgrounds, mockups)
└── dist/                       # Production build output (after `yarn build`)
```

## Images

- Content photos (hero mockups, CTA, video thumbnail, screenshots, blog and
  news-detail images — 26 slots) load from **Unsplash**
  (`images.unsplash.com`, marketing/analytics photos).
- Logos, background shapes and brand marks remain local in
  `src/assets/images/` (44 local image files in total on disk).

## Contact

- **Website:** https://trackingbygtm.com/
- **Email:** office.tbgtm@gmail.com
- **Phone:** +880 1749-827904
- **Location:** Dhaka, Bangladesh (remote worldwide)

## Deployment

1. Run `yarn build` — static output goes to `dist/`.
2. Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare
   Pages, etc.). No server configuration is required beyond serving
   `index.html` for all routes (SPA fallback), which most static hosts handle
   automatically for Vite/React Router apps.
