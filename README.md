# ODF Lab — website

Monorepo:

```
studio/  — Sanity Studio (project 07yapcxw, dataset production)
web/     — site on Astro, deployed to Vercel (root directory: web)
```

## Web

```bash
cd web
cp .env.example .env    # fill TELEGRAM_* locally if you test the lead form
npm install
npm run dev             # http://localhost:4321
npm run build
```

- Locales: `uk` (default, `/`) and `en` (`/en/`). Strings: `web/src/data/content.ts`.
- Collections (categories, products, cases, reviews, FAQ, clients) come from Sanity at build time.
  If Sanity is empty or unreachable, the seed in `content.ts` is used.
- Leads: `POST /api/lead` → Telegram (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` in Vercel).

### CSS system

Timur's Webflow-derived system (see `web/src/styles/`):

- `tokens.css` — Figma variables: swatches → theme tokens, spacing scale (rem), section padding,
  radii, fluid headings (`clamp()` per mode: desktop 1440 / tablet 834 / mobile 402).
- `utilities.css` — Client-First utilities (`padding-global`, `container-large`, `heading-style-h1`, …).
- Component classes: `[page]_[component]_[element]` (`home_hero_title`), shared `global_*`, small UI `g_*`,
  modifiers `is-*`.
- Breakpoints: tablet ≤ 991px, mobile ≤ 767px. Containers have no max-width (fluid like the artboard).

## Studio

```bash
cd studio
npm install
npx sanity login
npm run dev       # http://localhost:3333
npm run seed      # one-time: import starter content + images from web/public/images
npm run deploy    # publish to https://odflab.sanity.studio
```

After the first deploy add CORS origins in sanity.io/manage → API → CORS:
`http://localhost:4321`, the Vercel domain and the production domain.

To rebuild the site on publish: create a Deploy Hook in Vercel (Settings → Git → Deploy Hooks) and add it
as a webhook in sanity.io/manage → API → Webhooks (trigger: create / update / delete).

## Images

`web/public/images/` — exported from Figma (`cAysrCGwYlU2jUtYGNrypD`, page "website", frame home-desktop).
Client logos, review photos and case previews are placeholders — replace them in Sanity.
