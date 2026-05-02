import type postgres from "postgres";
import type {
  SupplierImportPreviewResult,
  SupplierImportPreviewRow,
  SupplierImportPreviewSummary,
} from "@/lib/suppliers/import-preview";
import { ensureOwnerSchema, getOwnerSql } from "./db";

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

function toIsoString(value: unknown) {
  return value instanceof Date
    ? value.toISOString()
    : new Date(String(value)).toISOString();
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
    rawRow: row.raw_row,
    importedProduct: row.imported_product ?? null,
    normalizedProduct: row.normalized_product ?? null,
    match: row.match ?? null,
    changes: row.changes ?? [],
    issues: row.issues ?? [],
    createdAt: toIsoString(row.created_at),
  };
}

function getSafeText(value: string, fallback: string) {
  const trimmed = value.trim();
  return trimmed ? trimmed : fallback;
}

function createRowId(batchId: string, row: SupplierImportPreviewRow) {
  return `${batchId}:row:${row.rowIndex}`;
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
