# Bibhu Acharya — *"The Hidden Sun"* Website Redesign

> *"A traveller still walking the path."*  
> Exploring life, wisdom, human potential and the extraordinary within the ordinary.

Static-first Astro v5 literary home for author **Bibhu Acharya**, built around the upcoming release of *1600 Mega Joules: Awaken the Hidden Sun Within* (17 December 2026).

---

## Highlights

- **Interactive Three.js Hero (`Hero3D`):** Custom GLSL 3D sun rising and dipping along an undulating dark sea horizon (`#0A0F14` / `#2C5364` / `#C9A84C`) with passive `±2°` pointer/scroll parallax. Loads dynamically only when in-viewport and idle, and falls back to responsive WebP posters when `prefers-reduced-motion: reduce`, `save-data`, or `deviceMemory < 4` is active.
- **Dual-Theme Design System:** **Night Harbor** (dark default) and **Dawn Paper** (light mode toggle + `prefers-color-scheme`) with WCAG AA/AAA contrast tokens and self-hosted Latin `.woff2` subsets (`Cormorant Garamond`, `Inter`, `Literata`).
- **The Lighthouse Newsletter:** Single-field email capture across Home, Book pages, Article endings, and the global Footer, backed by inline validation and toast notifications.
- **Dedicated Literary Experiences:**
  - **About (`/about`):** *The Two Horizons* — maritime-to-literary vertical timeline, Reader Mode narrative, credentials, and languages.
  - **Books (`/books`, `/books/[slug]`):** *The Workshop* — *1600 Mega Joules* live countdown to `17 December 2026` plus forthcoming works.
  - **Journal (`/journal`, `/journal/[slug]`):** 12-column editorial grid with topic filters, reading progress bar, drop caps, and Reader Mode articles.
  - **Poems (`/poems`):** Draggable and keyboard-rotatable *Ten Awakenings* compass wheel + full-screen Reader Overlay (`A-`/`A+` font stepper, SVG progress ring, share link, `Escape` close).
  - **Studio (`/studio`):** Media correspondence form + Press Kit with `50 / 100 / 200`-word author bio tabs.
- **SEO & Static Readiness:** `1200×630` Open Graph PNG cards, Schema.org JSON-LD (`Person`, `WebSite`, `Book`, `Article`, `CollectionPage`), `@astrojs/sitemap`, `robots.txt`, and `301` legacy `.html` redirects (`netlify.toml` & `vercel.json`).

---

## Prerequisites

- **Node.js** `v18+` (developed and verified on `v24.23.0` LTS) and **npm**
- **Git** (for cloning and pushing to GitHub)

---

## Local Installation & Running

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo>.git
   cd <your-repo>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the local development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:4321/` in your browser *(if port `4321` is occupied, Astro prints the next available port in the terminal)*.

4. **Build and preview the production static site**
   ```bash
   npm run build
   npm run preview
   ```
   The static build output is written to `dist/`.

---

## Scripts & Verification

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Astro dev server with HMR |
| `npm run build` | Build production static site into `dist/` |
| `npm run preview` | Preview the built `dist/` folder locally |
| `npm run check` | Run Astro type & template diagnostics |
| `node tests/webglGuard.test.mjs` | Run unit tests for WebGL fallback guards (`reduced-motion`, `save-data`, `deviceMemory`, missing WebGL) |
| `node scripts/generate-og.mjs` | Regenerate `1200×630` Open Graph PNG cards in `public/og/` |
| `node scripts/audit-phase6.mjs` | Run Chrome `axe-core` WCAG 2.1 AA + contrast, `320px` overflow, keyboard, and 4-placement email checks against `dist/` |
| `node scripts/run-lighthouse.mjs` | Run Google Lighthouse (Desktop & Mobile) against `dist/` |

---

## Project Structure

```text
├── public/
│   ├── fonts/                 # Self-hosted Latin .woff2 fonts (Cormorant Garamond, Inter, Literata)
│   ├── images/                # Hero sun-over-sea SVG & responsive WebP posters
│   ├── og/                    # Generated 1200x630 PNG Open Graph social cards
│   ├── favicon.svg
│   └── robots.txt
├── scripts/
│   ├── audit-phase6.mjs       # Automated axe-core, 320px, keyboard, email & WebGL fallback audit
│   ├── generate-og.mjs        # Sharp-powered OG PNG generator
│   └── run-lighthouse.mjs     # Desktop & Mobile Lighthouse runner
├── src/
│   ├── components/            # Header, Footer, Hero3D, HeroSection, NewsletterStrip, BooksPreview, AwakeningsWheel, etc.
│   ├── content/               # Typed data modules: books.ts, poems.ts, journal.ts
│   ├── data/                  # Authoritative copy & bio data: site.ts, about.ts
│   ├── layouts/               # BaseLayout.astro (themes, OG, JSON-LD, drawer, toast)
│   ├── lib/                   # heroScene.ts, webglGuard.ts, motion.ts, countdown.ts, forms.ts, seo.ts, analytics.ts, toast.ts
│   ├── pages/                 # index, about, books (+ [slug]), journal (+ [slug]), poems, studio, 404
│   └── styles/                # tokens.css, global.css, fonts.css
├── tests/
│   └── webglGuard.test.mjs
├── astro.config.mjs
├── netlify.toml               # Netlify build, preview noindex header, and legacy 301 redirects
└── vercel.json                # Vercel legacy .html 301 redirects for production cutover
```

---

## Publishing to GitHub & Collaborating

### 1. First-Time Git Setup (Windows)

If Git is not yet installed, open PowerShell and run:

```powershell
winget install --id Git.Git -e --source winget
```

Restart PowerShell, then configure your identity once:

```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### 2. Push This Project to a New GitHub Repo

1. Create an empty repository at [github.com/new](https://github.com/new) (leave README, `.gitignore`, and license unchecked).
2. From the project root, initialize and push:

   ```powershell
   git init -b main
   git add .
   git commit -m "Initial Hidden Sun redesign"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

> `.gitignore` already excludes `node_modules/`, `dist/`, `.astro/`, `.netlify/`, and `.env*` files.

### 3. Invite Collaborators & Edit Together

- **GitHub Collaboration:** Go to **Settings → Collaborators → Add people** on GitHub and invite your collaborator. They can run `git clone`, `npm install`, and `npm run dev`, then share changes via `git pull` / `git push` or Pull Requests.
- **Real-Time Simultaneous Editing:** Open the project in **VS Code**, install the **Live Share** extension (`ms-vsliveshare.vsliveshare`), click **Share**, and send the link to your collaborator so both of you can edit files together in real time before committing to GitHub.
- **Auto-Updating Previews:** Connect your GitHub repository in **Netlify** or **Vercel** so every push to `main` or Pull Request builds an updated shareable preview link automatically.

---

## Pre-Launch Author Checklist (`[PLACEHOLDER]` Items)

Search for `[PLACEHOLDER` across `src/` before production cutover, and update:

1. **Form Endpoints (`src/lib/forms.ts`):** Set `FORMS_CONFIG.newsletterEndpoint` (Buttondown / Mailchimp / ConvertKit) and `FORMS_CONFIG.contactEndpoint`, then test a live submission.
2. **Author Portrait & Media (`src/pages/about.astro`, `src/pages/studio.astro`):** Add the author portrait photo, press kit PDF, and official social channel links.
3. **Books (`src/content/books.ts`):** Add cover artwork, epigraphs/excerpts, and launch retailer links.
4. **Poems (`src/content/poems.ts`):** Fill in the remaining 7 poem titles and full poem texts for *The Ten Awakenings*.
5. **Journal (`src/content/journal.ts`):** Populate archived essays and publication dates.
6. **Analytics (`src/lib/analytics.ts`):** Optionally switch `ANALYTICS_CONFIG.provider` from `'none'` to `'plausible'`.
7. **Preview Badge (`src/components/Footer.astro`):** Remove the `Preview build — not the live site` note when promoting to the live `bibhuacharya.com` domain (and update/remove the preview `X-Robots-Tag: noindex, nofollow` header in `netlify.toml` if hosting production on Netlify).

---

## License

© 2026 Bibhu Acharya. All rights reserved.
