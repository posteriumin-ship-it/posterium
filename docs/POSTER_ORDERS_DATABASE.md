# Poster Orders Database

Posterium stores custom poster requests in the `poster_orders` table. The runtime repository creates the table and indexes with `create table if not exists` / `create index if not exists`, but production should still run the setup SQL explicitly before accepting real orders.

## Environment

The poster order repository reads the first configured database URL:

1. `POSTER_DATABASE_URL`
2. `NEON_DATABASE_URL`

Use `POSTER_DATABASE_URL` when poster orders should live in a separate PostgreSQL database. Otherwise `NEON_DATABASE_URL` can be shared with the existing Neon setup.

Stripe stays optional. Payment env vars are handled separately by `lib/payments.ts`; missing Stripe keys must not block local build or manual payment orders.

## Local Behavior

If no database URL is configured in local development, `/api/poster-orders` does not persist the order. It logs a safe development fallback with masked customer email and returns success so the form can be tested.

Example `.env.local` for local database testing:

```bash
POSTER_DATABASE_URL="postgres://postgres:postgres@localhost:5432/posterium"
POSTER_PAYMENT_PROVIDER=manual
POSTER_MANUAL_PAYMENT_ENABLED=true
POSTER_CASH_ON_DELIVERY_ENABLED=true
POSTER_EMAIL_PROVIDER=none
```

Run:

```bash
psql "$POSTER_DATABASE_URL" -f database/poster_orders.sql
```

## Production With Neon

Create or select the Neon database, then set one of:

```bash
POSTER_DATABASE_URL="postgresql://..."
```

or:

```bash
NEON_DATABASE_URL="postgresql://..."
```

Run the setup SQL against the production database before enabling real orders:

```bash
psql "$POSTER_DATABASE_URL" -f database/poster_orders.sql
```

In production, if neither `POSTER_DATABASE_URL` nor `NEON_DATABASE_URL` is configured, `/api/poster-orders` returns a user-friendly 503 and does not claim the order was saved.

## Schema

This SQL matches `lib/poster-orders/repository.ts`.

```sql
create table if not exists poster_orders (
  order_id text primary key,
  created_at timestamptz not null default now(),
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  customer_contact_handle text,
  product_type text not null,
  design_slug text not null,
  design_title text not null,
  poster_material text,
  poster_size text,
  quantity integer not null,
  car_model text not null,
  poster_text text,
  customer_notes text,
  upload_references jsonb not null default '[]'::jsonb,
  payment_method text not null,
  payment_status text not null,
  order_status text not null,
  total_price_amount integer not null,
  total_price_currency text not null,
  delivery_country text,
  delivery_city text,
  delivery_address text,
  source text not null,
  raw_payload jsonb not null default '{}'::jsonb
);

create index if not exists poster_orders_created_at_idx
  on poster_orders (created_at desc);

create index if not exists poster_orders_customer_email_idx
  on poster_orders (customer_email);

create index if not exists poster_orders_order_status_idx
  on poster_orders (order_status);

create index if not exists poster_orders_payment_status_idx
  on poster_orders (payment_status);

create index if not exists poster_orders_payment_method_idx
  on poster_orders (payment_method);
```

## Insert Mapping

`savePosterOrder()` writes these fields:

| Column | Source |
| --- | --- |
| `order_id` | `order.orderId` |
| `created_at` | `order.createdAt` |
| `customer_name` | `order.customer.name` |
| `customer_email` | `order.customer.email` |
| `customer_phone` | `order.customer.phone` |
| `customer_contact_handle` | `order.customer.contactHandle` |
| `product_type` | `order.productType` |
| `design_slug` | `order.designSlug` |
| `design_title` | `order.designTitle` |
| `poster_material` | `order.material` |
| `poster_size` | `order.size` |
| `quantity` | `order.quantity` |
| `car_model` | `order.carModel` |
| `poster_text` | `order.posterText` |
| `customer_notes` | `order.customerNotes` |
| `upload_references` | `order.uploadReferences` as JSONB |
| `payment_method` | `order.paymentMethod` |
| `payment_status` | `order.paymentStatus` |
| `order_status` | `order.orderStatus` |
| `total_price_amount` | `order.totalPrice.amount` |
| `total_price_currency` | `order.totalPrice.currency` |
| `delivery_country` | `order.delivery.country` |
| `delivery_city` | `order.delivery.city` |
| `delivery_address` | `order.delivery.address` |
| `source` | `order.source` |
| `raw_payload` | sanitized request payload as JSONB |

Current upload behavior stores metadata only. Original files are not stored in this table and are not uploaded to production storage yet.
