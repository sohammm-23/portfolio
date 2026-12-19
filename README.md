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
| `src/app/page.tsx` | Home: two-column hero (intro + globe), Work (animated timeline), Projects (the 4 featured, 2 × 2 grid, open on the page), Elsewhere (4 across) |
| `src/app/projects/page.tsx` | `/projects`: all projects as an open list — featured first (with stats), then the rest (title, year, one-liner, stack, code / live links) |
| `src/app/writing/page.tsx` | `/writing` (two-column on desktop, drafts + empty state, ready for real posts) |
| `src/app/layout.tsx` | Fonts (Inter, JetBrains Mono, Caveat), metadata, header/footer shell, theme provider |
| `src/app/opengraph-image.tsx` | 1200×630 Open Graph image generated with `next/og` at build time → `out/opengraph-image` |
| `src/app/icon.svg` | "SR" favicon |
| `src/components/work-timeline.tsx` | Work as a vertical timeline: amber line fills as you scroll, each role lights up as it reaches mid-screen, optional stats count up. Prerendered fully lit (works without JS); still under `prefers-reduced-motion` |
| `src/components/work-visuals.tsx` | Per-role animated illustrations (bus route with live ETA for Consilio, image classifier for IOCL); decorative, animate only while on screen |
| `src/components/chrome-orb.tsx` | Site mark beside the name in the header: a 28px animated liquid-chrome orb (pure SVG noise filter, no image), greyscale at rest, brand-tinted on hover/focus, still under `prefers-reduced-motion` |
| `src/components/site-header.tsx` | Chrome orb + name, plain-word nav + theme toggle; `kbd` chips appear on hover/focus; keyboard shortcuts (`h` `w` `p` `b` `c`) work globally, with a "press h w p b c" hint in the footer |
| `src/components/globe-section.tsx` / `globe-canvas.tsx` | Hero globe panel: globe canvas, live readout strip, WebGL fallback |
| `src/components/theme-toggle.tsx` | Light / dark / system switch (shadcn DropdownMenu + Button) |
| `src/components/ui/` | shadcn/ui components used here: Button, DropdownMenu, Kbd |
| `src/components/stat-note.tsx` | Hand-drawn arrow + note on the MailPilot stat |
| `src/data/projects.ts` | Every project (typed `Project[]` with a `featured` flag); featured ones lead the home page and `/projects` |
| `src/lib/` | Site copy (`content.ts`), work + elsewhere (`portfolio.ts`), posts (`posts.ts`), time-zone helpers (`time.ts`) |
| `src/data/world.json` | Country outlines (Natural Earth 110m, via world-atlas, rounded to 2 decimals) for the globe |
| `public/cv.pdf` | CV |
| `public/_headers` | Cloudflare Pages headers (content type for the extensionless OG image, asset caching) |

## Layout, colour & type

- **Wide, single container:** `max-w-[960px]` with comfortable side padding. Desktop uses the width with columns — hero (intro left, globe right), Work in 2 columns, the four featured Projects as a 2 × 2 grid, Elsewhere in 4 columns, `/projects` and `/writing` as intro + list. Below `lg` (1024px) it steps down (tablet: 2-column Work, single-column projects; mobile ≤640px: everything single column). The `/writing` post list keeps a readable measure.
- **Open typography:** the Projects entries sit directly on the page background in a 2 × 2 grid (no card borders, fills, shadows or leader lines between name and stat — only the stat, stack tags and the hand-drawn note). Work and Elsewhere are separated by whitespace and dashed hairlines. The few remaining surfaces are functional: the sticky translucent topbar, the globe readout strip, the theme dropdown menu, `kbd` chips and the status pill.
- **Backgrounds:** painted on a fixed viewport layer (`body::before`) so long pages never band or repeat.
  - Dark: espresso → near-black diagonal gradient (`#080706 → #241912 → #0c0a09`) with a soft warm amber-brown glow at the top (`rgba(196, 112, 58, 0.22)`), inspired by the colour mood of asrvd.dev (zinc-950 → stone-900 → neutral-950).
  - Light: warm stone gradient (`#e8e2da → #cfc7bc → #ddd6cc`) with a soft cream glow at the top.
  - Accent: burnt orange `#c2410c` (light) / amber-orange `#fb923c` (dark); text `#1c1917` / `#f6f3ef`; muted `#5a534b` / `#aaa096`; hairlines `rgba(28,25,23,.15)` / `rgba(240,230,218,.14)`.
- **Type:** Inter for prose, nav and titles; JetBrains Mono only for stats, dates, stack tags and the globe's time readout; Caveat for the hand-drawn note. Weights are kept light: body regular (400), titles and section labels medium (500), stats semibold (600), hero name semibold (600).

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `h` | Home / back to top |
| `w` | Jump to Work on the home page (`/#work` from other pages) |
| `p` | Open `/projects` (same as clicking "projects" in the nav) |
| `b` | Open `/writing` (or back to top of it) |
| `c` | Open the CV in a new tab |

Shortcuts are ignored while typing in inputs, with modifier keys held, or during IME composition.

## Personal touches

- **Live Chennai time** — "It's 7:42 pm in Chennai" in the hero and footer, refreshed on each minute boundary (`Asia/Kolkata`).
- **Interactive 3D globe** — `react-globe.gl` + `tz-lookup`, lazy-loaded after hydration. A pin sits on Chennai by default; click or tap anywhere to drop a pin (labelled with the time zone's city, e.g. `BANGKOK`, or `OPEN OCEAN` for `Etc/GMT` zones) and see that place's local time, IANA time zone and difference from Chennai (open-ocean clicks show `UTC±N`). Drag to spin; it auto-rotates slowly after a couple of idle seconds (off under `prefers-reduced-motion`). Colours follow the light/dark theme. If WebGL is unavailable the globe is replaced by a note and Chennai's time still shows. `Back to Chennai` resets the pin.
- **Theme switch** — light / dark / system via `next-themes`, defaults to the system preference, persists in `localStorage`, no flash on load (inline script runs before paint).
- **Hand-drawn note** — an inline SVG arrow plus "all passing ✓" in Caveat under MailPilot's "1,272 tests" stat, in both themes. It sits in normal flow so it never overlaps other text.

## Editing work experience

Roles live in `src/lib/portfolio.ts` (`work`). Each `WorkItem` has `org`, `role`, `dates`, `dateTime`, `description`, plus optional:

- `stack`: lowercase tags shown as chips
- `stats`: `[{ value: "120+", label: "buses tracked" }]`; the number part counts up when the role lights up. Only add real figures.
- `visual`: `"bus-tracker"` or `"classifier"` to show that role's animated illustration (add new ones in `work-visuals.tsx`)

## Adding or editing a project

Everything shown under Projects lives in `src/data/projects.ts`. Each entry is a `Project`:

| Field | Notes |
| --- | --- |
| `name`, `description`, `stack` | Display name, one-line description, lowercase stack tags |
| `repoUrl` | Public GitHub repo — the project name, "View repo ↗" and "code ↗" link here (new tab) |
| `live` | Optional `{ url, label }` for a public live/demo/report link |
| `stat` | Optional concrete number taken from the repo's README or code (shown on the home page and `/projects`) |
| `note` | Optional handwritten annotation under the stat (home page) |
| `year` | Repo year |
| `featured` | `true` → shown on the home page (array order = 01–04) and first on `/projects` |

Only add facts that are in the repo itself, and keep private repos out (visitors would get a 404). The four featured entries drive the home page; `moreProjects` (everything with `featured: false`) follows them on `/projects`, in array order.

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
