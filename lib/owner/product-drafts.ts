import type postgres from "postgres";
import { createProductDraftProposalFromCandidate } from "./product-draft-contract";
import {
  getProductCandidateById,
  type OwnerProductCandidateRecord,
} from "./product-candidates";
import { ensureOwnerSchema, getOwnerSql } from "./db";

export const OWNER_PRODUCT_DRAFT_STATUSES = [
  "draft",
  "needs_review",
  "ready_for_publish",
  "rejected",
  "archived",
] as const;

export type OwnerProductDraftStatus =
  (typeof OWNER_PRODUCT_DRAFT_STATUSES)[number];

export type OwnerProductDraftCreateErrorCode =
  | "candidate_not_found"
  | "candidate_not_ready"
  | "draft_validation_failed";

export class OwnerProductDraftCreateError extends Error {
  code: OwnerProductDraftCreateErrorCode;

  constructor(code: OwnerProductDraftCreateErrorCode, message: string) {
    super(message);
    this.name = "OwnerProductDraftCreateError";
    this.code = code;
  }
}

export interface OwnerProductDraftRecord {
  id: string;
  sourceCandidateId: string | null;
  sourceRowId: string | null;
  sourceBatchId: string | null;
  draftStatus: OwnerProductDraftStatus;
  productFamily: string | null;
  productType: string | null;
  title: string | null;
  slug: string | null;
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
  seoTitle: string | null;
  seoDescription: string | null;
  validationIssues: unknown;
  warnings: unknown;
  rawProposal: unknown;
  sourceSnapshot: unknown;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
}

export interface CreateOwnerProductDraftResult {
  draft: OwnerProductDraftRecord;
  created: boolean;
}

export interface UpdateOwnerProductDraftInput {
  draftStatus?: OwnerProductDraftStatus;
  productFamily?: string | null;
  productType?: string | null;
  title?: string;
  slug?: string | null;
  sku?: string | null;
  originalSupplierSku?: string | null;
  modelManufacturer?: string | null;
  vehicleBrand?: string | null;
  vehicleModel?: string | null;
  vehicleType?: string | null;
  scale?: string | null;
  year?: number | null;
  color?: string | null;
  price?: number | null;
  currency?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

function toIsoString(value: unknown) {
  return value instanceof Date
    ? value.toISOString()
    : new Date(String(value)).toISOString();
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

export function isOwnerProductDraftStatus(
  value: string,
): value is OwnerProductDraftStatus {
  return OWNER_PRODUCT_DRAFT_STATUSES.some((status) => status === value);
}

function normalizeDraftStatus(value: unknown): OwnerProductDraftStatus {
  return typeof value === "string" && isOwnerProductDraftStatus(value)
    ? value
    : "draft";
}

function normalizeDraftRow(row: Record<string, unknown>): OwnerProductDraftRecord {
  return {
    id: String(row.id),
    sourceCandidateId: toNullableText(row.source_candidate_id),
    sourceRowId: toNullableText(row.source_row_id),
    sourceBatchId: toNullableText(row.source_batch_id),
    draftStatus: normalizeDraftStatus(row.draft_status),
    productFamily: toNullableText(row.product_family),
    productType: toNullableText(row.product_type),
    title: toNullableText(row.title),
    slug: toNullableText(row.slug),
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
    seoTitle: toNullableText(row.seo_title),
    seoDescription: toNullableText(row.seo_description),
    validationIssues: row.validation_issues,
    warnings: row.warnings,
    rawProposal: row.raw_proposal,
    sourceSnapshot: row.source_snapshot,
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
    createdBy: toNullableText(row.created_by),
  };
}

function pickUpdatedValue<T>(
  input: UpdateOwnerProductDraftInput,
  key: keyof UpdateOwnerProductDraftInput,
  fallback: T,
) {
  return Object.prototype.hasOwnProperty.call(input, key)
    ? (input[key] as T)
    : fallback;
}

function getDraftSummaryFields(candidate: OwnerProductCandidateRecord) {
  const conversion = createProductDraftProposalFromCandidate(candidate);

  if (candidate.candidateStatus !== "ready_for_product") {
    throw new OwnerProductDraftCreateError(
      "candidate_not_ready",
      "Product candidate must be ready_for_product before an internal draft can be created.",
    );
  }

  if (!conversion.canCreateDraft) {
    throw new OwnerProductDraftCreateError(
      "draft_validation_failed",
      conversion.blockingIssues
        .map((issue) => issue.message)
        .join(" ") || "Product candidate has blocking validation issues.",
    );
  }

  const proposal = conversion.proposal;

  return {
    conversion,
    productFamily: proposal.productFamily,
    productType: proposal.productType,
    title: proposal.title,
    slug: proposal.slug.value,
    sku: proposal.sku,
    originalSupplierSku: proposal.originalSupplierSku,
    modelManufacturer: proposal.modelManufacturer,
    vehicleBrand: proposal.vehicle.vehicleBrand,
    vehicleModel: proposal.vehicle.vehicleModel,
    vehicleType: proposal.vehicle.vehicleType,
    scale: proposal.scale,
    year: proposal.vehicle.vehicleYear,
    color: proposal.vehicle.vehicleColor,
    price: proposal.price?.amount ?? null,
    currency: proposal.currency,
    seoTitle: proposal.seo.seoTitle,
    seoDescription: proposal.seo.seoDescription,
  };
}

export async function getOwnerProductDrafts(): Promise<
  OwnerProductDraftRecord[]
> {
  const sql = getOwnerSql();
  if (!sql) return [];

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from owner_product_drafts
    order by created_at desc
  `;

  return rows.map((row) => normalizeDraftRow(row));
}

export async function getOwnerProductDraftById(
  id: string,
): Promise<OwnerProductDraftRecord | null> {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from owner_product_drafts
    where id = ${id.trim()}
    limit 1
  `;

  return rows[0] ? normalizeDraftRow(rows[0]) : null;
}

export async function getOwnerProductDraftBySourceCandidateId(
  candidateId: string,
): Promise<OwnerProductDraftRecord | null> {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from owner_product_drafts
    where source_candidate_id = ${candidateId.trim()}
    limit 1
  `;

  return rows[0] ? normalizeDraftRow(rows[0]) : null;
}

export async function createOwnerProductDraftFromCandidate(
  candidateId: string,
  createdBy?: string | null,
): Promise<CreateOwnerProductDraftResult> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const normalizedCandidateId = candidateId.trim();
  const normalizedCreatedBy = createdBy?.trim() || null;

  const existingDraft =
    await getOwnerProductDraftBySourceCandidateId(normalizedCandidateId);
  if (existingDraft) {
    return {
      draft: existingDraft,
      created: false,
    };
  }

  const candidate = await getProductCandidateById(normalizedCandidateId);
  if (!candidate) {
    throw new OwnerProductDraftCreateError(
      "candidate_not_found",
      "Product candidate was not found.",
    );
  }

  const fields = getDraftSummaryFields(candidate);

  return sql.begin(async (transaction) => {
    const existingRows = await transaction`
      select *
      from owner_product_drafts
      where source_candidate_id = ${normalizedCandidateId}
      limit 1
    `;

    if (existingRows[0]) {
      return {
        draft: normalizeDraftRow(existingRows[0]),
        created: false,
      };
    }

    const draftId = crypto.randomUUID();

    const insertedRows = await transaction`
      insert into owner_product_drafts (
        id,
        source_candidate_id,
        source_row_id,
        source_batch_id,
        draft_status,
        product_family,
        product_type,
        title,
        slug,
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
        seo_title,
        seo_description,
        validation_issues,
        warnings,
        raw_proposal,
        source_snapshot,
        created_by
      ) values (
        ${draftId},
        ${candidate.id},
        ${candidate.sourceRowId},
        ${candidate.sourceBatchId},
        ${"draft"},
        ${fields.productFamily},
        ${fields.productType},
        ${fields.title},
        ${fields.slug},
        ${fields.sku},
        ${fields.originalSupplierSku},
        ${fields.modelManufacturer},
        ${fields.vehicleBrand},
        ${fields.vehicleModel},
        ${fields.vehicleType},
        ${fields.scale},
        ${fields.year},
        ${fields.color},
        ${fields.price},
        ${fields.currency},
        ${fields.seoTitle},
        ${fields.seoDescription},
        ${transaction.json(toJsonValue(fields.conversion.issues))},
        ${transaction.json(toJsonValue(fields.conversion.warnings))},
        ${transaction.json(toJsonValue(fields.conversion.proposal))},
        ${transaction.json(toJsonValue(candidate.sourceSnapshot))},
        ${normalizedCreatedBy}
      )
      on conflict (source_candidate_id) do nothing
      returning *
    `;

    if (insertedRows[0]) {
      return {
        draft: normalizeDraftRow(insertedRows[0]),
        created: true,
      };
    }

    const conflictRows = await transaction`
      select *
      from owner_product_drafts
      where source_candidate_id = ${normalizedCandidateId}
      limit 1
    `;

    if (!conflictRows[0]) {
      throw new Error("Unable to create or load owner product draft.");
    }

    return {
      draft: normalizeDraftRow(conflictRows[0]),
      created: false,
    };
  });
}

export async function updateOwnerProductDraft(
  id: string,
  input: UpdateOwnerProductDraftInput,
): Promise<OwnerProductDraftRecord | null> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const current = await getOwnerProductDraftById(id);
  if (!current) return null;

  const rows = await sql`
    update owner_product_drafts
    set
      draft_status = ${pickUpdatedValue(input, "draftStatus", current.draftStatus)},
      product_family = ${pickUpdatedValue(input, "productFamily", current.productFamily)},
      product_type = ${pickUpdatedValue(input, "productType", current.productType)},
      title = ${pickUpdatedValue(input, "title", current.title)},
      slug = ${pickUpdatedValue(input, "slug", current.slug)},
      sku = ${pickUpdatedValue(input, "sku", current.sku)},
      original_supplier_sku = ${pickUpdatedValue(input, "originalSupplierSku", current.originalSupplierSku)},
      model_manufacturer = ${pickUpdatedValue(input, "modelManufacturer", current.modelManufacturer)},
      vehicle_brand = ${pickUpdatedValue(input, "vehicleBrand", current.vehicleBrand)},
      vehicle_model = ${pickUpdatedValue(input, "vehicleModel", current.vehicleModel)},
      vehicle_type = ${pickUpdatedValue(input, "vehicleType", current.vehicleType)},
      scale = ${pickUpdatedValue(input, "scale", current.scale)},
      year = ${pickUpdatedValue(input, "year", current.year)},
      color = ${pickUpdatedValue(input, "color", current.color)},
      price = ${pickUpdatedValue(input, "price", current.price)},
      currency = ${pickUpdatedValue(input, "currency", current.currency)},
      seo_title = ${pickUpdatedValue(input, "seoTitle", current.seoTitle)},
      seo_description = ${pickUpdatedValue(input, "seoDescription", current.seoDescription)},
      updated_at = now()
    where id = ${id.trim()}
    returning *
  `;

  return rows[0] ? normalizeDraftRow(rows[0]) : null;
}
