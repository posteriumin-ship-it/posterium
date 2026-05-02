import type postgres from "postgres";
import { ensureOwnerSchema, getOwnerSql } from "./db";

export const PRODUCT_CANDIDATE_STATUSES = [
  "draft",
  "needs_review",
  "rejected",
  "ready_for_product",
  "archived",
] as const;

export type ProductCandidateStatus =
  (typeof PRODUCT_CANDIDATE_STATUSES)[number];

export type ProductCandidateCreateErrorCode =
  | "row_not_found"
  | "row_not_approved"
  | "missing_product_snapshot";

export class ProductCandidateCreateError extends Error {
  code: ProductCandidateCreateErrorCode;

  constructor(code: ProductCandidateCreateErrorCode, message: string) {
    super(message);
    this.name = "ProductCandidateCreateError";
    this.code = code;
  }
}

export interface OwnerProductCandidateRecord {
  id: string;
  sourceRowId: string;
  sourceBatchId: string;
  candidateStatus: ProductCandidateStatus;
  productFamily: string | null;
  productType: string | null;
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
  rawCandidate: unknown;
  sourceSnapshot: unknown;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
}

export interface CreateProductCandidateResult {
  candidate: OwnerProductCandidateRecord;
  created: boolean;
}

export interface UpdateProductCandidateInput {
  candidateStatus?: ProductCandidateStatus;
  productFamily?: string | null;
  productType?: string | null;
  title?: string | null;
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
}

interface CandidateFields {
  productFamily: string | null;
  productType: string | null;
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
  if (isRecord(value)) return toNullableMoneyAmount(value.amount);

  return null;
}

function toJsonValue(value: unknown): postgres.JSONValue {
  return JSON.parse(JSON.stringify(value)) as postgres.JSONValue;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getText(record: unknown, key: string) {
  return isRecord(record) ? toNullableText(record[key]) : null;
}

function getInteger(record: unknown, key: string) {
  return isRecord(record) ? toNullableInteger(record[key]) : null;
}

function getMoneyAmount(record: unknown, key: string) {
  return isRecord(record) ? toNullableMoneyAmount(record[key]) : null;
}

function getMoneyCurrency(record: unknown, key: string) {
  if (!isRecord(record)) return null;
  const value = record[key];
  return isRecord(value) ? toNullableText(value.currency) : null;
}

export function isProductCandidateStatus(
  value: string,
): value is ProductCandidateStatus {
  return PRODUCT_CANDIDATE_STATUSES.some((status) => status === value);
}

function normalizeCandidateStatus(value: unknown): ProductCandidateStatus {
  return typeof value === "string" && isProductCandidateStatus(value)
    ? value
    : "draft";
}

function normalizeCandidateRow(
  row: Record<string, unknown>,
): OwnerProductCandidateRecord {
  return {
    id: String(row.id),
    sourceRowId: String(row.source_row_id),
    sourceBatchId: String(row.source_batch_id),
    candidateStatus: normalizeCandidateStatus(row.candidate_status),
    productFamily: toNullableText(row.product_family),
    productType: toNullableText(row.product_type),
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
    rawCandidate: row.raw_candidate,
    sourceSnapshot: row.source_snapshot,
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
    createdBy: toNullableText(row.created_by),
  };
}

function getCandidateFields(input: {
  importedProduct: unknown;
  normalizedProduct: unknown;
}): CandidateFields | null {
  if (!isRecord(input.importedProduct) && !isRecord(input.normalizedProduct)) {
    return null;
  }

  const normalizedProduct = input.normalizedProduct;
  const importedProduct = input.importedProduct;
  const price =
    getMoneyAmount(normalizedProduct, "price") ??
    getMoneyAmount(importedProduct, "price");
  const currency =
    getText(normalizedProduct, "currency") ??
    getMoneyCurrency(normalizedProduct, "price") ??
    getText(importedProduct, "currency") ??
    getMoneyCurrency(importedProduct, "price");

  return {
    productFamily:
      getText(normalizedProduct, "productFamily") ??
      getText(importedProduct, "productFamily"),
    productType:
      getText(normalizedProduct, "productType") ??
      getText(importedProduct, "productType"),
    title:
      getText(normalizedProduct, "title") ?? getText(importedProduct, "title"),
    sku:
      getText(normalizedProduct, "normalizedSku") ??
      getText(importedProduct, "sku") ??
      getText(importedProduct, "originalSku"),
    originalSupplierSku:
      getText(normalizedProduct, "originalSku") ??
      getText(importedProduct, "originalSku") ??
      getText(importedProduct, "sku"),
    modelManufacturer:
      getText(normalizedProduct, "modelManufacturer") ??
      getText(importedProduct, "modelManufacturer"),
    vehicleBrand:
      getText(normalizedProduct, "vehicleBrand") ??
      getText(importedProduct, "vehicleBrand"),
    vehicleModel:
      getText(normalizedProduct, "vehicleModel") ??
      getText(importedProduct, "vehicleModel"),
    vehicleType:
      getText(normalizedProduct, "vehicleType") ??
      getText(importedProduct, "vehicleType"),
    scale: getText(normalizedProduct, "scale") ?? getText(importedProduct, "scale"),
    year:
      getInteger(normalizedProduct, "year") ?? getInteger(importedProduct, "year"),
    color: getText(normalizedProduct, "color") ?? getText(importedProduct, "color"),
    price,
    currency,
  };
}

function getSourceSnapshot(row: Record<string, unknown>) {
  return {
    sourceRowId: row.id,
    sourceBatchId: row.batch_id,
    rowIndex: row.row_index,
    rowStatus: row.status,
    reviewStatus: row.review_status,
    supplierName: row.supplier_name,
    sourceName: row.source_name,
    rawRow: row.raw_row,
    importedProduct: row.imported_product ?? null,
    normalizedProduct: row.normalized_product ?? null,
    match: row.match ?? null,
    changes: row.changes ?? [],
    issues: row.issues ?? [],
  };
}

function getRawCandidate(fields: CandidateFields, sourceSnapshot: unknown) {
  return {
    candidateStatus: "draft",
    productFamily: fields.productFamily,
    productType: fields.productType,
    title: fields.title,
    sku: fields.sku,
    originalSupplierSku: fields.originalSupplierSku,
    modelManufacturer: fields.modelManufacturer,
    vehicleBrand: fields.vehicleBrand,
    vehicleModel: fields.vehicleModel,
    vehicleType: fields.vehicleType,
    scale: fields.scale,
    year: fields.year,
    color: fields.color,
    price: fields.price,
    currency: fields.currency,
    sourceSnapshot,
  };
}

export async function createProductCandidateFromImportRow(
  rowId: string,
  createdBy?: string | null,
): Promise<CreateProductCandidateResult> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const normalizedRowId = rowId.trim();
  const normalizedCreatedBy = createdBy?.trim() || null;

  return sql.begin(async (transaction) => {
    const rows = await transaction`
      select
        r.*,
        b.supplier_name,
        b.source_name
      from supplier_import_rows r
      join supplier_import_batches b on b.id = r.batch_id
      where r.id = ${normalizedRowId}
      limit 1
    `;
    const row = rows[0];

    if (!row) {
      throw new ProductCandidateCreateError(
        "row_not_found",
        "Supplier import row was not found.",
      );
    }

    if (row.review_status !== "approved") {
      throw new ProductCandidateCreateError(
        "row_not_approved",
        "Product candidates can only be created from approved import rows.",
      );
    }

    const existingRows = await transaction`
      select *
      from supplier_product_candidates
      where source_row_id = ${normalizedRowId}
      limit 1
    `;

    if (existingRows[0]) {
      return {
        candidate: normalizeCandidateRow(existingRows[0]),
        created: false,
      };
    }

    const fields = getCandidateFields({
      importedProduct: row.imported_product ?? null,
      normalizedProduct: row.normalized_product ?? null,
    });

    if (!fields) {
      throw new ProductCandidateCreateError(
        "missing_product_snapshot",
        "Approved row does not have a saved imported or normalized product snapshot.",
      );
    }

    const id = crypto.randomUUID();
    const sourceSnapshot = getSourceSnapshot(row);
    const rawCandidate = getRawCandidate(fields, sourceSnapshot);

    const insertedRows = await transaction`
      insert into supplier_product_candidates (
        id,
        source_row_id,
        source_batch_id,
        candidate_status,
        product_family,
        product_type,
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
        raw_candidate,
        source_snapshot,
        created_by
      ) values (
        ${id},
        ${normalizedRowId},
        ${String(row.batch_id)},
        ${"draft"},
        ${fields.productFamily},
        ${fields.productType},
        ${fields.title},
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
        ${transaction.json(toJsonValue(rawCandidate))},
        ${transaction.json(toJsonValue(sourceSnapshot))},
        ${normalizedCreatedBy}
      )
      on conflict (source_row_id) do nothing
      returning *
    `;

    if (insertedRows[0]) {
      return {
        candidate: normalizeCandidateRow(insertedRows[0]),
        created: true,
      };
    }

    const conflictRows = await transaction`
      select *
      from supplier_product_candidates
      where source_row_id = ${normalizedRowId}
      limit 1
    `;

    if (!conflictRows[0]) {
      throw new Error("Unable to create or load product candidate.");
    }

    return {
      candidate: normalizeCandidateRow(conflictRows[0]),
      created: false,
    };
  });
}

export async function getProductCandidates(): Promise<
  OwnerProductCandidateRecord[]
> {
  const sql = getOwnerSql();
  if (!sql) return [];

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from supplier_product_candidates
    order by created_at desc
  `;

  return rows.map((row) => normalizeCandidateRow(row));
}

export async function getProductCandidateById(
  id: string,
): Promise<OwnerProductCandidateRecord | null> {
  const sql = getOwnerSql();
  if (!sql) return null;

  await ensureOwnerSchema();
  const rows = await sql`
    select *
    from supplier_product_candidates
    where id = ${id.trim()}
    limit 1
  `;

  return rows[0] ? normalizeCandidateRow(rows[0]) : null;
}

function pickUpdatedValue<T>(
  input: UpdateProductCandidateInput,
  key: keyof UpdateProductCandidateInput,
  fallback: T,
) {
  return Object.prototype.hasOwnProperty.call(input, key)
    ? (input[key] as T)
    : fallback;
}

export async function updateProductCandidate(
  id: string,
  input: UpdateProductCandidateInput,
): Promise<OwnerProductCandidateRecord | null> {
  const sql = getOwnerSql();
  if (!sql) {
    throw new Error("Owner database is not configured.");
  }

  await ensureOwnerSchema();

  const current = await getProductCandidateById(id);
  if (!current) return null;

  const rows = await sql`
    update supplier_product_candidates
    set
      candidate_status = ${pickUpdatedValue(input, "candidateStatus", current.candidateStatus)},
      product_family = ${pickUpdatedValue(input, "productFamily", current.productFamily)},
      product_type = ${pickUpdatedValue(input, "productType", current.productType)},
      title = ${pickUpdatedValue(input, "title", current.title)},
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
      updated_at = now()
    where id = ${id.trim()}
    returning *
  `;

  return rows[0] ? normalizeCandidateRow(rows[0]) : null;
}
