# ShutterPage Photographer — Editorial Wedding Photography Website (PURE)

A complete, production-ready multi-page wedding photography website built with **Next.js App Router**, **TypeScript**, **Plain CSS**, **Framer Motion**, **Three.js**, and a **100% JSON-driven content architecture**.

Designed and built by **[GauravWebTech](https://gauravwebtech.vercel.app/)**.

---

## Highlights & Technology Stack

- **Framework:** Next.js 15 (App Router, `devIndicators: false` — zero Next.js floating icon, custom PNG brand favicon)
- **Language:** TypeScript (strict mode)
- **Styling:** Plain CSS with CSS Custom Properties (zero Tailwind CSS; component-scoped CSS files)
- **Motion & 3D:** Framer Motion (scroll reveals, clip-path image masks, page transitions) + **Three.js** (`GoldenParticles3D` subtle floating champagne wedding rings & golden bokeh dust) + smooth spring-interpolated **Custom Cursor** (`CustomCursor`)
- **Lead Capture:** Contact form integrated directly with **Google Sheets** via Google Apps Script (`google-apps-script/Code.gs`) + WhatsApp fallback
- **Fonts:** `Cormorant Garamond`, `Plus Jakarta Sans`, and `Alex Brush` via `next/font/google`

---

## Quick Start (Unzip Directly in Your Root Folder)

This archive extracts directly into your current project root directory (no extra nested wrapper folder).

```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Lint
```bash
npm run lint
npm run build
npm run start
```

---

## Google Sheets Enquiry Setup (5 Minutes)

All Contact Page enquiries can be saved automatically to your Google Sheet using the included Apps Script file:

1. Create a new Google Sheet (e.g., **ShutterPage Enquiries**).
2. In Google Sheets, open **Extensions → Apps Script**.
3. Open `google-apps-script/Code.gs` from this project, copy all of its code, and paste it into the Apps Script editor.
4. Click **Save**, then click **Deploy → New deployment**.
5. Choose type **Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Click **Deploy**, authorize permissions, and copy the **Web App URL** (ending in `/exec`).
7. Open `src/data/site.config.json` and update:
   ```json
   "integrations": {
     "googleSheets": {
       "enabled": true,
       "webAppUrl": "https://script.google.com/macros/s/YOUR_ACTUAL_SCRIPT_ID/exec",
       "sheetUrl": "https://docs.google.com/spreadsheets/d/YOUR_ACTUAL_SHEET_ID/edit",
       "sheetName": "Enquiries"
     }
   }
   ```
   *(Optionally, you can also set `NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL` in Vercel Environment Variables to override the JSON URL.)*

---

## JSON Customisation Guide

| File | What You Can Edit |
| :--- | :--- |
| `src/data/site.config.json` | Studio name (`ShutterPage Photographer`), PNG logo path (`/logos/shutterpage-logo.png`), Google Sheets URLs, SEO metadata, Final CTA, Footer & GauravWebTech credit |
| `src/data/navigation.json` | Header & mobile menu links and CTA button |
| `src/data/hero.json` | Homepage hero headline, showreel modal, Wedding Story 3-photo collage |
| `src/data/about.json` | About intro, monochrome portrait, stats, pull quote, signature, story & philosophy |
| `src/data/gallery.json` | Gallery categories, pagination counts, and photo items |
| `src/data/services.json` | Services showcase items, deliverables, and FAQ accordion |
| `src/data/packages.json` | Package tiers (`Basic`, `Standard`, `Premium`), pricing, and comparison matrix |
| `src/data/testimonials.json` | Couple reviews |
| `src/data/contact.json` | Phone, email, studio address, WhatsApp number, map coordinates, form copy |
| `src/data/social-links.json` | Instagram, YouTube, and Pinterest links |

### Replacing Logo & Images
- **Logo:** Replace `public/logos/shutterpage-logo.png` (and `public/logos/favicon.png` / `src/app/icon.png`), or point `logoPath` in `src/data/site.config.json` to your new PNG.
- **Photography:** Replace files inside `public/images/{hero,about,services,gallery}/` or update paths in `src/data/*.json`.

---

## Deploying to Vercel

1. Push the project root to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Optionally set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL`.
4. Click **Deploy**.
