# PrimePlumb Website

Marketing website for PrimePlumb — plumbing and heating, Merthyr Tydfil.

**Stack:** Astro 4 · Tailwind CSS · React (quote funnel) · TypeScript

---

## Quick Start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # preview the build
```

---

## ⚠️ Before Launch Checklist

These must be filled in before the site goes live:

| # | Item | Where to change |
|---|------|----------------|
| 1 | **Fix hero image** — crop/replace so van's Evergreen Eco Solutions contact details aren't visible | Replace `/public/images/hero.jpg` |
| 2 | **Gas Safe registration number** | `src/data/site.ts` → `gasSafe` |
| 3 | **Business hours** | `src/data/site.ts` → `hours` |
| 4 | **GoHighLevel webhook URL** | `.env` → `PUBLIC_WEBHOOK_URL` |
| 5 | **Boiler brands** — confirm which brands Nathan installs | `src/data/site.ts` → `BOILER_BRANDS` |
| 6 | **Instagram URL** | `src/data/site.ts` → `instagram` |
| 7 | **Cover plan pricing & T&Cs** | `src/pages/cover-plan.astro` |
| 8 | **Finance section** — uncomment and complete if offered | `src/pages/index.astro` (commented section) |
| 9 | **Google Analytics 4** | `.env` → `PUBLIC_GA4_ID` |
| 10 | **Real photos** — Nathan, van, jobs | Drop into `/public/images/` |
| 11 | **Reviews** — add genuine Google reviews | `src/components/Reviews.astro` |
| 12 | **Confirm domain** `prime-plumb.com` | `astro.config.mjs` → `site` |

---

## Environment Variables

Copy `.env.example` to `.env` and fill in:

```
PUBLIC_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/YOUR_ID/...
PUBLIC_GA4_ID=G-XXXXXXXXXX
```

These are public variables (no secrets) — safe to embed in the built output.

---

## Project Structure

```
primeplumb/
├── public/
│   ├── images/
│   │   ├── hero.jpg          ← ⚠️ Replace before launch
│   │   └── logo.png          ← Add transparent PNG logo
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── StickyMobileCallBar.astro
│   │   ├── Hero.astro
│   │   ├── OfferStack.astro
│   │   ├── QuoteFunnel.tsx   ← React — multi-step quote form
│   │   ├── WhyChooseUs.astro
│   │   ├── ServicesGrid.astro
│   │   ├── BrandsRow.astro
│   │   ├── CoverPlan.astro
│   │   ├── Reviews.astro
│   │   ├── AreasCovered.astro
│   │   ├── FAQ.astro
│   │   ├── FinalCTA.astro
│   │   ├── Footer.astro
│   │   └── CookieBanner.tsx  ← React — cookie consent
│   ├── data/
│   │   ├── site.ts           ← All configurable constants
│   │   └── areas.ts          ← Service area data
│   ├── layouts/
│   │   └── Layout.astro      ← Base HTML, meta, JSON-LD schema
│   ├── pages/
│   │   ├── index.astro
│   │   ├── new-boilers.astro
│   │   ├── services.astro
│   │   ├── cover-plan.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── thank-you.astro
│   │   ├── privacy.astro
│   │   └── areas/[area].astro  ← Dynamic area pages (10 areas)
│   └── styles/
│       └── global.css
├── .env.example
├── astro.config.mjs
├── tailwind.config.mjs
└── tsconfig.json
```

---

## Brand Tokens

All brand colours are in `tailwind.config.mjs` as `brand.*` utilities:

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-green` | `#5FBF2E` | Primary CTA buttons |
| `brand-green-bright` | `#7FE000` | Lime highlights |
| `brand-navy` | `#04397A` | Dark sections, text |
| `brand-navy-deep` | `#052B5E` | Footer, hero overlay |
| `brand-blue` | `#1A56C4` | Links, accents |
| `brand-blue-bright` | `#2F9FE8` | Gradient highlights |

---

## Quote Funnel (Lead Capture)

`src/components/QuoteFunnel.tsx` is a 4-step React form:
1. Service type
2. Property details
3. Boiler details (boiler-related services only)
4. Contact details (name, phone, postcode)

On submit it **POSTs JSON to `PUBLIC_WEBHOOK_URL`** (GoHighLevel). If the env var is not set, it logs to console in dev mode. Set the webhook URL in `.env` before launch.

---

## Deployment

Deploy to Vercel, Netlify, or Cloudflare Pages — all work with Astro out of the box.

**Vercel:** `vercel --prod` or connect the GitHub repo.
**Netlify:** connect repo, build command `npm run build`, publish dir `dist`.

Set environment variables in the dashboard (not just `.env` — that's local only).

---

*Built for EA Digital Services · PrimePlumb, Merthyr Tydfil*
