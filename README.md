# andrey.dev — personal site

A bento-grid personal site for Andrey Esipov, Principal PM at Microsoft.
Cream + warm-orange palette, four day-cycle themes (sunrise, day, sunset,
night), live Strava integration, and project detail pages for OneDrive,
Rallo, and Droplet.

## Stack

- Next.js 14 (App Router, static export → GitHub Pages)
- React 18 + TypeScript (strict)
- Tailwind CSS 3 with CSS-variable-driven semantic tokens
- Framer Motion for entrance animations + tilt
- `next/font/google` for Instrument Serif + Inter Tight
- Strava integration via a daily GitHub Action
- `@mapbox/polyline` to render the latest activity's route as SVG

## Content library — one source of truth

Every fact on the site lives in [`lib/content.ts`](lib/content.ts). The bento
cards, all three layout variants, the page metadata, the Person structured
data, and the social card all read from it, so nothing gets invented in one
place and left stale in another. Exports: `PERSON`, `SOCIALS`, `PROJECTS`,
`CREDENTIALS`, `FACTS`, `HOT_TAKES`, `NOW`, `NEWSLETTER`. If a fact is wrong,
fix it there once.

## Design tokens

Colors are semantic CSS variables (`--bg`, `--surface`, `--ink`, `--accent`,
`--sage`, …) defined per `data-theme` in [`app/globals.css`](app/globals.css)
and surfaced to Tailwind as `bg-bg`, `text-ink`, `bg-accent`, etc. in
[`tailwind.config.ts`](tailwind.config.ts). The four themes share token names
and only shift values, so components never hard-code a color. The brand
anchors are cream `#F4EFE6` and warm orange `#E8743C` (the `day` theme).

## Motion primitives

Small, reusable Framer Motion helpers live in `components/motion/`:

- `Reveal.tsx` — scroll/enter reveal wrapper
- `SplitText.tsx` — per-character/word staggered text
- `Magnetic.tsx` — pointer-follow magnetic hover (no-ops on reduced motion)
- `useLocalTime.ts` — live local-time hook

All motion honors `prefers-reduced-motion`.

## Layout variants

`/v1`, `/v2`, and `/v3` are temporary layout-comparison routes (backed by
`components/v1`, `components/v2`, `components/v3`) used to evaluate alternative
designs side by side. They are intentionally excluded from the sitemap and
disallowed in `robots.txt`, so they never get indexed. Remove them once a
direction is chosen.

## Technical foundation (SEO, social, a11y)

- `app/layout.tsx` — title template, description, canonical, Open Graph
  (`profile`), Twitter `summary_large_image`, robots, authors, keywords, and a
  JSON-LD `Person` graph (job title, employer, `sameAs` from `SOCIALS`,
  `alumniOf` from `CREDENTIALS`) — all driven from `lib/content.ts`.
- `public/og.png` — a designed 1200×630 social card (cream background, orange
  accent, name in Instrument Serif). It is a committed static PNG referenced
  explicitly from `openGraph.images` / `twitter.images`, so GitHub Pages serves
  it with the correct `image/png` content type (extensionless `next/og` route
  outputs get served as `application/octet-stream` on Pages and are rejected by
  some scrapers). The card was generated with `next/og` `ImageResponse`; see
  "Regenerating the social card" below.
- `app/sitemap.ts` / `app/robots.ts` — cover `/`, `/work`, `/rallo`,
  `/droplet`; exclude the `/v1`–`/v3` comparison routes.
- `app/manifest.ts` — web app manifest; `theme-color` is set for light and dark
  via the `viewport` export.
- Skip-to-content link + `#main-content` landmark wrapper in the root layout.
- `components/ThemeProvider.tsx` applies the saved theme in a pre-hydration
  inline script, so there is no flash of the wrong palette on hard reload.
- `components/MouseSpotlight.tsx` and `components/TileSounds.tsx` are ambient
  effects that no-op on coarse pointers and reduced motion. Tile sounds are
  **silent and opt-in only** — enable with
  `localStorage['andrey-tile-sounds'] = 'on'` (or a `tilesounds:toggle`
  event); they never autoplay and only create an `AudioContext` after a real
  user gesture.

## Regenerating the social card

`public/og.png` is a static asset so GitHub Pages serves it as `image/png`.
It was produced with `next/og` `ImageResponse` (which compiles and exports
cleanly under `output: 'export'`, but emits an extensionless file that Pages
mislabels as `application/octet-stream`). To regenerate after changing name,
role, or headline in `lib/content.ts`, drop a temporary `app/opengraph-image.tsx`
route that renders the card with `ImageResponse` (1200×630, cream `#F4EFE6`
background, orange `#E8743C` accent, name in Instrument Serif, role, headline,
URL, and location), run `npm run build`, copy `out/opengraph-image` to
`public/og.png`, then delete the temporary route and rebuild.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

To produce the static export shipped to GitHub Pages:

```bash
npm run build    # writes ./out
npx serve out    # smoke-test the static bundle
```

## Command palette

Press `⌘K` on Mac or `Ctrl+K` on Windows/Linux to open the command palette.
Use it to navigate between pages, switch themes, open social links, email, or
copy the email address.

## Strava integration

The "Out and about" card reads `public/data/strava-latest.json`, which is
refreshed nightly by a GitHub Action.

One-time setup:

1. At <https://www.strava.com/settings/api>, create an app. Set the
   Authorization Callback Domain to `localhost`.
2. Run `STRAVA_CLIENT_ID=… STRAVA_CLIENT_SECRET=… node scripts/strava-auth.mjs`
   and follow the prompts to get a long-lived refresh token.
3. In repo Settings → Secrets → Actions, add:
   - `STRAVA_CLIENT_ID`
   - `STRAVA_CLIENT_SECRET`
   - `STRAVA_REFRESH_TOKEN`

The `Strava sync` workflow fires daily at noon UTC and on manual dispatch.
It writes `public/data/strava-latest.json` and commits if the latest
activity changed.

If the JSON is missing or the latest activity is older than 30 days, the
card shows a graceful "Lacing up" empty state.

## Theme system

Four day-cycle themes: `sunrise` (orange-dominant, peach cream — the 6am
long-run mood), `day` (cream + orange), `sunset` (warm amber dusk), and
`night` (warm ink). All themes share the same token names (`--bg`,
`--surface`, `--accent`, `--sage`, etc.); values shift per `data-theme`
attribute on `<html>`.

The user's choice persists in `localStorage` under `andrey-theme`. First
visits respect `prefers-color-scheme`. A pre-hydration script applies the
saved theme synchronously to avoid a flash of the wrong palette.

## Project pages

- `/` — bento home
- `/work/` — OneDrive (work) detail page
- `/rallo/` — Rallo (personal AI tennis coach) detail page
- `/droplet/` — Droplet (water-saving Rain Bird controller) detail page

These detail pages use a shared `<ProjectDetail>` layout in
`components/ProjectDetail.tsx`.

## Deployment

GitHub Pages, deployed from GitHub Actions (`.github/workflows/deploy.yml`).
Pushes to `main` build the static export and publish via `actions/deploy-pages`.

To enable Pages with the Actions source for the first time:

```bash
gh api repos/andrey-esipov/andrey-esipov.github.io/pages \
  -X POST -f build_type=workflow
```

## Project structure

```
app/
  layout.tsx           root layout (fonts, theme, metadata, JSON-LD, skip link)
  page.tsx             home → <Site />
  sitemap.ts           /, /work, /rallo, /droplet
  robots.ts            allow all, disallow /v1–/v3
  manifest.ts          web app manifest
  droplet/page.tsx     Droplet detail page
  rallo/page.tsx       Rallo detail page
  work/page.tsx        OneDrive detail page
  v1|v2|v3/page.tsx    temporary layout-comparison routes (noindex)
  globals.css          CSS variables for 4 day-cycle themes + base
  fonts.ts             Instrument Serif + Inter Tight
lib/
  content.ts           single source of truth for every fact
components/
  Site.tsx             top-level: TopNav + draggable BentoGrid
  TopNav.tsx           pill nav: filters + theme toggle + command + contact
  ThemeToggle.tsx      compact day-cycle theme switcher (lives in the nav)
  BentoGrid.tsx        responsive bento grid (1 / 6 / 4 cols)
  ThemeProvider.tsx    4-theme day-cycle context + pre-hydration script
  MouseSpotlight.tsx   soft cursor-following glow (opt-out on reduced motion)
  TileSounds.tsx       opt-in, silent-by-default tile interaction sounds
  command/             command palette components
  motion/              reveal / split-text / magnetic / local-time helpers
  v1, v2, v3/          components for the layout-comparison routes
  ProjectDetail.tsx    shared detail-page layout
  ui/
    Card.tsx           shared card primitive
    PillToggle.tsx     segmented pill (used by nav filters + theme toggle)
    ProjectButton.tsx  animated learn-more pill on project tiles
  cards/
    BioCard.tsx        avatar, intro, wave-hello easter egg
    WorkCard.tsx       OneDrive, links to /work
    RalloCard.tsx      Rallo, real app screenshots, links to /rallo
    DropletCard.tsx    Droplet, links to /droplet
    StravaCard.tsx     latest activity, route polyline
    LocationCard.tsx   Nashville map tile
    EducationCard.tsx  schools / "always studying"
    NowCard.tsx        what I'm building / reading / listening
    HotTakesCard.tsx   rotating one-line opinions
    CoffeeCard.tsx     espresso counter easter egg
    NewsletterCard.tsx "hands on" newsletter teaser
  visuals/
    DropletGlyph.tsx       bespoke Droplet teardrop brand mark
    RoutePolyline.tsx      decoded Strava polyline → SVG
    MapPolylineOverlay.tsx route overlay for the location map
public/
  avatar.png           the 3D portrait
  icon.png             favicon / touch icon source
  og.png               1200×630 social card
  data/
    strava-latest.json refreshed by GitHub Action
scripts/
  fetch-strava.mjs     daily fetch via refresh token
  strava-auth.mjs      one-time OAuth helper
.github/workflows/
  deploy.yml           build + deploy to Pages
  strava-sync.yml      daily Strava refresh
```
