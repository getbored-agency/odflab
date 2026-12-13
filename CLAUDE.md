# ODF Lab — site (context for Claude Code)

Merch design & production studio site. Owner writes in Russian — reply in Russian, short.

## Stack
- `web/` — Astro 7 (static + Vercel adapter for `/api/lead`), deployed to Vercel project `odflab` (team `getbored`), root dir `web`.
- `studio/` — Sanity Studio, project `07yapcxw`, dataset `production`. `npm run seed` imports starter content.
- Design source: Figma file `cAysrCGwYlU2jUtYGNrypD`, page "website" (each page = section with desktop 1440 / tablet 834 / mobile 402 frames), design system section "design system".
- Work branch: `dev` (no `main` yet). Vercel auto-deploy may need the Git connection checked in project settings.

## Locales
`en` default at `/`, `uk` at `/uk/`, `ru` at `/ru/`. Routes live in `web/src/pages/[...lang]/` (`langPaths()` in `lib/paths.ts`).
All copy: `data/content.ts` (global + home + seeds), `data/pages.ts` (inner pages), `data/catalog.ts` (products, collections, posts, long-form case/article blocks). Every string is `{ en, uk, ru }`.
Sanity fetch in `lib/sanity.ts` falls back to these seeds when the dataset is empty/unreachable (`SANITY_OFFLINE=1` skips fetching locally).

## CSS system (Timur's Webflow-derived — follow strictly)
- `styles/tokens.css`: Figma variables → `--_swatches---*`, `--_theme---*`, `--_sizes---*`, `--_typography---*`.
  Headings use per-mode `clamp()` (desktop 1440 / tablet ≤991 834 / mobile ≤767 402). Body/labels fixed rem. Root 16px.
- Units: rem for spacing/sizes, clamp for headings, vw for artboard-tied decor (comment px @1440), ch for text measure, svh/dvh for screens, px only for hairlines/radii.
- Classes: `[page]_[component]_[element]`, shared `global_*`, small UI `g_*`, modifiers `is-*`, Client-First utilities in `styles/utilities.css`. No generic names, no Tailwind.
- Containers have no max-width (fluid like the artboard). Grid: 12 cols, margin 16, gutter 8; three main columns = 464 @1440.
- Radius by element width (Relume rule): ≥2 per row/wide → `--_sizes---radius--main` (12/10/8); 3 per row → `small` (6/5/4); 4+ per row → `xsmall` (4/3/2). Buttons 2px. Full-screen photos: none. `CardGrid` sets `--card-radius` by columns.
- Inner spacing must be smaller than outer spacing. Mobile: sliders ≈1.25 cards, otherwise 1 card per row; item grids 2 cols with 1/2 toggle; buttons full width. Hover sections → accordions on tablet/mobile.

## Motion (GSAP — use GSAP and GSAP-compatible tools for every animation)
- `scripts/motion.ts`: Lenis smooth scroll on the GSAP ticker (desktop only); ScrollTrigger for `[data-parallax]` (+ `data-parallax-speed`), footer reveal (`[data-footer-reveal]`), fades (body copy, `[data-reveal="clip"]`), `[data-reveal="rule"]`, `svg[data-figure]`; headings/labels use the layout-neutral "scramble" (real letters stay in the flow, glyphs are an overlay).
- `scripts/transition.ts`: Astro `ClientRouter` + custom swap. Vertical strips (7 desktop / 4 phone, on `<html>`) rise a little out of step while the next page is fetched, the logo shows, the document is swapped behind them, we wait for fonts and first-screen images, then the strips leave upwards unevenly and reveals start. Only the strips move, never a page.
- `scripts/page.ts`: `onPage(init)` re-runs a script after every swap (pass its `signal` to window/document listeners); `onReady(fn)` waits for the loader / transition. Every component `<script>` must use `onPage` — module scripts run only once under the router.
- `scripts/accordion.ts`: `detailsAccordion`, `tweenHeight` (FAQ, About pillars, HoverList on tablet/mobile).
- First-visit loader is CSS (starts before JS), markup + inline script in `BaseLayout`.
- `lite` (page.ts: touch or ≤767px): no scramble, parallax or footer scrub — fades only.
- All off with prefers-reduced-motion.

## Site lock
`npm run build` = `astro build && node scripts/site-lock.mjs`: installs `scripts/site-gate.js` as Vercel Edge Middleware in front of every route. While `SITE_PASSWORD` is set in Vercel, visitors get the holding screen (Telegram button + password). Delete the variable and redeploy to launch. Domain: odf-lab.com (GoDaddy DNS → Vercel).

## Catalog switch
`src/data/flags.ts` `CATALOG_OPEN` (now false — no real product photos yet): catalog/product/collection pages are not built, their links leave header, footer and home (HomeCollection hidden, HomeCatalog shows categories as plain cards without links or the catalog button, hero CTA → Services), and `scripts/catalog-lock.mjs` adds a Vercel 302 from those URLs to the language's home. Set to true to reopen.

## Assets
- Blueprint figures: `public/figures/*.svg` (three symbols: body / tint / lines), traced with potrace from the Figma artwork upscaled 4× (Magnific) so the lines stay crisp; drawn by `components/global/Figure.astro`, names in `data/figures.ts`.
- Cyrillic: Sofia Sans defaults to Bulgarian letterforms; patched subsets in `public/fonts` (see `scripts/patch-cyrillic-font.py`) are loaded from `base.css`.
- Photos: 35mm film look (Magnific). Decorative = factory under fluorescent light, green cast, grain (no extra blur / crushed shadows — owner found that too gloomy). Product = clean light-grey studio, garments slightly creased/lived-in (1500×2000). `lib/images.ts` `thumb()` → `public/images/thumbs`.

## Components
`components/global/`: Button, Icon, Header (burger dialog on ≤991), Footer, Section, SectionHeader, PageHero, PhotoHero, CardGrid, CategoryCard, ProductCard, Toolbar (search/chips/sort/view, filters `[data-item]` inside `[data-filter-root]`), HoverList, KeyRows, Prose, Pagination, SliderNav.
`components/sections/Home*.astro` — home; `components/pages/*Page.astro` — inner pages.

## Verify before pushing
`cd web && SANITY_OFFLINE=1 npx astro build`, then screenshot 1440 / 834 / 402 and compare with Figma frames.

## Open items
- Placeholder content (client logos, reviews, case stories except "community-drop", articles except "screen-print-vs-dtf", product data) — replace via Sanity.
- `/docs/*.pdf` files don't exist yet.
- Lead form UI not built (API `/api/lead` → Telegram via `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`).
