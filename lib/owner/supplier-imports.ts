import type postgres from "postgres";
import type {
  SupplierImportPreviewResult,
  SupplierImportPreviewRow,
  SupplierImportPreviewSummary,
} from "@/lib/suppliers/import-preview";
import { ensureOwnerSchema, getOwnerSql } from "./db";

export const SUPPLIER_IMPORT_ROW_REVIEW_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "ignored",
] as const;

export type SupplierImportRowReviewStatus =
  (typeof SUPPLIER_IMPORT_ROW_REVIEW_STATUSES)[number];

export interface SaveSupplierImportPreviewInput {
  supplierName: string;
  sourceName: string;
  preview: SupplierImportPreviewResult;
  createdBy?: string | null;
}

export interface OwnerSupplierImportBatchRecord
  extends SupplierImportPreviewSummary {
  id: string;
  supplierName: string;
  sourceName: string;
  importBatchId: string | null;
  previewSummary: SupplierImportPreviewSummary;
  rawPreview: SupplierImportPreviewResult | null;
  createdAt: string;
  createdBy: string | null;
}

export interface OwnerSupplierImportRowRecord {
  id: string;
  batchId: string;
  rowIndex: number;
  status: string;
  reviewStatus: SupplierImportRowReviewStatus;
  reviewedAt: string | null;
  reviewedBy: string | null;
  reviewNote: string | null;
  rawRow: unknown;
  importedProduct: unknown;
  normalizedProduct: unknown;
  match: unknown;
  changes: unknown;
  issues: unknown;
  createdAt: string;
}

export interface OwnerSupplierImportBatchDetail {
  batch: OwnerSupplierImportBatchRecord;
  rows: OwnerSupplierImportRowRecord[];
}

export interface UpdateSupplierImportRowReviewStatusInput {
  rowId: string;
  status: SupplierImportRowReviewStatus;
  note?: string | null;
  reviewedBy?: string | null;
}

export interface OwnerSupplierImportRowReviewRecord {
  id: string;
  batchId: string;
  reviewStatus: SupplierImportRowReviewStatus;
  reviewedAt: string | null;
  reviewedBy: string | null;
  reviewNote: string | null;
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

function toJsonValue(value: unknown): postgres.JSONValue {
  return JSON.parse(JSON.stringify(value)) as postgres.JSONValue;
}

function normalizeSummary(value: unknown): SupplierImportPreviewSummary {
  const summary = value as Partial<SupplierImportPreviewSummary> | null;

  return {
    totalRows: Number(summary?.totalRows ?? 0),
    normalizedRows: Number(summary?.normalizedRows ?? 0),
    invalidRows: Number(summary?.invalidRows ?? 0),
    highConfidenceMatches: Number(summary?.highConfidenceMatches ?? 0),
    mediumConfidenceMatches: Number(summary?.mediumConfidenceMatches ?? 0),
    lowConfidenceMatches: Number(summary?.lowConfidenceMatches ?? 0),
    manualReviewRequired: Number(summary?.manualReviewRequired ?? 0),
    newProductCandidates: Number(summary?.newProductCandidates ?? 0),
  };
}

function normalizeBatchRow(
  row: Record<string, unknown>,
): OwnerSupplierImportBatchRecord {
  const previewSummary = normalizeSummary(row.preview_summary);

  return {
    id: String(row.id),
    supplierName: String(row.supplier_name),
    sourceName: String(row.source_name),
    importBatchId:
      typeof row.import_batch_id === "string" ? row.import_batch_id : null,
    totalRows: Number(row.total_rows),
    normalizedRows: Number(row.normalized_rows),
    invalidRows: Number(row.invalid_rows),
    highConfidenceMatches: Number(row.high_confidence_matches),
    mediumConfidenceMatches: Number(row.medium_confidence_matches),
    lowConfidenceMatches: Number(row.low_confidence_matches),
    manualReviewRequired: Number(row.manual_review_required),
    newProductCandidates: Number(row.new_product_candidates),
    previewSummary,
    rawPreview:
      row.raw_preview && typeof row.raw_preview === "object"
        ? (row.raw_preview as SupplierImportPreviewResult)
        : null,
    createdBy: typeof row.created_by === "string" ? row.created_by : null,
    createdAt: toIsoString(row.created_at),
  };
}

function normalizeImportRow(
  row: Record<string, unknown>,
): OwnerSupplierImportRowRecord {
  return {
    id: String(row.id),
    batchId: String(row.batch_id),
    rowIndex: Number(row.row_index),
    status: String(row.status),
    reviewStatus: normalizeReviewStatus(row.review_status),
    reviewedAt: toNullableIsoString(row.reviewed_at),
    reviewedBy: typeof row.reviewed_by === "string" ? row.reviewed_by : null,
    reviewNote: typeof row.review_note === "string" ? row.review_note : null,
    rawRow: row.raw_row,
    importedProduct: row.imported_product ?? null,
    normalizedProduct: row.normalized_product ?? null,
    match: row.match ?? null,
    changes: row.changes ?? [],
    issues: row.issues ?? [],
    createdAt: toIsoString(row.created_at),
  };
}

function normalizeRowReview(
  row: Record<string, unknown>,
): OwnerSupplierImportRowReviewRecord {
  return {
    id: String(row.id),
    batchId: String(row.batch_id),
    reviewStatus: normalizeReviewStatus(row.review_status),
    reviewedAt: toNullableIsoString(row.reviewed_at),
    reviewedBy: typeof row.reviewed_by === "string" ? row.reviewed_by : null,
    reviewNote: typeof row.review_note === "string" ? row.review_note : null,
  };
}

function getSafeText(value: string, fallback: string) {
  const trimmed = value.trim();
  return trimmed ? trimmed : fallback;
}

function createRowId(batchId: string, row: SupplierImportPreviewRow) {
  return `${batchId}:row:${row.rowIndex}`;
}

export function isSupplierImportRowReviewStatus(
  value: string,
): value is SupplierImportRowReviewStatus {
  return SUPPLIER_IMPORT_ROW_REVIEW_STATUSES.some((status) => status === value);
}

function normalizeReviewStatus(value: unknown): SupplierImportRowReviewStatus {
  return typeof value === "string" && isSupplierImportRowReviewStatus(value)
    ? value
    : "pending";
}

export async function saveSupplierImportPreview(
  input: SaveSupplierImportPreviewInput,
): Promise<OwnerSupplierImportBatchRecord> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const id = crypto.randomUUID();
  const summary = input.preview.summary;
  const supplierName = getSafeText(input.supplierName, "Unknown supplier");
  const sourceName = getSafeText(input.sourceName, "Import preview");
  const createdBy = input.createdBy?.trim() || null;
  const previewJson = toJsonValue(input.preview);
  const summaryJson = toJsonValue(summary);

  const [batch] = await sql.begin(async (transaction) => {
    const batchRows = await transaction`
      insert into supplier_import_batches (
        id,
        supplier_name,
        source_name,
        import_batch_id,
        total_rows,
        normalized_rows,
        invalid_rows,
        high_confidence_matches,
        medium_confidence_matches,
        low_confidence_matches,
        manual_review_required,
        new_product_candidates,
        preview_summary,
        raw_preview,
        created_by
      ) values (
        ${id},
        ${supplierName},
        ${sourceName},
        ${input.preview.importBatchId},
        ${summary.totalRows},
        ${summary.normalizedRows},
        ${summary.invalidRows},
        ${summary.highConfidenceMatches},
        ${summary.mediumConfidenceMatches},
        ${summary.lowConfidenceMatches},
        ${summary.manualReviewRequired},
        ${summary.newProductCandidates},
        ${transaction.json(summaryJson)},
        ${transaction.json(previewJson)},
        ${createdBy}
      )
      returning *
    `;

    for (const row of input.preview.rows) {
      await transaction`
        insert into supplier_import_rows (
          id,
          batch_id,
          row_index,
          status,
          raw_row,
          imported_product,
          normalized_product,
          match,
          changes,
          issues
        ) values (
          ${createRowId(id, row)},
          ${id},
          ${row.rowIndex},
          ${row.status},
          ${transaction.json(toJsonValue(row.rawRow))},
          ${row.importedProduct === null ? null : transaction.json(toJsonValue(row.importedProduct))},
          ${row.normalizedProduct === null ? null : transaction.json(toJsonValue(row.normalizedProduct))},
          ${row.match === null ? null : transaction.json(toJsonValue(row.match))},
          ${transaction.json(toJsonValue(row.changes))},
          ${transaction.json(toJsonValue(row.issues))}
        )
      `;
    }

    return batchRows;
  });

  return normalizeBatchRow(batch);
}

export async function getSupplierImportBatches(): Promise<
  OwnerSupplierImportBatchRecord[]
> {
  const sql = getOwnerSql();
  if (!sql) return [];

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from supplier_import_batches
    order by created_at desc
  `;

  return rows.map((row) => normalizeBatchRow(row));
}

export async function getSupplierImportBatchById(
  id: string,
): Promise<OwnerSupplierImportBatchDetail | null> {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();
  const [batchRows, rowRows] = await Promise.all([
    sql`
      select *
      from supplier_import_batches
      where id = ${id}
      limit 1
    `,
    sql`
      select *
      from supplier_import_rows
      where batch_id = ${id}
      order by row_index asc
    `,
  ]);

  if (!batchRows[0]) return null;

  return {
    batch: normalizeBatchRow(batchRows[0]),
    rows: rowRows.map((row) => normalizeImportRow(row)),
  };
}

export async function updateSupplierImportRowReviewStatus(
  input: UpdateSupplierImportRowReviewStatusInput,
): Promise<OwnerSupplierImportRowReviewRecord | null> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const rowId = input.rowId.trim();
  const reviewNote = input.note?.trim() || null;
  const reviewedBy = input.reviewedBy?.trim() || null;

  const rows = await sql`
    update supplier_import_rows
    set
      review_status = ${input.status},
      reviewed_at = case
        when ${input.status} = 'pending' then null
        else now()
      end,
      reviewed_by = case
        when ${input.status} = 'pending' then null
        else ${reviewedBy}
      end,
      review_note = ${reviewNote}
    where id = ${rowId}
    returning
      id,
      batch_id,
      review_status,
      reviewed_at,
      reviewed_by,
      review_note
  `;

  if (!rows[0]) return null;

  return normalizeRowReview(rows[0]);
}
