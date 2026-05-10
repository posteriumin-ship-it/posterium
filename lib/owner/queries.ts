import {
  MODEL_CATEGORIES,
  getModelInquiryIntentOptions,
  type ModelAvailability,
  type ModelCategorySlug,
  type ModelProduct,
} from "@/content/models";
import { adaptCatalogProductToModelProduct } from "@/lib/catalog/adapters";
import {
  getAllCatalogProducts,
  getCatalogProductByLegacyCategoryAndSlug,
} from "@/lib/catalog/products";
import { ensureOwnerSchema, getOwnerSql, hasOwnerDatabase } from "./db";
import {
  type AnalyticsCountryConversionMetric,
  type AnalyticsCountryMetric,
  type AnalyticsLinkMetric,
  type AnalyticsProductMetric,
  type AnalyticsRouteMetric,
  type AnalyticsSummaryMetric,
  type ModelInquiryCreateInput,
  type ModelInquiryRecord,
  type OwnerEventInput,
  type OwnerInquiryStatus,
  type OwnerProductMetaRecord,
} from "./types";

function normalizeTextValue(value: string | null | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

const COUNTRY_DISPLAY_NAMES =
  typeof Intl.DisplayNames === "function"
    ? new Intl.DisplayNames(["sr-Latn-RS", "en"], { type: "region" })
    : null;

function toIsoString(value: unknown) {
  return value instanceof Date
    ? value.toISOString()
    : new Date(String(value)).toISOString();
}

function normalizeInquiryRow(row: Record<string, unknown>): ModelInquiryRecord {
  return {
    id: String(row.id),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
    ownerStatus: row.owner_status as OwnerInquiryStatus,
    ownerNote: typeof row.owner_note === "string" ? row.owner_note : null,
    sourceRoute: String(row.source_route),
    productId: String(row.product_id),
    productSlug: String(row.product_slug),
    productName: String(row.product_name),
    productCategory: String(row.product_category),
    productScale: String(row.product_scale),
    productAvailability: String(row.product_availability),
    customerName: String(row.customer_name),
    customerEmail: String(row.customer_email),
    customerPhone:
      typeof row.customer_phone === "string" ? row.customer_phone : null,
    customerExperience:
      typeof row.customer_experience === "string"
        ? row.customer_experience
        : null,
    intentValue: String(row.intent_value),
    intentLabel: String(row.intent_label),
    customerNote:
      typeof row.customer_note === "string" ? row.customer_note : null,
    preparedMessage: String(row.prepared_message),
  };
}

function normalizeProductMetaRow(
  row: Record<string, unknown>,
): OwnerProductMetaRecord {
  return {
    productId: String(row.product_id),
    stockNote: typeof row.stock_note === "string" ? row.stock_note : null,
    incomingNote:
      typeof row.incoming_note === "string" ? row.incoming_note : null,
    ownerNote: typeof row.owner_note === "string" ? row.owner_note : null,
    updatedAt: toIsoString(row.updated_at),
  };
}

function getCountryLabel(countryCode: string | null) {
  if (!countryCode) {
    return "Nepoznato";
  }

  return COUNTRY_DISPLAY_NAMES?.of(countryCode) ?? countryCode;
}

const PRODUCT_LOOKUP = new Map(
  getAllCatalogProducts().map((product) => {
    const modelProduct = adaptCatalogProductToModelProduct(product);
    return [modelProduct.id, modelProduct] as const;
  }),
);

function getProductCategoryLabel(productId: string) {
  const product = PRODUCT_LOOKUP.get(productId);
  if (!product) {
    return "Nepoznata kategorija";
  }

  return MODEL_CATEGORIES[product.category].label;
}

function getProductName(productId: string) {
  return PRODUCT_LOOKUP.get(productId)?.name ?? productId;
}

export function getIntentLabel(
  product: ModelProduct,
  intentValue: string,
) {
  return (
    getModelInquiryIntentOptions(product).find(
      (option) => option.value === intentValue,
    )?.label ?? "Upit za model"
  );
}

export async function createModelInquiry(input: ModelInquiryCreateInput) {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();
  const id = crypto.randomUUID();
  const row = await sql`
    insert into model_inquiries (
      id,
      owner_status,
      source_route,
      product_id,
      product_slug,
      product_name,
      product_category,
      product_scale,
      product_availability,
      customer_name,
      customer_email,
      customer_phone,
      customer_experience,
      intent_value,
      intent_label,
      customer_note,
      prepared_message
    ) values (
      ${id},
      ${"new"},
      ${input.sourceRoute},
      ${input.productId},
      ${input.productSlug},
      ${input.productName},
      ${input.productCategory},
      ${input.productScale},
      ${input.productAvailability},
      ${input.customerName},
      ${input.customerEmail},
      ${normalizeTextValue(input.customerPhone)},
      ${normalizeTextValue(input.customerExperience)},
      ${input.intentValue},
      ${input.intentLabel},
      ${normalizeTextValue(input.customerNote)},
      ${input.preparedMessage}
    )
    returning *
  `;

  return normalizeInquiryRow(row[0]);
}

export async function listModelInquiries() {
  const sql = getOwnerSql();
  if (!sql) return [];

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from model_inquiries
    order by created_at desc
  `;

  return rows.map((row) => normalizeInquiryRow(row));
}

export async function getModelInquiryById(id: string) {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from model_inquiries
    where id = ${id}
    limit 1
  `;

  return rows[0] ? normalizeInquiryRow(rows[0]) : null;
}

export async function updateModelInquiryStatus(input: {
  id: string;
  status: OwnerInquiryStatus;
  note?: string | null;
}) {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();
  const rows = await sql`
    update model_inquiries
    set owner_status = ${input.status},
      owner_note = ${normalizeTextValue(input.note)},
      updated_at = now()
    where id = ${input.id}
    returning *
  `;

  return rows[0] ? normalizeInquiryRow(rows[0]) : null;
}

export async function updateProductStatusOverride(input: {
  productId: string;
  status: ModelAvailability;
  note?: string | null;
  contentStatus: ModelAvailability;
}) {
  const sql = getOwnerSql();
  if (!sql) return;

  await ensureOwnerSchema();

  const normalizedNote = normalizeTextValue(input.note);
  const shouldDelete =
    input.status === input.contentStatus && normalizedNote === null;

  if (shouldDelete) {
    await sql`
      delete from product_status_overrides
      where product_id = ${input.productId}
    `;
    return;
  }

  await sql`
    insert into product_status_overrides (product_id, status, note, updated_at)
    values (${input.productId}, ${input.status}, ${normalizedNote}, now())
    on conflict (product_id) do update
    set status = excluded.status,
      note = excluded.note,
      updated_at = now()
  `;
}

export async function updateOwnerProductMeta(input: {
  productId: string;
  stockNote?: string | null;
  incomingNote?: string | null;
  ownerNote?: string | null;
}) {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();

  const stockNote = normalizeTextValue(input.stockNote);
  const incomingNote = normalizeTextValue(input.incomingNote);
  const ownerNote = normalizeTextValue(input.ownerNote);

  if (!stockNote && !incomingNote && !ownerNote) {
    await sql`
      delete from owner_product_meta
      where product_id = ${input.productId}
    `;
    return null;
  }

  const rows = await sql`
    insert into owner_product_meta (
      product_id,
      stock_note,
      incoming_note,
      owner_note,
      updated_at
    ) values (
      ${input.productId},
      ${stockNote},
      ${incomingNote},
      ${ownerNote},
      now()
    )
    on conflict (product_id) do update
    set stock_note = excluded.stock_note,
      incoming_note = excluded.incoming_note,
      owner_note = excluded.owner_note,
      updated_at = now()
    returning *
  `;

  return rows[0] ? normalizeProductMetaRow(rows[0]) : null;
}

export async function recordOwnerEvent(input: OwnerEventInput) {
  const sql = getOwnerSql();
  if (!sql) return;

  await ensureOwnerSchema();
  await sql`
    insert into owner_events (
      event_name,
      route,
      product_id,
      product_slug,
      href,
      surface,
      country_code,
      region,
      locale,
      referrer,
      source,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_term
    ) values (
      ${input.eventName},
      ${input.route},
      ${normalizeTextValue(input.productId ?? null)},
      ${normalizeTextValue(input.productSlug ?? null)},
      ${normalizeTextValue(input.href ?? null)},
      ${input.surface},
      ${normalizeTextValue(input.countryCode ?? null)},
      ${normalizeTextValue(input.region ?? null)},
      ${normalizeTextValue(input.locale ?? null)},
      ${normalizeTextValue(input.referrer ?? null)},
      ${normalizeTextValue(input.source ?? null)},
      ${normalizeTextValue(input.utmSource ?? null)},
      ${normalizeTextValue(input.utmMedium ?? null)},
      ${normalizeTextValue(input.utmCampaign ?? null)},
      ${normalizeTextValue(input.utmContent ?? null)},
      ${normalizeTextValue(input.utmTerm ?? null)}
    )
  `;
}

export interface OwnerOverviewData {
  hasDatabase: boolean;
  openInquiryCount: number;
  inquiriesLast30Days: number;
  overrideCount: number;
  eventsLast7Days: number;
  recentInquiries: ModelInquiryRecord[];
}

export async function getOwnerOverviewData(): Promise<OwnerOverviewData> {
  if (!hasOwnerDatabase()) {
    return {
      hasDatabase: false,
      openInquiryCount: 0,
      inquiriesLast30Days: 0,
      overrideCount: 0,
      eventsLast7Days: 0,
      recentInquiries: [],
    };
  }

  const sql = getOwnerSql();
  if (!sql) {
    return {
      hasDatabase: false,
      openInquiryCount: 0,
      inquiriesLast30Days: 0,
      overrideCount: 0,
      eventsLast7Days: 0,
      recentInquiries: [],
    };
  }

  await ensureOwnerSchema();
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [openRows, inquiryRows, overrideRows, eventRows, recentRows] =
    await Promise.all([
      sql`
        select count(*)::int as total
        from model_inquiries
        where owner_status = ${"new"} or owner_status = ${"in_progress"}
      `,
      sql`
        select count(*)::int as total
        from model_inquiries
        where created_at >= ${thirtyDaysAgo.toISOString()}
      `,
      sql`
        select count(*)::int as total
        from (
          select product_id from product_status_overrides
          union
          select product_id from owner_product_meta
        ) as owner_product_records
      `,
      sql`
        select count(*)::int as total
        from owner_events
        where occurred_at >= ${sevenDaysAgo.toISOString()}
      `,
      sql`
        select *
        from model_inquiries
        order by created_at desc
        limit 5
      `,
    ]);

  return {
    hasDatabase: true,
    openInquiryCount: Number(openRows[0]?.total ?? 0),
    inquiriesLast30Days: Number(inquiryRows[0]?.total ?? 0),
    overrideCount: Number(overrideRows[0]?.total ?? 0),
    eventsLast7Days: Number(eventRows[0]?.total ?? 0),
    recentInquiries: recentRows.map((row) => normalizeInquiryRow(row)),
  };
}

export interface OwnerAnalyticsData {
  hasDatabase: boolean;
  summary7d: AnalyticsSummaryMetric[];
  summary30d: AnalyticsSummaryMetric[];
  topRoutes7d: AnalyticsRouteMetric[];
  topLinks30d: AnalyticsLinkMetric[];
  topProducts30d: AnalyticsProductMetric[];
  topCountries30d: AnalyticsCountryMetric[];
  topPosterCountries30d: AnalyticsCountryMetric[];
  topModelCountries30d: AnalyticsCountryMetric[];
  topInquiryViewCountries30d: AnalyticsCountryMetric[];
  topInquirySubmitCountries30d: AnalyticsCountryMetric[];
  countryConversion30d: AnalyticsCountryConversionMetric[];
}

function normalizeCountryCodeValue(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim().toUpperCase();
  return normalized && normalized !== "ZZ" ? normalized : null;
}

function normalizeCountryMetricRow(
  row: Record<string, unknown>,
): AnalyticsCountryMetric {
  const countryCode = normalizeCountryCodeValue(row.country_code);

  return {
    countryCode,
    countryLabel: getCountryLabel(countryCode),
    total: Number(row.total),
  };
}

function normalizeCountryConversionRow(
  row: Record<string, unknown>,
): AnalyticsCountryConversionMetric {
  const countryCode = normalizeCountryCodeValue(row.country_code);
  const productViews = Number(row.product_views);
  const inquirySubmits = Number(row.inquiry_submits);

  return {
    countryCode,
    countryLabel: getCountryLabel(countryCode),
    productViews,
    inquirySubmits,
    submitRate:
      productViews > 0 ? Number(((inquirySubmits / productViews) * 100).toFixed(1)) : null,
  };
}

async function getEventSummary(since: Date) {
  const sql = getOwnerSql();
  if (!sql) return [];

  const rows = await sql`
    select event_name, count(*)::int as total
    from owner_events
    where occurred_at >= ${since.toISOString()}
    group by event_name
    order by count(*) desc
  `;

  return rows.map((row) => ({
    eventName: row.event_name as AnalyticsSummaryMetric["eventName"],
    total: Number(row.total),
  }));
}

async function getTopRoutes(since: Date) {
  const sql = getOwnerSql();
  if (!sql) return [];

  const rows = await sql`
    select route, count(*)::int as total
    from owner_events
    where occurred_at >= ${since.toISOString()}
      and (
        event_name = ${"page_view"}
        or event_name = ${"product_view"}
        or event_name = ${"inquiry_view"}
        or event_name = ${"poster_order_view"}
      )
    group by route
    order by count(*) desc, route asc
    limit 12
  `;

  return rows.map((row) => ({
    route: String(row.route),
    total: Number(row.total),
  }));
}

async function getTopLinks(since: Date) {
  const sql = getOwnerSql();
  if (!sql) return [];

  const rows = await sql`
    select href, count(*)::int as total
    from owner_events
    where occurred_at >= ${since.toISOString()}
      and href is not null
      and (
        event_name = ${"contact_click"}
        or event_name = ${"handoff_click"}
        or event_name = ${"poster_cta_click"}
        or event_name = ${"poster_info_link_click"}
      )
    group by href
    order by count(*) desc, href asc
    limit 12
  `;

  return rows.map((row) => ({
    href: String(row.href),
    total: Number(row.total),
  }));
}

async function getTopProducts(since: Date) {
  const sql = getOwnerSql();
  if (!sql) return [];

  const rows = await sql`
    select
      product_id,
      product_slug,
      count(*) filter (where event_name = 'product_view')::int as product_views,
      count(*) filter (where event_name = 'inquiry_view')::int as inquiry_views,
      count(*) filter (where event_name = 'inquiry_submit')::int as inquiry_submits
    from owner_events
    where occurred_at >= ${since.toISOString()}
      and product_id is not null
      and (
        event_name = ${"product_view"}
        or event_name = ${"inquiry_view"}
        or event_name = ${"inquiry_submit"}
      )
    group by product_id, product_slug
    having
      count(*) filter (where event_name = 'product_view') > 0
      or count(*) filter (where event_name = 'inquiry_view') > 0
      or count(*) filter (where event_name = 'inquiry_submit') > 0
    order by
      count(*) filter (where event_name = 'inquiry_submit') desc,
      count(*) filter (where event_name = 'product_view') desc,
      count(*) filter (where event_name = 'inquiry_view') desc
    limit 12
  `;

  return rows.map((row) => {
    const productId = String(row.product_id);
    return {
      productId,
      productSlug:
        typeof row.product_slug === "string" ? row.product_slug : null,
      productName: getProductName(productId),
      categoryLabel: getProductCategoryLabel(productId),
      productViews: Number(row.product_views),
      inquiryViews: Number(row.inquiry_views),
      inquirySubmits: Number(row.inquiry_submits),
    };
  });
}

async function getTopCountriesByPageView(
  since: Date,
  routePrefix?: string,
) {
  const sql = getOwnerSql();
  if (!sql) return [];

  const routePattern = routePrefix ? `${routePrefix}%` : null;
  const rows = routePattern
    ? await sql`
        select coalesce(country_code, 'ZZ') as country_code, count(*)::int as total
        from owner_events
        where occurred_at >= ${since.toISOString()}
          and event_name = ${"page_view"}
          and route like ${routePattern}
        group by coalesce(country_code, 'ZZ')
        order by count(*) desc, country_code asc
        limit 12
      `
    : await sql`
        select coalesce(country_code, 'ZZ') as country_code, count(*)::int as total
        from owner_events
        where occurred_at >= ${since.toISOString()}
          and event_name = ${"page_view"}
        group by coalesce(country_code, 'ZZ')
        order by count(*) desc, country_code asc
        limit 12
      `;

  return rows.map((row) => normalizeCountryMetricRow(row));
}

async function getTopCountriesByEvent(
  since: Date,
  eventName: "inquiry_view" | "inquiry_submit",
) {
  const sql = getOwnerSql();
  if (!sql) return [];

  const rows = await sql`
    select coalesce(country_code, 'ZZ') as country_code, count(*)::int as total
    from owner_events
    where occurred_at >= ${since.toISOString()}
      and event_name = ${eventName}
    group by coalesce(country_code, 'ZZ')
    order by count(*) desc, country_code asc
    limit 12
  `;

  return rows.map((row) => normalizeCountryMetricRow(row));
}

async function getCountryConversion(since: Date) {
  const sql = getOwnerSql();
  if (!sql) return [];

  const rows = await sql`
    select
      coalesce(country_code, 'ZZ') as country_code,
      count(*) filter (where event_name = 'product_view')::int as product_views,
      count(*) filter (where event_name = 'inquiry_submit')::int as inquiry_submits
    from owner_events
    where occurred_at >= ${since.toISOString()}
      and (
        event_name = ${"product_view"}
        or event_name = ${"inquiry_submit"}
      )
    group by coalesce(country_code, 'ZZ')
    having
      count(*) filter (where event_name = 'product_view') > 0
      or count(*) filter (where event_name = 'inquiry_submit') > 0
    order by
      count(*) filter (where event_name = 'inquiry_submit') desc,
      count(*) filter (where event_name = 'product_view') desc,
      country_code asc
    limit 12
  `;

  return rows.map((row) => normalizeCountryConversionRow(row));
}

export async function getOwnerAnalyticsData(): Promise<OwnerAnalyticsData> {
  if (!hasOwnerDatabase()) {
    return {
      hasDatabase: false,
      summary7d: [],
      summary30d: [],
      topRoutes7d: [],
      topLinks30d: [],
      topProducts30d: [],
      topCountries30d: [],
      topPosterCountries30d: [],
      topModelCountries30d: [],
      topInquiryViewCountries30d: [],
      topInquirySubmitCountries30d: [],
      countryConversion30d: [],
    };
  }

  await ensureOwnerSchema();
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [
    summary7d,
    summary30d,
    topRoutes7d,
    topLinks30d,
    topProducts30d,
    topCountries30d,
    topPosterCountries30d,
    topModelCountries30d,
    topInquiryViewCountries30d,
    topInquirySubmitCountries30d,
    countryConversion30d,
  ] = await Promise.all([
    getEventSummary(sevenDaysAgo),
    getEventSummary(thirtyDaysAgo),
    getTopRoutes(sevenDaysAgo),
    getTopLinks(thirtyDaysAgo),
    getTopProducts(thirtyDaysAgo),
    getTopCountriesByPageView(thirtyDaysAgo),
    getTopCountriesByPageView(thirtyDaysAgo, "/posteri"),
    getTopCountriesByPageView(thirtyDaysAgo, "/modeli"),
    getTopCountriesByEvent(thirtyDaysAgo, "inquiry_view"),
    getTopCountriesByEvent(thirtyDaysAgo, "inquiry_submit"),
    getCountryConversion(thirtyDaysAgo),
  ]);

  return {
    hasDatabase: true,
    summary7d,
    summary30d,
    topRoutes7d,
    topLinks30d,
    topProducts30d,
    topCountries30d,
    topPosterCountries30d,
    topModelCountries30d,
    topInquiryViewCountries30d,
    topInquirySubmitCountries30d,
    countryConversion30d,
  };
}

export function isOwnerInquiryStatus(
  value: string,
): value is OwnerInquiryStatus {
  return (
    value === "new" ||
    value === "in_progress" ||
    value === "answered" ||
    value === "closed"
  );
}

export function isModelCategorySlug(
  value: string,
): value is ModelCategorySlug {
  return value === "metalni" || value === "sklapanje";
}

export function getProductByCategoryAndSlug(
  category: ModelCategorySlug,
  slug: string,
) {
  const product = getCatalogProductByLegacyCategoryAndSlug(category, slug);
  return product ? adaptCatalogProductToModelProduct(product) : undefined;
}
