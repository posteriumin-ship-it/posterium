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
