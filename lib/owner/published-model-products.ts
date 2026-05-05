import type postgres from "postgres";
import { getAllCatalogProducts } from "@/lib/catalog/products";
import { createProductPublishProposalFromDraft } from "./product-publish-contract";
import { getOwnerProductDraftById } from "./product-drafts";
import { ensureOwnerSchema, getOwnerSql } from "./db";

export const PUBLISHED_MODEL_PRODUCT_STATUSES = [
  "draft_overlay",
  "active",
  "archived",
] as const;

export type PublishedModelProductStatus =
  (typeof PUBLISHED_MODEL_PRODUCT_STATUSES)[number];

export type PublishedModelProductCreateErrorCode =
  | "draft_not_found"
  | "draft_not_ready"
  | "publish_validation_failed";

export class PublishedModelProductCreateError extends Error {
  code: PublishedModelProductCreateErrorCode;

  constructor(code: PublishedModelProductCreateErrorCode, message: string) {
    super(message);
    this.name = "PublishedModelProductCreateError";
    this.code = code;
  }
}

export interface PublishedModelProductRecord {
  id: string;
  sourceDraftId: string;
  sourceCandidateId: string | null;
  sourceRowId: string | null;
  sourceBatchId: string | null;
  publicStatus: PublishedModelProductStatus;
  productFamily: string | null;
  productType: string | null;
  category: string | null;
  targetPath: string | null;
  slug: string | null;
  title: string | null;
  sku: string | null;
  originalSupplierSku: string | null;
  modelManufacturer: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  vehicleType: string | null;
  scale: string | null;
  year: number | null;
  color: string | null;
  price: number | null;
  currency: string | null;
  availability: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  publicPayload: unknown;
  validationIssues: unknown;
  warnings: unknown;
  rawProposal: unknown;
  sourceSnapshot: unknown;
  publishedAt: string | null;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
}

export interface CreatePublishedModelProductResult {
  overlay: PublishedModelProductRecord;
  created: boolean;
}

function toIsoString(value: unknown) {
  return value instanceof Date
    ? value.toISOString()
    : new Date(String(value)).toISOString();
}

function toNullableIsoString(value: unknown) {
  if (value === null || value === undefined) return null;
  return toIsoString(value);
}

function toNullableText(value: unknown) {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed ? trimmed : null;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return null;
}

function toNullableInteger(value: unknown) {
  if (typeof value === "number" && Number.isInteger(value)) return value;
  if (typeof value !== "string") return null;

  const parsed = Number(value.trim());
  return Number.isInteger(parsed) ? parsed : null;
}

function toNullableMoneyAmount(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value.replace(",", "."));
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

function toJsonValue(value: unknown): postgres.JSONValue {
  return JSON.parse(JSON.stringify(value)) as postgres.JSONValue;
}

export function isPublishedModelProductStatus(
  value: string,
): value is PublishedModelProductStatus {
  return PUBLISHED_MODEL_PRODUCT_STATUSES.some((status) => status === value);
}

function normalizePublicStatus(value: unknown): PublishedModelProductStatus {
  return typeof value === "string" && isPublishedModelProductStatus(value)
    ? value
    : "draft_overlay";
}

function normalizeOverlayRow(
  row: Record<string, unknown>,
): PublishedModelProductRecord {
  return {
    id: String(row.id),
    sourceDraftId: String(row.source_draft_id),
    sourceCandidateId: toNullableText(row.source_candidate_id),
    sourceRowId: toNullableText(row.source_row_id),
    sourceBatchId: toNullableText(row.source_batch_id),
    publicStatus: normalizePublicStatus(row.public_status),
    productFamily: toNullableText(row.product_family),
    productType: toNullableText(row.product_type),
    category: toNullableText(row.category),
    targetPath: toNullableText(row.target_path),
    slug: toNullableText(row.slug),
    title: toNullableText(row.title),
    sku: toNullableText(row.sku),
    originalSupplierSku: toNullableText(row.original_supplier_sku),
    modelManufacturer: toNullableText(row.model_manufacturer),
    vehicleBrand: toNullableText(row.vehicle_brand),
    vehicleModel: toNullableText(row.vehicle_model),
    vehicleType: toNullableText(row.vehicle_type),
    scale: toNullableText(row.scale),
    year: toNullableInteger(row.year),
    color: toNullableText(row.color),
    price: toNullableMoneyAmount(row.price),
    currency: toNullableText(row.currency),
    availability: toNullableText(row.availability),
    seoTitle: toNullableText(row.seo_title),
    seoDescription: toNullableText(row.seo_description),
    publicPayload: row.public_payload,
    validationIssues: row.validation_issues,
    warnings: row.warnings,
    rawProposal: row.raw_proposal,
    sourceSnapshot: row.source_snapshot,
    publishedAt: toNullableIsoString(row.published_at),
    archivedAt: toNullableIsoString(row.archived_at),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
    createdBy: toNullableText(row.created_by),
  };
}

export async function getPublishedModelProducts(): Promise<
  PublishedModelProductRecord[]
> {
  const sql = getOwnerSql();
  if (!sql) return [];

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from published_model_products
    order by created_at desc
  `;

  return rows.map((row) => normalizeOverlayRow(row));
}

export async function getPublishedModelProductById(
  id: string,
): Promise<PublishedModelProductRecord | null> {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from published_model_products
    where id = ${id.trim()}
    limit 1
  `;

  return rows[0] ? normalizeOverlayRow(rows[0]) : null;
}

export async function getPublishedModelProductBySourceDraftId(
  draftId: string,
): Promise<PublishedModelProductRecord | null> {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from published_model_products
    where source_draft_id = ${draftId.trim()}
    limit 1
  `;

  return rows[0] ? normalizeOverlayRow(rows[0]) : null;
}

export async function updatePublishedModelProductStatus(
  id: string,
  status: PublishedModelProductStatus,
): Promise<PublishedModelProductRecord | null> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const rows = await sql`
    update published_model_products
    set
      public_status = ${status},
      archived_at = case
        when ${status} = 'archived' then now()
        else null
      end,
      updated_at = now()
    where id = ${id.trim()}
    returning *
  `;

  return rows[0] ? normalizeOverlayRow(rows[0]) : null;
}

export async function createPublishedModelProductFromDraft(
  draftId: string,
  createdBy?: string | null,
): Promise<CreatePublishedModelProductResult> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const normalizedDraftId = draftId.trim();
  const normalizedCreatedBy = createdBy?.trim() || null;

  const existingOverlay =
    await getPublishedModelProductBySourceDraftId(normalizedDraftId);
  if (existingOverlay) {
    return {
      overlay: existingOverlay,
      created: false,
    };
  }

  const draft = await getOwnerProductDraftById(normalizedDraftId);
  if (!draft) {
    throw new PublishedModelProductCreateError(
      "draft_not_found",
      "Owner product draft was not found.",
    );
  }

  if (draft.draftStatus !== "ready_for_publish") {
    throw new PublishedModelProductCreateError(
      "draft_not_ready",
      "Owner product draft must be ready_for_publish before an overlay can be created.",
    );
  }

  const conversion = createProductPublishProposalFromDraft(
    draft,
    getAllCatalogProducts(),
  );
  if (!conversion.canPublish) {
    throw new PublishedModelProductCreateError(
      "publish_validation_failed",
      conversion.blockingIssues
        .map((issue) => issue.message)
        .join(" ") || "Owner product draft has blocking publish issues.",
    );
  }

  const proposal = conversion.proposal;

  return sql.begin(async (transaction) => {
    const existingRows = await transaction`
      select *
      from published_model_products
      where source_draft_id = ${normalizedDraftId}
      limit 1
    `;

    if (existingRows[0]) {
      return {
        overlay: normalizeOverlayRow(existingRows[0]),
        created: false,
      };
    }

    const overlayId = crypto.randomUUID();
    const insertedRows = await transaction`
      insert into published_model_products (
        id,
        source_draft_id,
        source_candidate_id,
        source_row_id,
        source_batch_id,
        public_status,
        product_family,
        product_type,
        category,
        target_path,
        slug,
        title,
        sku,
        original_supplier_sku,
        model_manufacturer,
        vehicle_brand,
        vehicle_model,
        vehicle_type,
        scale,
        year,
        color,
        price,
        currency,
        availability,
        seo_title,
        seo_description,
        public_payload,
        validation_issues,
        warnings,
        raw_proposal,
        source_snapshot,
        created_by
      ) values (
        ${overlayId},
        ${draft.id},
        ${proposal.sourceCandidateId},
        ${proposal.sourceRowId},
        ${proposal.sourceBatchId},
        ${"draft_overlay"},
        ${proposal.productFamily},
        ${proposal.productType},
        ${proposal.category},
        ${proposal.pathTarget},
        ${proposal.slug},
        ${proposal.title},
        ${proposal.sku},
        ${proposal.originalSupplierSku},
        ${proposal.modelManufacturer},
        ${proposal.vehicleBrand},
        ${proposal.vehicleModel},
        ${proposal.vehicleType},
        ${proposal.scale},
        ${proposal.year},
        ${proposal.color},
        ${proposal.price?.amount ?? null},
        ${proposal.currency},
        ${proposal.availability},
        ${proposal.seoTitle},
        ${proposal.seoDescription},
        ${transaction.json(toJsonValue(proposal))},
        ${transaction.json(toJsonValue(conversion.issues))},
        ${transaction.json(toJsonValue(conversion.warnings))},
        ${transaction.json(toJsonValue(conversion))},
        ${transaction.json(toJsonValue(draft.sourceSnapshot))},
        ${normalizedCreatedBy}
      )
      on conflict (source_draft_id) do nothing
      returning *
    `;

    if (insertedRows[0]) {
      return {
        overlay: normalizeOverlayRow(insertedRows[0]),
        created: true,
      };
    }

    const conflictRows = await transaction`
      select *
      from published_model_products
      where source_draft_id = ${normalizedDraftId}
      limit 1
    `;

    if (!conflictRows[0]) {
      throw new Error("Unable to create or load published model overlay.");
    }

    return {
      overlay: normalizeOverlayRow(conflictRows[0]),
      created: false,
    };
  });
}
