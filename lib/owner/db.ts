import postgres, { type Sql } from "postgres";

let sqlClient: Sql | null | undefined;
let schemaPromise: Promise<void> | null = null;

function createClient() {
  const connectionString = process.env.NEON_DATABASE_URL?.trim();
  if (!connectionString) {
    return null;
  }

  return postgres(connectionString, {
    max: 1,
    idle_timeout: 5,
    connect_timeout: 5,
    prepare: false,
  });
}

export function getOwnerSql() {
  if (sqlClient === undefined) {
    sqlClient = createClient();
  }

  return sqlClient;
}

export function hasOwnerDatabase() {
  return getOwnerSql() !== null;
}

export async function ensureOwnerSchema() {
  const sql = getOwnerSql();
  if (!sql) return;

  if (!schemaPromise) {
    schemaPromise = (async () => {
      await sql`
        create table if not exists model_inquiries (
          id text primary key,
          created_at timestamptz not null default now(),
          updated_at timestamptz not null default now(),
          owner_status text not null,
          owner_note text,
          source_route text not null,
          product_id text not null,
          product_slug text not null,
          product_name text not null,
          product_category text not null,
          product_scale text not null,
          product_availability text not null,
          customer_name text not null,
          customer_email text not null,
          customer_phone text,
          customer_experience text,
          intent_value text not null,
          intent_label text not null,
          customer_note text,
          prepared_message text not null
        )
      `;

      await sql`
        create table if not exists product_status_overrides (
          product_id text primary key,
          status text not null,
          note text,
          updated_at timestamptz not null default now()
        )
      `;

      await sql`
        create table if not exists owner_product_meta (
          product_id text primary key,
          stock_note text,
          incoming_note text,
          owner_note text,
          updated_at timestamptz not null default now()
        )
      `;

      await sql`
        create table if not exists owner_events (
          id bigserial primary key,
          event_name text not null,
          route text not null,
          product_id text,
          product_slug text,
          href text,
          surface text not null,
          occurred_at timestamptz not null default now()
        )
      `;

      await sql`
        create table if not exists supplier_import_batches (
          id text primary key,
          supplier_name text not null,
          source_name text not null,
          import_batch_id text,
          total_rows integer not null,
          normalized_rows integer not null,
          invalid_rows integer not null,
          high_confidence_matches integer not null,
          medium_confidence_matches integer not null,
          low_confidence_matches integer not null,
          manual_review_required integer not null,
          new_product_candidates integer not null,
          preview_summary jsonb not null,
          raw_preview jsonb not null,
          created_by text,
          created_at timestamptz not null default now()
        )
      `;

      await sql`
        create table if not exists supplier_import_rows (
          id text primary key,
          batch_id text not null references supplier_import_batches(id) on delete cascade,
          row_index integer not null,
          status text not null,
          raw_row jsonb not null,
          imported_product jsonb,
          normalized_product jsonb,
          match jsonb,
          changes jsonb not null,
          issues jsonb not null,
          review_status text not null default 'pending',
          reviewed_at timestamptz,
          reviewed_by text,
          review_note text,
          created_at timestamptz not null default now(),
          unique (batch_id, row_index)
        )
      `;

      await sql`
        create table if not exists supplier_product_candidates (
          id text primary key,
          source_row_id text not null references supplier_import_rows(id) on delete restrict,
          source_batch_id text not null references supplier_import_batches(id) on delete restrict,
          candidate_status text not null default 'draft',
          product_family text,
          product_type text,
          title text,
          sku text,
          original_supplier_sku text,
          model_manufacturer text,
          vehicle_brand text,
          vehicle_model text,
          vehicle_type text,
          scale text,
          year integer,
          color text,
          price numeric(12, 2),
          currency text,
          raw_candidate jsonb not null,
          source_snapshot jsonb not null,
          created_at timestamptz not null default now(),
          updated_at timestamptz not null default now(),
          created_by text,
          unique (source_row_id)
        )
      `;

      await sql`
        create table if not exists owner_product_drafts (
          id text primary key,
          source_candidate_id text unique references supplier_product_candidates(id) on delete set null,
          source_row_id text,
          source_batch_id text,
          draft_status text not null default 'draft' check (
            draft_status in (
              'draft',
              'needs_review',
              'ready_for_publish',
              'rejected',
              'archived'
            )
          ),
          product_family text,
          product_type text,
          title text,
          slug text,
          sku text,
          original_supplier_sku text,
          model_manufacturer text,
          vehicle_brand text,
          vehicle_model text,
          vehicle_type text,
          scale text,
          year integer,
          color text,
          price numeric(12, 2),
          currency text,
          seo_title text,
          seo_description text,
          validation_issues jsonb not null,
          warnings jsonb not null,
          raw_proposal jsonb not null,
          source_snapshot jsonb not null,
          created_at timestamptz not null default now(),
          updated_at timestamptz not null default now(),
          created_by text
        )
      `;

      await sql`
        create table if not exists published_model_products (
          id text primary key,
          source_draft_id text not null unique references owner_product_drafts(id) on delete restrict,
          source_candidate_id text,
          source_row_id text,
          source_batch_id text,
          public_status text not null default 'draft_overlay' check (
            public_status in ('draft_overlay', 'active', 'archived')
          ),
          product_family text,
          product_type text,
          category text,
          target_path text,
          slug text,
          title text,
          sku text,
          original_supplier_sku text,
          model_manufacturer text,
          vehicle_brand text,
          vehicle_model text,
          vehicle_type text,
          scale text,
          year integer,
          color text,
          price numeric(12, 2),
          currency text,
          availability text,
          seo_title text,
          seo_description text,
          public_payload jsonb not null,
          validation_issues jsonb not null,
          warnings jsonb not null,
          raw_proposal jsonb not null,
          source_snapshot jsonb not null,
          published_at timestamptz,
          archived_at timestamptz,
          created_at timestamptz not null default now(),
          updated_at timestamptz not null default now(),
          created_by text
        )
      `;

      await sql`
        alter table owner_events
        add column if not exists country_code text
      `;
      await sql`
        alter table owner_events
        add column if not exists region text
      `;
      await sql`
        alter table owner_events
        add column if not exists locale text
      `;
      await sql`
        alter table owner_events
        add column if not exists referrer text
      `;
      await sql`
        alter table owner_events
        add column if not exists source text
      `;
      await sql`
        alter table owner_events
        add column if not exists utm_source text
      `;
      await sql`
        alter table owner_events
        add column if not exists utm_medium text
      `;
      await sql`
        alter table owner_events
        add column if not exists utm_campaign text
      `;
      await sql`
        alter table owner_events
        add column if not exists utm_content text
      `;
      await sql`
        alter table owner_events
        add column if not exists utm_term text
      `;
      await sql`
        alter table supplier_import_rows
        add column if not exists review_status text not null default 'pending'
      `;
      await sql`
        alter table supplier_import_rows
        add column if not exists reviewed_at timestamptz
      `;
      await sql`
        alter table supplier_import_rows
        add column if not exists reviewed_by text
      `;
      await sql`
        alter table supplier_import_rows
        add column if not exists review_note text
      `;

      await sql`
        insert into owner_product_meta (product_id, owner_note, updated_at)
        select product_id, note, updated_at
        from product_status_overrides
        where note is not null
          and btrim(note) <> ''
        on conflict (product_id) do update
        set owner_note = case
            when owner_product_meta.owner_note is null
              or btrim(owner_product_meta.owner_note) = ''
            then excluded.owner_note
            else owner_product_meta.owner_note
          end,
          updated_at = case
            when owner_product_meta.owner_note is null
              or btrim(owner_product_meta.owner_note) = ''
            then greatest(owner_product_meta.updated_at, excluded.updated_at)
            else owner_product_meta.updated_at
          end
      `;

      await sql`
        create index if not exists model_inquiries_created_at_idx
        on model_inquiries (created_at desc)
      `;
      await sql`
        create index if not exists model_inquiries_owner_status_idx
        on model_inquiries (owner_status)
      `;
      await sql`
        create index if not exists owner_events_occurred_at_idx
        on owner_events (occurred_at desc)
      `;
      await sql`
        create index if not exists owner_events_event_name_idx
        on owner_events (event_name)
      `;
      await sql`
        create index if not exists owner_events_product_id_idx
        on owner_events (product_id)
      `;
      await sql`
        create index if not exists owner_events_country_code_idx
        on owner_events (country_code)
      `;
      await sql`
        create index if not exists owner_events_route_idx
        on owner_events (route)
      `;
      await sql`
        create index if not exists supplier_import_batches_created_at_idx
        on supplier_import_batches (created_at desc)
      `;
      await sql`
        create index if not exists supplier_import_rows_batch_row_idx
        on supplier_import_rows (batch_id, row_index)
      `;
      await sql`
        create index if not exists supplier_import_rows_review_status_idx
        on supplier_import_rows (review_status)
      `;
      await sql`
        create index if not exists supplier_product_candidates_created_at_idx
        on supplier_product_candidates (created_at desc)
      `;
      await sql`
        create index if not exists supplier_product_candidates_status_idx
        on supplier_product_candidates (candidate_status)
      `;
      await sql`
        create index if not exists supplier_product_candidates_source_batch_idx
        on supplier_product_candidates (source_batch_id)
      `;
      await sql`
        create index if not exists owner_product_drafts_created_at_idx
        on owner_product_drafts (created_at desc)
      `;
      await sql`
        create index if not exists owner_product_drafts_status_idx
        on owner_product_drafts (draft_status)
      `;
      await sql`
        create index if not exists owner_product_drafts_source_batch_idx
        on owner_product_drafts (source_batch_id)
      `;
      await sql`
        create index if not exists published_model_products_created_at_idx
        on published_model_products (created_at desc)
      `;
      await sql`
        create index if not exists published_model_products_status_idx
        on published_model_products (public_status)
      `;
      await sql`
        create index if not exists published_model_products_category_slug_idx
        on published_model_products (category, slug)
      `;
      await sql`
        create index if not exists published_model_products_source_batch_idx
        on published_model_products (source_batch_id)
      `;
    })().catch((error) => {
      schemaPromise = null;
      throw error;
    });
  }

  await schemaPromise;
}
