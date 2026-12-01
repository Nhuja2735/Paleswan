# Paleswan

Website for Paleswan, a social service organization in Nepal (education, cultural preservation, environment).

Static site: every route is prerendered to HTML at build time and then hydrated by React.

## Stack

- [Vite](https://vite.dev) + React 19 + TypeScript (strict)
- [vite-react-ssg](https://github.com/Daydreamer-riri/vite-react-ssg) for build-time prerendering, with React Router v6 data routes (vite-react-ssg does not support React Router v7)
- Tailwind CSS v4 via `@tailwindcss/vite`, CSS-first config in `src/index.css` (no `tailwind.config.js`)
- Inter and Outfit variable fonts from Fontsource (latin subset)
- ESLint 9 flat config with typescript-eslint, react-hooks and react-refresh

## Scripts

```bash
npm install
npm run dev        # dev server with SSR, http://localhost:5173
npm run build      # prerender every route into dist/
npm run preview    # serve dist/ like a static host, http://localhost:4173
npm run lint
npm run typecheck
```

## Configuration

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Production origin, e.g. `https://paleswan.org`. Used for canonical URLs, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt`. If unset, the build warns and falls back to `http://localhost:4173`. |

Copy `.env.example` to `.env.production` (or set the variable in your host's build settings).

## Project structure

```
index.html                 HTML shell (lang, charset, viewport, favicon)
vite.config.ts             Vite + SSG options, sitemap/robots/404 generation, preview routing
public/                    logo.png, favicon.ico, robots.txt (Sitemap line appended at build)
src/
  main.tsx                 SSG entry (ViteReactSSG)
  routes.tsx               Route objects; pages are lazy-loaded
  index.css                Tailwind import, @theme design tokens, base styles
  config/site.ts           Site name, default title/description, OG image, contact details
  components/layout/       Layout, Navbar, Footer, ScrollToTop
  components/ui/           Button, Container, Section, PageHeader, Seo
  pages/                   Home, About, Programs, Events, Team, Contact, NotFound
  data/                    events, team, programs, stats (typed content)
  types/                   Shared TypeScript types
  lib/                     cn(), URL helpers, contact form logic
```

## Styling conventions

- Use the tokens in `src/index.css` (`bg-brand`, `text-gold`, `shadow-md`, `rounded`, …). The default Tailwind palette and scales are switched off on purpose.
- Breakpoints are desktop-first and inclusive, copied from the original CSS: `max-laptop:` (≤ 968px) and `max-tablet:` (≤ 768px).
- Tailwind preflight is not loaded. The site uses its own small reset in `@layer base`.

## Deployment

Upload `dist/` to any static host. Each route is a folder with an `index.html` (`/about` → `about/index.html`), and `404.html` is the not-found page.

- **Netlify, Cloudflare Pages, GitHub Pages:** work as-is; `404.html` is picked up automatically.
- **Vercel:** works as-is; `404.html` is used for unknown routes.
- **nginx:** `try_files $uri $uri/index.html =404; error_page 404 /404.html;`

Don't add an SPA rewrite such as `/* → /index.html`. It would serve the Home page's HTML for every route and break per-page SEO and hydration.

## Contact form

The form validates input on the client and calls `submitContact()` in `src/lib/contact.ts`. That function is a stub: it logs the payload and resolves. Nothing is sent. Replace its body with a real request when an endpoint exists; the TODO there shows the expected shape.
