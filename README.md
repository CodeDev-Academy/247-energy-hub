# 247 Energy Hub — website

One-page marketing site for **247 Energy Hub**, a solar, inverter and CCTV company in
Gwarinpa, Abuja, Nigeria.

Built with React 19 and Vite. Plain CSS, no UI framework. The page is pre-rendered to
static HTML at build time, so it paints before JavaScript loads.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Vite build, then pre-renders the page into `dist/index.html` |
| `npm run preview` | Serves the built `dist/` folder locally |
| `npm run lint` | Runs Oxlint |

`npm run build` runs `vite build && node scripts/prerender.mjs`. The second step renders
the app with `renderToString`, injects the markup into `dist/index.html`, and marks the
JS bundle `fetchpriority="low"` because the content is already on screen.

## Project layout

```
index.html              Shell: meta tags, font preloads, JSON-LD
scripts/prerender.mjs   Pre-render step, runs after the Vite build
src/
  main.jsx              Hydrates pre-rendered markup, or renders in dev
  entry-server.jsx      renderToString entry used by the prerender script
  App.jsx               Page sections, mobile menu, quote form
  App.css               Layout, typography, hero entrance animation
  index.css             Font faces, page reset
public/
  fonts/                Self-hosted variable fonts (woff2)
  assets/               Logo, photos, responsive image variants
assets/img/             Original source photos (not served)
```

## Performance notes

Measured on a throttled mobile profile (1.6 Mbps, 150 ms RTT, 4x CPU slowdown):

- First contentful paint: ~1.1 s
- Largest contentful paint: ~1.1 s
- Cumulative layout shift: 0

Things that keep it fast, and are easy to break:

- **Fonts are self-hosted and preloaded.** Do not add Google Fonts links back in. The
  `opsz` axis was dropped from Source Serif 4 to halve the file size.
- **The hero `<h1>` animates `transform` only.** Chrome does not count an element at
  `opacity: 0` as painted, so fading the headline in would push LCP past 2 s.
- **The page is pre-rendered.** `dist/index.html` contains the full page. If you add a
  component that only works after hydration, it will look broken for the first moment.
- **Below-the-fold images use `loading="lazy"`** and responsive `srcset` variants.

## Deploying

The site is fully static. Any host can serve the `dist/` folder after `npm run build`.

Two configs are included, and you only need one of them:

**Vercel** — `vercel.json`. Import the repo at
[vercel.com/new](https://vercel.com/new). Vercel reads the build command and output
folder from the config, so there is nothing to fill in. Every push to `main` redeploys.

**Netlify** — `netlify.toml`. Import the repo at
[app.netlify.com/start](https://app.netlify.com/start), or drag the built `dist/` folder
onto [app.netlify.com/drop](https://app.netlify.com/drop) for a one-off upload.

Both configs set the caching that keeps repeat visits fast:

- `Cache-Control: public, max-age=31536000, immutable` for `/assets/*` and `/fonts/*`
- `Cache-Control: public, max-age=0, must-revalidate` for `index.html`

If you deploy somewhere else, copy those headers across. Compression (Brotli or gzip)
should be on by default.

### Note on GitHub Pages

GitHub Pages serves project sites from a subpath (`/<repo-name>/`), which needs
`base` in `vite.config.js` plus rewritten image paths. It is not configured here.

## Content notes

Some copy still needs client confirmation: the package specifications (kVA, panel and
battery counts), the "25-year panel warranty" claim, "Certified installers" and
"24/7 support". The photographs are licensed stand-ins from Wikimedia Commons, credited
in `public/assets/img/credits.json`.

## Contact

247 Energy Hub — Plot 106, 4th Avenue, Gwarinpa, Abuja
Phone: 0816 798 4003
