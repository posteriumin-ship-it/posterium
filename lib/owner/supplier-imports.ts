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

export interface OwnerSupplierImportBatchReviewSummary {
  pendingReviewRows: number;
  approvedReviewRows: number;
  rejectedReviewRows: number;
  ignoredReviewRows: number;
  reviewedRows: number;
  reviewTotalRows: number;
  reviewProgressPercent: number;
}

export interface OwnerSupplierImportBatchRecord
  extends SupplierImportPreviewSummary,
    OwnerSupplierImportBatchReviewSummary {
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
  productCandidateId: string | null;
  productCandidateStatus: string | null;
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

export interface UpdateSupplierImportRowsReviewStatusInput {
  rowIds: readonly string[];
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

function normalizeReviewSummary(
  row: Record<string, unknown>,
): OwnerSupplierImportBatchReviewSummary {
  const pendingReviewRows = Number(row.pending_review_rows ?? 0);
  const approvedReviewRows = Number(row.approved_review_rows ?? 0);
  const rejectedReviewRows = Number(row.rejected_review_rows ?? 0);
  const ignoredReviewRows = Number(row.ignored_review_rows ?? 0);
  const reviewedRows = Number(row.reviewed_rows ?? 0);
  const reviewTotalRows = Number(row.review_total_rows ?? 0);
  const rawProgressPercent = Number(row.review_progress_percent ?? 0);

  return {
    pendingReviewRows,
    approvedReviewRows,
    rejectedReviewRows,
    ignoredReviewRows,
    reviewedRows,
    reviewTotalRows,
    reviewProgressPercent: Number.isFinite(rawProgressPercent)
      ? rawProgressPercent
      : 0,
  };
}

function normalizeBatchRow(
  row: Record<string, unknown>,
): OwnerSupplierImportBatchRecord {
  const previewSummary = normalizeSummary(row.preview_summary);
  const reviewSummary = normalizeReviewSummary(row);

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
    ...reviewSummary,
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
    productCandidateId:
      typeof row.product_candidate_id === "string"
        ? row.product_candidate_id
        : null,
    productCandidateStatus:
      typeof row.product_candidate_status === "string"
        ? row.product_candidate_status
        : null,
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

  return normalizeBatchRow({
    ...batch,
    pending_review_rows: input.preview.rows.length,
    approved_review_rows: 0,
    rejected_review_rows: 0,
    ignored_review_rows: 0,
    reviewed_rows: 0,
    review_total_rows: input.preview.rows.length,
    review_progress_percent: 0,
  });
}

export async function getSupplierImportBatches(): Promise<
  OwnerSupplierImportBatchRecord[]
> {
  const sql = getOwnerSql();
  if (!sql) return [];

  await ensureOwnerSchema();
  const rows = await sql`
    select
      b.*,
      coalesce(r.pending_review_rows, 0)::integer as pending_review_rows,
      coalesce(r.approved_review_rows, 0)::integer as approved_review_rows,
      coalesce(r.rejected_review_rows, 0)::integer as rejected_review_rows,
      coalesce(r.ignored_review_rows, 0)::integer as ignored_review_rows,
      coalesce(r.reviewed_rows, 0)::integer as reviewed_rows,
      coalesce(r.review_total_rows, 0)::integer as review_total_rows,
      case
        when coalesce(r.review_total_rows, 0) = 0 then 0
        else round((coalesce(r.reviewed_rows, 0)::numeric / r.review_total_rows::numeric) * 100)::integer
      end as review_progress_percent
    from supplier_import_batches b
    left join (
      select
        batch_id,
        count(*)::integer as review_total_rows,
        count(*) filter (
          where review_status is null
            or review_status not in ('approved', 'rejected', 'ignored')
        )::integer as pending_review_rows,
        count(*) filter (where review_status = 'approved')::integer as approved_review_rows,
        count(*) filter (where review_status = 'rejected')::integer as rejected_review_rows,
        count(*) filter (where review_status = 'ignored')::integer as ignored_review_rows,
        count(*) filter (where review_status in ('approved', 'rejected', 'ignored'))::integer as reviewed_rows
      from supplier_import_rows
      group by batch_id
    ) r on r.batch_id = b.id
    order by b.created_at desc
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
      select
        b.*,
        coalesce(r.pending_review_rows, 0)::integer as pending_review_rows,
        coalesce(r.approved_review_rows, 0)::integer as approved_review_rows,
        coalesce(r.rejected_review_rows, 0)::integer as rejected_review_rows,
        coalesce(r.ignored_review_rows, 0)::integer as ignored_review_rows,
        coalesce(r.reviewed_rows, 0)::integer as reviewed_rows,
        coalesce(r.review_total_rows, 0)::integer as review_total_rows,
        case
          when coalesce(r.review_total_rows, 0) = 0 then 0
          else round((coalesce(r.reviewed_rows, 0)::numeric / r.review_total_rows::numeric) * 100)::integer
        end as review_progress_percent
      from supplier_import_batches b
      left join (
        select
          batch_id,
          count(*)::integer as review_total_rows,
          count(*) filter (
            where review_status is null
              or review_status not in ('approved', 'rejected', 'ignored')
          )::integer as pending_review_rows,
          count(*) filter (where review_status = 'approved')::integer as approved_review_rows,
          count(*) filter (where review_status = 'rejected')::integer as rejected_review_rows,
          count(*) filter (where review_status = 'ignored')::integer as ignored_review_rows,
          count(*) filter (where review_status in ('approved', 'rejected', 'ignored'))::integer as reviewed_rows
        from supplier_import_rows
        where batch_id = ${id}
        group by batch_id
      ) r on r.batch_id = b.id
      where b.id = ${id}
      limit 1
    `,
    sql`
      select
        r.*,
        c.id as product_candidate_id,
        c.candidate_status as product_candidate_status
      from supplier_import_rows r
      left join supplier_product_candidates c on c.source_row_id = r.id
      where r.batch_id = ${id}
      order by r.row_index asc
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

export async function updateSupplierImportRowsReviewStatus(
  input: UpdateSupplierImportRowsReviewStatusInput,
): Promise<OwnerSupplierImportRowReviewRecord[]> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const rowIds = Array.from(
    new Set(
      input.rowIds
        .map((rowId) => rowId.trim())
        .filter((rowId) => rowId.length > 0),
    ),
  );

  if (rowIds.length === 0) return [];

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
    where id = any(${rowIds}::text[])
    returning
      id,
      batch_id,
      review_status,
      reviewed_at,
      reviewed_by,
      review_note
  `;

  return rows.map((row) => normalizeRowReview(row));
}
