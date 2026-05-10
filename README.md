# Posterium

Premium editorial website for Posterium — custom automotive posters and scale model car collector pieces.

Current positioning note: Posterium public site is now focused on custom automotive posters. Model car catalog code is legacy/internal and should not be public-facing unless explicitly reactivated.

Built with Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS v4.

---

## Product Worlds

**Poster World** — Custom automotive posters. Customers choose a design style, upload a car photo, and receive a handcrafted editorial poster (digital or physical).

**Model World** — Collector die-cast metal models and assembly kit models. Structured inquiry flow instead of a checkout — availability is managed manually.

---

## Getting Started

```bash
npm install
npm run dev
# open http://localhost:3000
```

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run typecheck` | Type generation + TypeScript check |

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Purpose | Required |
|---|---|---|
| `NEON_DATABASE_URL` | PostgreSQL connection (Neon) | For DB features |
| `OWNER_BASIC_AUTH_USER` | /owner route username | For owner access |
| `OWNER_BASIC_AUTH_PASSWORD` | /owner route password | For owner access |

The site runs without any env vars — DB writes are skipped gracefully and `/owner` returns 503.

---

## Route Overview

### Public
| Route | Type | Description |
|---|---|---|
| `/` | Static | Gate — choose Posteri or Modeli |
| `/posteri` | Static | Poster World landing |
| `/get-started` | Static | Poster design selector |
| `/kreni` | Static | Alias → redirects to /get-started |
| `/posteri/napravi` | Dynamic | Order bridge (links to live site) |
| `/posteri/photo-guide` | Static | Photo guide |
| `/posteri/about` | Static | About posteri |
| `/posteri/help` | Static | Poster help |
| `/products/[slug]` | Static | Poster product pages (7 products) |
| `/modeli` | Dynamic | Model World landing |
| `/modeli/metalni` | Dynamic | Metal models listing |
| `/modeli/sklapanje` | Dynamic | Kit models listing |
| `/modeli/metalni/[slug]` | Dynamic | Metal model product page |
| `/modeli/sklapanje/[slug]` | Dynamic | Kit model product page |
| `/modeli/upit/[category]/[slug]` | Dynamic | Inquiry form |
| `/pomoc` | Static | Help center |
| `/kontakt` | Static | Contact page |

### Owner / Admin (Basic Auth)
| Route | Description |
|---|---|
| `/owner` | Overview dashboard |
| `/owner/analytics` | Analytics dashboard |
| `/owner/upiti` | Inquiry list |
| `/owner/upiti/[id]` | Inquiry detail + status update |
| `/owner/proizvodi` | Product status management |

### API
| Route | Description |
|---|---|
| `POST /api/model-inquiries` | Save inquiry + record event |
| `POST /api/owner-events` | Record analytics event |

---

## Owner / Admin

The `/owner` route group is protected by HTTP Basic Auth configured via `OWNER_BASIC_AUTH_USER` and `OWNER_BASIC_AUTH_PASSWORD`.

Without those env vars, the route returns `503 Owner auth is not configured.`

Owner capabilities:
- View and manage model inquiry status
- Override product availability (independently of `content/models.ts`)
- Add stock/incoming/owner notes to products
- View first-party analytics (page views, inquiry events, conversion by country)

---

## Database

Postgres via Neon. Schema is auto-created on first DB write by `ensureOwnerSchema()` in `lib/owner/db.ts`.

Tables:
- `model_inquiries` — customer inquiry records
- `product_status_overrides` — availability overrides per product
- `owner_product_meta` — stock notes, owner notes per product
- `owner_events` — analytics events

The site runs correctly without a DB configured — all writes are silently skipped.

---

## Validation Checklist

Before shipping any change:

```bash
npm run typecheck   # must pass with zero errors
npm run build       # must complete without errors
```

Manual smoke test:
- `/` — Gate loads, both sides work
- `/posteri` — Poster landing loads
- `/get-started` — Design grid loads
- `/products/rising-sun` — Product page loads
- `/modeli` — Model landing loads
- `/modeli/metalni/porsche-911-gt3-rs-992` — Product page loads
- `/modeli/upit/metalni/porsche-911-gt3-rs-992` — Inquiry form loads
- `/owner` — Returns 401 or 503 without credentials

---

## Deployment

Deploy to Vercel. Set all env vars in the Vercel project settings.

The build output is fully static for poster world and SSR for model world (due to DB status overrides).

Middleware runs at the edge and protects `/owner/*` routes.
