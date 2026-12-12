# Reformers Squad Initiative (RSI) — Official Website

**Tagline:** *Shaping Minds. Building Leaders.*  
**Public Name:** Reformers Squad Initiative (RSI)  
**Legal Name:** Formal Code Initiative *(registration in progress)*  
**Location:** Lagos, Nigeria (roots in Oshodi)  
**Founded:** 28 March 2018

---

## 1. Tech Stack & Architecture

- **Framework:** [Astro](https://astro.build/) (static-first output, zero unnecessary client JS)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with Deep Navy + Electric/Royal Blue tokens
- **Language:** TypeScript (strict config)
- **SEO:** Canonical tags, Open Graph/Twitter previews, JSON-LD (`Organization` + `Event`), `robots.txt`, and automatic `@astrojs/sitemap` (`sitemap-index.xml`)

### Official Brand Assets (`public/images/brand/`)
- `rsi-logo-white.jpg` — Horizontal deep navy logo on white (used in the light top header)
- `rsi-logo-navy.jpg` — Stacked white logo on electric/royal blue (used in the dark footer & default Open Graph image)
- `rsi-emblem-shield.jpg` — Standalone white shield-and-lightbulb emblem on deep navy (used as favicon, mobile drawer badge, hero emblem, and 404 page)

### Project Structure

```text
├── public/
│   ├── images/
│   │   └── brand/           # Official RSI logo & emblem assets
│   └── robots.txt           # Search engine crawl rules + sitemap location
├── src/
│   ├── components/          # Reusable UI (BrandMark, Navbar, Footer, PeopleCarousel, ProfileModal, EnquiryForm, etc.)
│   ├── data/                # Single-source-of-truth modular content files
│   │   ├── site.ts          # Identity, mission/vision, contact links, nav, optional formEndpoint
│   │   ├── people.ts        # Core Leadership, Founders, Patrons & Mentors, Volunteers
│   │   ├── programmes.ts    # Ongoing programmes & activities
│   │   ├── events.ts        # Upcoming & past event editions (including edition-scoped speakers)
│   │   ├── impact.ts        # Verified metrics vs future 500-student ambition
│   │   ├── timeline.ts      # Verified historical milestones
│   │   ├── stories.ts       # Consent-verified stories & category definitions
│   │   └── gallery.ts       # Curated media archive collections
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/               # All 10 primary routes + detail pages + privacy + 404
│   └── styles/
│       └── global.css       # Two-blue theme tokens & base styles
├── astro.config.mjs
├── vercel.json              # Vercel static deployment & security headers
└── .github/workflows/deploy-pages.yml
```

---

## 2. Local Development & Verification Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run Astro + TypeScript checks
npm run check

# Build production static output into ./dist
npm run build

# Preview built ./dist locally
npm run preview
```

---

## 3. GitHub & Vercel Deployment Workflow (Recommended)

1. **Push to GitHub from the project root:**
   ```bash
   git add .
   git commit -m "Build RSI official website"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
2. **Connect to Vercel:**
   - Import the RSI GitHub repository in an RSI-accessible Vercel account.
   - `vercel.json` is pre-configured (`npm run build`, output directory `dist`).
   - Every push creates a Vercel preview URL; `main` deploys to production.
3. **Connect Custom Domain & Update Sitemap:**
   - Add your custom domain in Vercel Project Settings.
   - Set environment variable `SITE_URL=https://yourdomain.org` in Vercel so canonical tags and `sitemap-index.xml` use the live domain.
   - Update the `Sitemap:` URL in `public/robots.txt` to match your live domain, then verify ownership in Google Search Console and submit `https://<your-domain>/sitemap-index.xml`.

*(Alternative: `.github/workflows/deploy-pages.yml` is also included if GitHub Pages is ever used.)*

---

## 4. Content Governance & Updating Without Redesigning

All content lives in `src/data/` so updates never require duplicating text across pages:

1. **Keep People vs Event Speakers Separate:**
   - Core Founders, Patrons & Mentors, Current Leadership, and Tutors/Volunteers live in `src/data/people.ts` and appear in the **Our People** carousel/directory.
   - One-off guest speakers and facilitators belong exclusively inside their event edition in `src/data/events.ts`.
2. **Add or update People (`src/data/people.ts`):**
   - Place approved portraits in `public/images/people/` (optimised WebP/JPG, ~600×450px).
   - Update `roleLabel`, `shortBio`, `contribution`, `photoUrl`, and set `designationPending: false` / `bioPending: false`.
3. **Add a new Programme (`src/data/programmes.ts`) or Event (`src/data/events.ts`):**
   - Append a new entry to `PROGRAMMES` or `EVENTS`; Astro automatically generates its `/programmes/<slug>/` or `/events/<slug>/` page and updates `sitemap-index.xml`.
4. **Fine-Tune Brand Colours:**
   - Update `--color-navy-*` and `--color-royal-*` in `src/styles/global.css`.
5. **Enable Direct Form Backend (Optional):**
   - Set `formEndpoint` in `src/data/site.ts` if RSI later wants server-submitted emails in addition to the built-in Email / WhatsApp / Copy flow.
