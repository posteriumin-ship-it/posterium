# Posterium — Claude Project Context

## What this project is

Current positioning note: Posterium public site is now focused on custom automotive posters. Model car catalog code is legacy/internal and should not be public-facing unless explicitly reactivated.

Posterium is a premium automotive poster and scale model website. It serves two distinct product worlds:

1. **Poster World** — Custom editorial automotive posters (digital and physical)
2. **Model World** — Collector die-cast metal models and assembly kit models

The site has a bespoke editorial tone: Serbian-language content, premium automotive brand direction, handcrafted feel. It is **not** a generic ecommerce template.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15, App Router |
| React | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 — tokens in `app/globals.css` |
| Database | PostgreSQL via Neon (`postgres` package) |
| Fonts | Fraunces (serif), Inter (sans), JetBrains Mono (mono), Oswald (display) |
| Image formats | avif, webp via `next/image` |

---

## Brand / Design Constraints

**Never violate these:**

- Deep teal: `#264653` (ink-soft)
- Warm cream: `#FFF5EA` (paper-warm)
- Burnt orange/accent: `#E76F51` (accent)
- Carbon / dark: `#0F1013` (model world background)
- Ivory: `#DCCFAE` (model world text)

- All design tokens live in `app/globals.css` under `@theme`. Do not redefine them in components.
- Do not add pure `#FFFFFF` or `#000000` backgrounds unless already in use.
- Do not change the editorial, premium, handcrafted tone.
- Do not remove the Gate (`/`) concept without a strong technical reason.
- Do not introduce GSAP, Framer Motion, Prisma, shadcn, or any other heavy library without explicit approval.
- Keep Serbian language copy as-is in all routes except owner (which uses Serbian too).
- Preserve Serbian diacritics (`š č ć ž đ`) throughout — `latin-ext` font subsets are required.

---

## Route Map

### Public routes
```
/                     Gate — dual-entry (Posteri | Modeli)
/posteri              Poster World landing
/get-started          Poster start (alias target)
/kreni                Alias → redirects to /get-started
/posteri/napravi      Order flow (bridge to live Posterium site)
/posteri/about        About Posterium posteri
/posteri/help         Poster help
/posteri/photo-guide  Photo guide for poster customers
/products/[slug]      Poster product pages (7 static products)
/modeli               Model World landing
/modeli/metalni       Metal models listing
/modeli/sklapanje     Assembly kit listing
/modeli/metalni/[slug]    Metal model product page
/modeli/sklapanje/[slug]  Kit model product page
/modeli/upit/[category]/[slug]  Inquiry form
/pomoc                Help center
/kontakt              Contact page
```

### Owner/admin routes (Basic Auth protected)
```
/owner                Overview dashboard
/owner/analytics      Analytics dashboard
/owner/upiti          Inquiry list
/owner/upiti/[id]     Inquiry detail
/owner/proizvodi      Product status management
```

### API routes
```
POST /api/model-inquiries   Save inquiry + trigger owner event
POST /api/owner-events      Record analytics event
```

**Important:** Do not change any public route paths. Links and ads may depend on them.

---

## Project File Map

```
app/
  layout.tsx          Root layout — fonts, metadata, Grain overlay
  globals.css         Tailwind v4 @theme tokens — source of truth
  page.tsx            Gate page
  posteri/
    layout.tsx        Adds PosterHeader + TrackedPageView
  modeli/
    layout.tsx        Adds ModelHeader
  products/
    layout.tsx        Adds PosterHeader
  owner/
    layout.tsx        force-dynamic + owner metadata
    actions.ts        Server actions for inquiry/product updates
  api/
    model-inquiries/  POST handler for inquiry saves
    owner-events/     POST handler for analytics events

components/
  gate/               Gate.tsx + GateHalf.tsx (client, dual-entry UI)
  chrome/             PosterHeader, ModelHeader, Wordmark, Grain, DomainSwitch
  poster-world/       All poster landing, product, configurator, start components
  model-world/        All model listing, product, inquiry components
  owner/              OwnerShell (admin UI)
  analytics/          TrackedPageView, TrackedLink, TrackedAnchor
  support/            SupportHubPage, SupportContactPage, SupportHeader

lib/
  poster-start.ts     POSTER_PRODUCT_PAGES, pricing, types, helpers
  model-inquiry.ts    buildInquiryMessage, getInquiryPayload
  analytics/
    client.ts         recordClientEvent (sendBeacon + fetch fallback)
  owner/
    db.ts             Postgres client, ensureOwnerSchema (auto-creates tables)
    queries.ts        All DB reads/writes, analytics aggregations
    products.ts       getResolvedModelByCategoryAndSlug (applies DB overrides)
    event-context.ts  buildOwnerEventContext (country, locale, source)
    types.ts          All shared owner/analytics TypeScript types

content/
  models.ts           All model data + availability content + inquiry options
  support.ts          All support/contact copy + constants (URLs, emails)

docs/
  poster-world-plan.md  Original design plan for poster world
```

---

## Environment Variables

```bash
NEON_DATABASE_URL          # PostgreSQL connection string (Neon)
OWNER_BASIC_AUTH_USER      # Username for /owner route protection
OWNER_BASIC_AUTH_PASSWORD  # Password for /owner route protection
```

The DB and auth are **optional at dev time** — the site runs without them but:
- Model availability overrides won't work
- Inquiry saves will fail (402 returned)
- Analytics events won't be stored
- `/owner` routes return 503

---

## Key Commands

```bash
npm run dev         # Start dev server with Turbopack
npm run build       # Production build (validates all routes)
npm run start       # Start production server
npm run typecheck   # next typegen + tsc --noEmit
```

**Note:** `npm run lint` requires ESLint to be configured — see PHASE 3 note in README.

---

## Database Schema (auto-created)

Tables are created automatically by `ensureOwnerSchema()` on first use:
- `model_inquiries` — customer inquiry records
- `product_status_overrides` — owner overrides for model availability
- `owner_product_meta` — stock notes, owner notes per product
- `owner_events` — analytics events (page views, clicks, inquiry submissions)

---

## How to Work on Each World

### Poster World
- Content data: `lib/poster-start.ts` (POSTER_PRODUCT_PAGES, pricing)
- Product images: `public/posteri/home/styles/`
- Home sections: `components/poster-world/home/`
- Product pages: `components/poster-world/product/`
- Start/order flow: `components/poster-world/start/`
- The "order" still bridges to live Posterium site — no checkout in this repo

### Model World
- Content data: `content/models.ts` (METAL_MODELS, KIT_MODELS, categories)
- Listings: `components/model-world/ModelListingPage.tsx`
- Product pages: `components/model-world/ModelProductPage.tsx`
- Inquiry: `components/model-world/ModelInquiryForm.tsx` + `lib/model-inquiry.ts`
- Availability overrides: `lib/owner/products.ts` reads from DB

### Owner / Admin
- All routes under `/owner` are protected by Basic Auth (middleware.ts)
- Uses server actions from `app/owner/actions.ts`
- Data: `lib/owner/queries.ts` + `lib/owner/products.ts`
- Owner shell UI: `components/owner/OwnerShell.tsx`

### Analytics
- Client: `lib/analytics/client.ts` — fire-and-forget, never throws
- Page views: `<TrackedPageView>` client component
- Link clicks: `<TrackedLink>` (next/link wrapper)
- External links: `<TrackedAnchor>` (plain `<a>` wrapper)
- Server: `lib/owner/event-context.ts` builds context from request headers

---

## Coding Rules

1. **Server/client boundary**: components using browser APIs (`window`, `navigator`, `document`, `sessionStorage`) must have `"use client"` at top.
2. **No client imports in server components**: never import `"use client"` modules from server components directly.
3. **Route params**: all Next.js 15 page/layout params are `Promise<{...}>` — always `await params`.
4. **notFound()**: call `notFound()` for invalid slugs in dynamic routes.
5. **Images**: use `next/image` for all images in `public/`. Provide `width` and `height`.
6. **Design tokens**: use Tailwind utilities from `@theme` tokens (`bg-paper-warm`, `text-ink-soft`, etc.), not raw hex values.
7. **Analytics**: always wrap analytics in try/catch or use fire-and-forget pattern — never let analytics crash UX.
8. **DB graceful degradation**: all DB operations must handle `null` SQL client gracefully.
9. **Serbian copy**: preserve diacritics. Never replace `š`, `č`, `ć`, `ž`, `đ` with ASCII equivalents.
10. **No unnecessary rewrites**: prefer targeted edits over full component rewrites.

---

## What NOT to Change Casually

- Route paths (could break ads/links)
- Brand colors or font stack
- Gate page concept
- Poster product slugs (used in static generation)
- Model slugs and IDs (used in DB inquiry records)
- `ensureOwnerSchema()` schema — additive migrations only
- `content/support.ts` URLs (live site links, email, phone, Instagram)
- Serbian language copy

---

## Validation Before Shipping

```bash
npm run typecheck   # Must pass with zero errors
npm run build       # Must complete without errors
```

Manual smoke test:
- `/` — Gate renders, both halves clickable
- `/posteri` — Poster landing loads
- `/get-started` — Design grid loads
- `/products/rising-sun` — Product page loads with configurator
- `/modeli` — Model landing loads
- `/modeli/metalni/porsche-911-gt3-rs-992` — Product page loads
- `/modeli/upit/metalni/porsche-911-gt3-rs-992` — Inquiry form loads
- `/owner` — Returns 401 or 503 (never 200 without auth)
