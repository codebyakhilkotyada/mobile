# Akhil Kotyada — Portfolio (Pure HTML / CSS / JS)

A from-scratch vanilla rewrite of the React portfolio. Same design tokens, same animations, same Supabase backend.

## Stack
- HTML5 (semantic, single-page with anchor sections)
- Tailwind CSS v3 (compiled via Tailwind CLI to `css/style.css`)
- Bootstrap 5 grid utilities (CDN, used selectively)
- Vanilla JavaScript (ES modules, no framework)
- GSAP 3.12 + ScrollTrigger (CDN) — entrance + ambient animations
- Motion One (CDN) — available globally for additional motion if needed
- Lucide icons (CDN UMD)
- Supabase JS v2 (CDN UMD) — `js/supabase.js`
- EmailJS (CDN) — contact form dual-send

## Folder structure
```
project/
├── index.html
├── package.json              ← Tailwind CLI build only
├── tailwind.config.js
├── src/input.css             ← source → compiled to css/style.css
├── css/style.css             ← built artifact (committed)
├── js/
│   ├── main.js               ← entry, wires modules
│   ├── config.js             ← Supabase URL + anon key + EmailJS keys
│   ├── supabase.js           ← Supabase client init
│   ├── store.js              ← portfolio data fetch + pub/sub
│   ├── cursor.js             ← custom cursor (desktop)
│   ├── navbar.js             ← scroll glass, mobile menu, secret admin
│   ├── hero.js               ← typing, particles, photo
│   ├── skills.js             ← animated skill bars + counters
│   ├── projects.js           ← cards + lightbox trigger
│   ├── carousel.js           ← image lightbox carousel
│   ├── services.js           ← services grid
│   ├── contact.js            ← form + EmailJS dual send
│   ├── admin.js              ← admin panel (CRUD against Supabase)
│   ├── reveal.js             ← IntersectionObserver scroll-reveal
│   └── toast.js              ← lightweight toast utility
├── assets/
│   ├── favicon.svg
│   └── projects/             ← default project screenshots
└── sql/                      ← Supabase migration(s) — same schema
```

## Build & run

```bash
# 1. Install Tailwind CLI (one-time)
npm install

# 2. Build CSS
npm run build:css

# 3. Serve (any static server works)
npm run serve
# or:  python3 -m http.server 3000
```

`css/style.css` is checked in already, so the site works without a build step too — `npm run build:css` is only needed when you change `src/input.css` or HTML/JS class names.

## Deploying

Any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages):

- **Vercel** → import the folder; framework preset = `Other`; build command = `npm run build:css`; output dir = `.`
- **Netlify** → drag-and-drop the folder; build command = `npm run build:css`; publish dir = `.`
- **GitHub Pages** → push the folder; Pages serves `index.html` from root.

## Admin access

Hover the **AK** logo in the navbar and type `akhil`. Enter password `akhil2024` to open the admin panel.

## Supabase backend

The schema, RLS policies, and storage bucket are unchanged from the React version. SQL is in `sql/`. The same anon URL + key are used; all CRUD goes through the official `@supabase/supabase-js` client.
