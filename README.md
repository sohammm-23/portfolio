# Soham Rawat — portfolio

Personal site for Soham Rawat: Next.js (App Router, static export), Tailwind CSS v4 and shadcn/ui. No server runtime — `next build` writes a static site to `out/` that can be deployed to Cloudflare Pages as-is.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build & checks

```bash
npm run lint
npx tsc --noEmit
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build   # static site in out/
npx serve out      # preview the exported site (any static file server works)
```

`NEXT_PUBLIC_SITE_URL` sets the origin used for canonical links and Open Graph URLs. It defaults to `http://localhost:3000`, so set it before building for production.

## What is where

| Path | What it does |
| --- | --- |
| `src/app/page.tsx` | Home: hero, Work, Projects, the globe, Elsewhere |
| `src/app/writing/page.tsx` | `/writing` (drafts + empty state, ready for real posts) |
| `src/app/layout.tsx` | Fonts (Inter, JetBrains Mono, Caveat), metadata, header/footer shell, theme provider |
| `src/app/opengraph-image.tsx` | 1200×630 Open Graph image generated with `next/og` at build time → `out/opengraph-image` |
| `src/app/icon.svg` | "SR" favicon |
| `src/components/site-header.tsx` | Nav with working keyboard shortcuts (`h` `w` `p` `b` `c`) + active state |
| `src/components/globe-section.tsx` / `globe-canvas.tsx` | Interactive globe, readout card, WebGL fallback |
| `src/components/theme-toggle.tsx` | Light / dark / system switch (shadcn DropdownMenu + Button) |
| `src/components/stat-note.tsx` | Hand-drawn arrow + note on the MailPilot stat |
| `src/lib/` | Content (`content.ts`, `portfolio.ts`), posts (`posts.ts`), time-zone helpers (`time.ts`) |
| `src/data/world.json` | Country outlines (Natural Earth 110m, via world-atlas, rounded to 2 decimals) for the globe |
| `public/cv.pdf` | CV |
| `public/_headers` | Cloudflare Pages headers (content type for the extensionless OG image, asset caching) |

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `h` | Home / back to top |
| `w` | Jump to Work (`/#work` from `/writing`) |
| `p` | Jump to Projects (`/#projects` from `/writing`) |
| `b` | Open `/writing` (or back to top of it) |
| `c` | Open the CV in a new tab |

Shortcuts are ignored while typing in inputs, with modifier keys held, or during IME composition.

## Personal touches

- **Live Chennai time** — "it's 7:42 pm in chennai" in the hero and footer, refreshed on each minute boundary (`Asia/Kolkata`).
- **Interactive 3D globe** — `react-globe.gl` + `tz-lookup`, lazy-loaded after hydration. A pin sits on Chennai by default; click or tap anywhere to drop a pin (labelled with the time zone's city, e.g. `BANGKOK`, or `OPEN OCEAN` for `Etc/GMT` zones) and see that place's local time, IANA time zone and difference from Chennai (open-ocean clicks show `UTC±N`). Drag to spin; it auto-rotates slowly after a couple of idle seconds (off under `prefers-reduced-motion`). Colours follow the light/dark theme. If WebGL is unavailable the globe is replaced by a note and Chennai's time still shows. `back to chennai` resets the pin.
- **Theme switch** — light / dark / system via `next-themes`, defaults to the system preference, persists in `localStorage`, no flash on load (inline script runs before paint).
- **Hand-drawn note** — an inline SVG arrow plus "all passing ✓" in Caveat under MailPilot's "1,272 tests" stat, in both themes. It sits in normal flow so it never overlaps other text.

## Adding a writing post

Edit `src/lib/posts.ts`. The `/writing` page renders published posts (title left, mono date right, optional summary below) and lists `draft: true` entries with a DRAFT tag and a muted "coming soon" date slot. When there are no published posts it shows the "first post soon_" empty state.

```ts
export const posts: Post[] = [
  {
    title: "Making an LLM automation tool prompt-injection safe",
    date: "Jan 2027",
    dateTime: "2027-01-14",
    summary: "One-line summary shown under the title.",
    href: "/writing/prompt-injection-safe/", // or an external URL
  },
  { title: "Sub-300 ms barge-in for phone voice agents", draft: true },
];
```

Published entries with an `href` become links; drafts stay plain text. Add the post page itself as another route under `src/app/writing/` when there is one to link to.

## Deploying to Cloudflare Pages

Static export is already configured in `next.config.ts` (`output: "export"`, `trailingSlash: true`, unoptimized images), so there is no adapter or server worker.

1. Push this repo to GitHub (when you are ready — this repo has no remote yet).
2. In the Cloudflare dashboard create a Pages project connected to the repo, or deploy directly:
   ```bash
   npm run build
   npx wrangler pages deploy out --project-name soham-portfolio
   ```
3. Build settings (if using Pages CI):
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variable:** `NEXT_PUBLIC_SITE_URL=https://<your-project>.pages.dev` (or your custom domain), plus `NODE_VERSION=22` if the default Node version is older.
4. `public/_headers` ships with the build and tells Pages to serve `/opengraph-image` as `image/png` (Next emits it without an extension) and to cache hashed assets.

`out/` is git-ignored; every deploy rebuilds it.

## Notes

- Routes are `/`, `/writing/`, `/cv.pdf`, `/icon.svg`, `/opengraph-image`. With `trailingSlash: true` each page is emitted as `<route>/index.html`.
- The globe's three.js / globe.gl / time-zone chunks are requested only in the browser after hydration, so they do not block first paint; see the build output and the network tab for their sizes.
