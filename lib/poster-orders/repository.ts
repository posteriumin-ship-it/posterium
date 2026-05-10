import postgres, { type Sql } from "postgres";
import type { PosterOrderRecord } from "@/lib/poster-orders/types";

let sqlClient: Sql | null | undefined;
let schemaPromise: Promise<void> | null = null;

export type PosterOrderSaveResult =
  | {
      persisted: true;
      mode: "database";
      canContinueWithoutPersistence: false;
    }
  | {
      persisted: false;
      mode: "development_log";
      canContinueWithoutPersistence: true;
      warning: string;
    }
  | {
      persisted: false;
      mode: "not_configured" | "database_error";
      canContinueWithoutPersistence: false;
      warning: string;
    };

function createClient() {
  const connectionString =
    process.env.POSTER_DATABASE_URL?.trim() || process.env.NEON_DATABASE_URL?.trim();

  if (!connectionString) return null;

  return postgres(connectionString, {
    max: 1,
    idle_timeout: 5,
    connect_timeout: 5,
    prepare: false,
  });
}

function getPosterOrderSql() {
  if (sqlClient === undefined) {
    sqlClient = createClient();
  }

  return sqlClient;
}

export async function savePosterOrder(
  order: PosterOrderRecord,
): Promise<PosterOrderSaveResult> {
  const sql = getPosterOrderSql();

  if (!sql) {
    const warning =
      "Poster order database is not configured; order was not persisted.";

    if (process.env.NODE_ENV !== "production") {
      console.info("[poster-orders] Development persistence fallback", {
        ...createSafeOrderLog(order),
        warning,
      });

      return {
        persisted: false,
        mode: "development_log",
        canContinueWithoutPersistence: true,
        warning,
      };
    }

    console.error("[poster-orders] Production database missing", {
      orderId: order.orderId,
    });

    return {
      persisted: false,
      mode: "not_configured",
      canContinueWithoutPersistence: false,
      warning,
    };
  }

  try {
    await ensurePosterOrderSchema(sql);
    await insertPosterOrder(sql, order);
    return {
      persisted: true,
      mode: "database",
      canContinueWithoutPersistence: false,
    };
  } catch (error) {
    console.error("[poster-orders] Database persistence failed", {
      orderId: order.orderId,
      error,
    });

    return {
      persisted: false,
      mode: "database_error",
      canContinueWithoutPersistence: false,
      warning: "Poster order database write failed.",
    };
  }
}

async function ensurePosterOrderSchema(sql: Sql) {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      await sql`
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
        )
      `;

      await sql`
        create index if not exists poster_orders_created_at_idx
        on poster_orders (created_at desc)
      `;

      await sql`
        create index if not exists poster_orders_customer_email_idx
        on poster_orders (customer_email)
      `;

      await sql`
        create index if not exists poster_orders_order_status_idx
        on poster_orders (order_status)
      `;

      await sql`
        create index if not exists poster_orders_payment_status_idx
        on poster_orders (payment_status)
      `;

      await sql`
        create index if not exists poster_orders_payment_method_idx
        on poster_orders (payment_method)
      `;
    })();
  }

  await schemaPromise;
}

async function insertPosterOrder(sql: Sql, order: PosterOrderRecord) {
  const uploadReferencesJson = JSON.stringify(order.uploadReferences);
  const rawPayloadJson = JSON.stringify(order.rawPayload);

  await sql`
    insert into poster_orders (
      order_id,
      created_at,
      customer_name,
      customer_email,
      customer_phone,
      customer_contact_handle,
      product_type,
      design_slug,
      design_title,
      poster_material,
      poster_size,
      quantity,
      car_model,
      poster_text,
      customer_notes,
      upload_references,
      payment_method,
      payment_status,
      order_status,
      total_price_amount,
      total_price_currency,
      delivery_country,
      delivery_city,
      delivery_address,
      source,
      raw_payload
    ) values (
      ${order.orderId},
      ${order.createdAt},
      ${order.customer.name},
      ${order.customer.email},
      ${order.customer.phone},
      ${order.customer.contactHandle},
      ${order.productType},
      ${order.designSlug},
      ${order.designTitle},
      ${order.material},
      ${order.size},
      ${order.quantity},
      ${order.carModel},
      ${order.posterText},
      ${order.customerNotes},
      ${uploadReferencesJson}::jsonb,
      ${order.paymentMethod},
      ${order.paymentStatus},
      ${order.orderStatus},
      ${order.totalPrice.amount},
      ${order.totalPrice.currency},
      ${order.delivery.country},
      ${order.delivery.city},
      ${order.delivery.address},
      ${order.source},
      ${rawPayloadJson}::jsonb
    )
  `;
}

function createSafeOrderLog(order: PosterOrderRecord) {
  return {
    orderId: order.orderId,
    createdAt: order.createdAt,
    customerName: order.customer.name,
    customerEmail: maskEmail(order.customer.email),
    productType: order.productType,
    designSlug: order.designSlug,
    quantity: order.quantity,
    carModel: order.carModel,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    orderStatus: order.orderStatus,
    totalPrice: order.totalPrice,
    uploadCount: order.uploadReferences.length,
  };
}

function maskEmail(email: string) {
  const [local = "", domain = ""] = email.split("@");
  if (!local || !domain) return "***";

  return `${local.slice(0, 2)}***@${domain}`;
}
