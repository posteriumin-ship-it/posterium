import { getAllCatalogProducts } from "@/lib/catalog/products";
import type { CatalogProduct } from "@/lib/catalog/types";
import {
  PRODUCT_FAMILIES,
  PRODUCT_TYPES,
  type CatalogProductType,
  type ProductFamily,
} from "@/lib/catalog/taxonomy";
import {
  findSupplierImportColumn,
  getSupplierImportCellValue,
  getSupplierImportTextValue,
  hasGenericBrandColumn,
  isExplicitlyMapped,
  type SupplierImportColumnField,
  type SupplierImportColumnMapping,
  type SupplierImportRawRow,
  type SupplierImportRowValue,
} from "./column-mapping";
import { matchSupplierProductToCatalog } from "./matching";
import {
  normalizeImportedSupplierProduct,
  normalizeScale,
  normalizeTextForMatching,
} from "./normalize";
import { createSupplierChangesForMatch } from "./review";
import type {
  ImportedSupplierProduct,
  NormalizedSupplierProduct,
  SupplierChange,
  SupplierProductMatch,
} from "./types";

export type {
  SupplierImportColumnField,
  SupplierImportColumnMapping,
  SupplierImportRawRow,
  SupplierImportRowValue,
} from "./column-mapping";

export const SUPPLIER_IMPORT_ROW_STATUSES = [
  "invalid",
  "matched_high",
  "matched_medium",
  "matched_low",
  "manual_review_required",
  "new_product_candidate",
] as const;

export type SupplierImportRowStatus =
  (typeof SUPPLIER_IMPORT_ROW_STATUSES)[number];

export type SupplierImportRowIssueSeverity = "error" | "warning" | "info";

export type SupplierImportRowIssueCode =
  | "missing_title"
  | "missing_sku"
  | "missing_scale"
  | "unknown_product_family"
  | "unknown_product_type"
  | "ambiguous_brand_manufacturer"
  | "low_confidence_match"
  | "manual_review_required"
  | "competing_match_candidates";

export interface SupplierImportRowIssue {
  code: SupplierImportRowIssueCode;
  severity: SupplierImportRowIssueSeverity;
  message: string;
  field: SupplierImportColumnField | null;
}

export interface SupplierImportPreviewInput {
  supplierId: string;
  importSourceId?: string | null;
  importBatchId?: string | null;
  rows: readonly SupplierImportRawRow[];
  columnMapping?: SupplierImportColumnMapping;
  defaultProductFamily?: ProductFamily | string | null;
  defaultProductType?: CatalogProductType | string | null;
  catalogProducts?: readonly CatalogProduct[];
}

export interface SupplierImportPreviewRow {
  rowIndex: number;
  rawRow: SupplierImportRawRow;
  importedProduct: ImportedSupplierProduct | null;
  normalizedProduct: NormalizedSupplierProduct | null;
  match: SupplierProductMatch | null;
  changes: readonly SupplierChange[];
  status: SupplierImportRowStatus;
  issues: readonly SupplierImportRowIssue[];
}

export interface SupplierImportPreviewSummary {
  totalRows: number;
  normalizedRows: number;
  invalidRows: number;
  highConfidenceMatches: number;
  mediumConfidenceMatches: number;
  lowConfidenceMatches: number;
  manualReviewRequired: number;
  newProductCandidates: number;
}

export interface SupplierImportPreviewResult {
  supplierId: string;
  importSourceId: string | null;
  importBatchId: string | null;
  rows: readonly SupplierImportPreviewRow[];
  summary: SupplierImportPreviewSummary;
}

function getTextValue(
  row: SupplierImportRawRow,
  field: SupplierImportColumnField,
  mapping: SupplierImportColumnMapping,
) {
  return getSupplierImportTextValue(row, field, mapping);
}

function getNumericOrTextValue(
  row: SupplierImportRawRow,
  field: SupplierImportColumnField,
  mapping: SupplierImportColumnMapping,
): string | number | null {
  const value = getSupplierImportCellValue(row, field, mapping);
  if (value === null || value === undefined || String(value).trim() === "") {
    return null;
  }

  return typeof value === "number" ? value : String(value).trim();
}

function splitListValue(value: SupplierImportRowValue) {
  if (value === null || value === undefined) return [];

  return String(value)
    .split(/[,;|]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function getListValue(
  row: SupplierImportRawRow,
  field: SupplierImportColumnField,
  mapping: SupplierImportColumnMapping,
) {
  return splitListValue(getSupplierImportCellValue(row, field, mapping));
}

function isKnownProductFamily(value: string | null): value is ProductFamily {
  return PRODUCT_FAMILIES.some((family) => family === value);
}

function isKnownProductType(value: string | null): value is CatalogProductType {
  return PRODUCT_TYPES.some((type) => type === value);
}

function issue(input: SupplierImportRowIssue): SupplierImportRowIssue {
  return input;
}

function getMappedImportedProduct(input: {
  supplierId: string;
  importSourceId: string | null;
  importBatchId: string | null;
  row: SupplierImportRawRow;
  mapping: SupplierImportColumnMapping;
  defaultProductFamily: ProductFamily | string | null;
  defaultProductType: CatalogProductType | string | null;
}): ImportedSupplierProduct {
  return {
    supplierId: input.supplierId,
    importSourceId: input.importSourceId,
    importBatchId: input.importBatchId,
    supplierProductId: getTextValue(
      input.row,
      "supplierProductId",
      input.mapping,
    ),
    title: getTextValue(input.row, "title", input.mapping) ?? "",
    description: getTextValue(input.row, "description", input.mapping),
    sku: getTextValue(input.row, "sku", input.mapping),
    originalSku: getTextValue(input.row, "originalSku", input.mapping),
    modelManufacturer: getTextValue(
      input.row,
      "modelManufacturer",
      input.mapping,
    ),
    vehicleBrand: getTextValue(input.row, "vehicleBrand", input.mapping),
    vehicleModel: getTextValue(input.row, "vehicleModel", input.mapping),
    vehicleType: getTextValue(input.row, "vehicleType", input.mapping),
    productFamily:
      getTextValue(input.row, "productFamily", input.mapping) ??
      input.defaultProductFamily,
    productType:
      getTextValue(input.row, "productType", input.mapping) ??
      input.defaultProductType,
    scale: getTextValue(input.row, "scale", input.mapping),
    year: getNumericOrTextValue(input.row, "year", input.mapping),
    color: getTextValue(input.row, "color", input.mapping),
    themes: getListValue(input.row, "themes", input.mapping),
    price: getNumericOrTextValue(input.row, "price", input.mapping),
    compareAtPrice: getNumericOrTextValue(
      input.row,
      "compareAtPrice",
      input.mapping,
    ),
    currency: getTextValue(input.row, "currency", input.mapping),
    availability: getTextValue(input.row, "availability", input.mapping),
    status: getTextValue(input.row, "status", input.mapping),
    stockStatus: getTextValue(input.row, "stockStatus", input.mapping),
    supplierUrl: getTextValue(input.row, "supplierUrl", input.mapping),
    imageUrls: getListValue(input.row, "imageUrls", input.mapping),
    raw: input.row,
  };
}

function appearsToBeModelProduct(
  importedProduct: ImportedSupplierProduct,
  normalizedProduct: NormalizedSupplierProduct,
) {
  if (
    normalizedProduct.productFamily === "diecast_model" ||
    normalizedProduct.productFamily === "buildable_model" ||
    normalizedProduct.productType === "diecast_car" ||
    normalizedProduct.productType === "buildable_car_kit"
  ) {
    return true;
  }

  const normalizedText = normalizeTextForMatching(
    [
      importedProduct.title,
      importedProduct.description,
      importedProduct.modelManufacturer,
      importedProduct.vehicleBrand,
      importedProduct.vehicleModel,
    ]
      .filter(Boolean)
      .join(" "),
  );

  return Boolean(
    normalizedText &&
      /\b(model|diecast|metal|kit|maketa|auto|car)\b/.test(normalizedText),
  );
}

function getMappedProductIssues(input: {
  row: SupplierImportRawRow;
  mapping: SupplierImportColumnMapping;
  importedProduct: ImportedSupplierProduct;
  normalizedProduct: NormalizedSupplierProduct;
}): SupplierImportRowIssue[] {
  const issues: SupplierImportRowIssue[] = [];
  const rawProductFamily = getTextValue(input.row, "productFamily", input.mapping);
  const rawProductType = getTextValue(input.row, "productType", input.mapping);
  const normalizedProductFamily = normalizeTextForMatching(rawProductFamily)
    ?.replace(/\s+/g, "_") ?? null;
  const normalizedProductType = normalizeTextForMatching(rawProductType)
    ?.replace(/\s+/g, "_") ?? null;
  const modelManufacturerColumn = findSupplierImportColumn(
    input.row,
    "modelManufacturer",
    input.mapping,
  );
  const vehicleBrandColumn = findSupplierImportColumn(
    input.row,
    "vehicleBrand",
    input.mapping,
  );

  if (!input.importedProduct.title.trim()) {
    issues.push(
      issue({
        code: "missing_title",
        severity: "error",
        message: "Row is missing a title/name and cannot be matched safely.",
        field: "title",
      }),
    );
  }

  if (
    !input.importedProduct.sku?.trim() &&
    !input.importedProduct.originalSku?.trim()
  ) {
    issues.push(
      issue({
        code: "missing_sku",
        severity: "warning",
        message: "Row is missing SKU; matching will rely on product metadata only.",
        field: "sku",
      }),
    );
  }

  if (
    appearsToBeModelProduct(input.importedProduct, input.normalizedProduct) &&
    !normalizeScale(input.importedProduct.scale ?? input.importedProduct.title)
  ) {
    issues.push(
      issue({
        code: "missing_scale",
        severity: "warning",
        message: "Row appears to be a model product but no scale was detected.",
        field: "scale",
      }),
    );
  }

  if (
    rawProductFamily &&
    input.normalizedProduct.productFamily === null &&
    !isKnownProductFamily(normalizedProductFamily)
  ) {
    issues.push(
      issue({
        code: "unknown_product_family",
        severity: "warning",
        message: `Unknown product family: ${rawProductFamily}.`,
        field: "productFamily",
      }),
    );
  }

  if (
    rawProductType &&
    input.normalizedProduct.productType === null &&
    !isKnownProductType(normalizedProductType)
  ) {
    issues.push(
      issue({
        code: "unknown_product_type",
        severity: "warning",
        message: `Unknown product type: ${rawProductType}.`,
        field: "productType",
      }),
    );
  }

  if (
    hasGenericBrandColumn(input.row) &&
    !isExplicitlyMapped("vehicleBrand", input.mapping) &&
    !isExplicitlyMapped("modelManufacturer", input.mapping)
  ) {
    issues.push(
      issue({
        code: "ambiguous_brand_manufacturer",
        severity: "warning",
        message:
          "Generic brand column is ambiguous; map it explicitly to vehicleBrand or modelManufacturer before import.",
        field: null,
      }),
    );
  }

  if (
    modelManufacturerColumn.column &&
    vehicleBrandColumn.column &&
    modelManufacturerColumn.column === vehicleBrandColumn.column
  ) {
    issues.push(
      issue({
        code: "ambiguous_brand_manufacturer",
        severity: "warning",
        message:
          "The same column is mapped to both vehicleBrand and modelManufacturer.",
        field: "modelManufacturer",
      }),
    );
  }

  return issues;
}

function getMatchIssues(match: SupplierProductMatch): SupplierImportRowIssue[] {
  const issues: SupplierImportRowIssue[] = [];

  if (match.confidence === "low") {
    issues.push(
      issue({
        code: "low_confidence_match",
        severity: "warning",
        message: "Catalog match confidence is low and requires review.",
        field: null,
      }),
    );
  }

  if (match.confidence === "manual_review_required") {
    issues.push(
      issue({
        code: "manual_review_required",
        severity: "warning",
        message: "Catalog match requires manual review.",
        field: null,
      }),
    );
  }

  if (
    match.notes.some((note) =>
      note.toLowerCase().includes("multiple catalog candidates"),
    )
  ) {
    issues.push(
      issue({
        code: "competing_match_candidates",
        severity: "warning",
        message:
          "Multiple catalog candidates scored closely; mapping should be chosen manually.",
        field: null,
      }),
    );
  }

  return issues;
}

function getRowStatus(input: {
  issues: readonly SupplierImportRowIssue[];
  match: SupplierProductMatch | null;
}): SupplierImportRowStatus {
  if (input.issues.some((rowIssue) => rowIssue.severity === "error")) {
    return "invalid";
  }

  if (!input.match) {
    return "manual_review_required";
  }

  if (!input.match.catalogProduct) {
    return "new_product_candidate";
  }

  switch (input.match.confidence) {
    case "high":
      return "matched_high";
    case "medium":
      return "matched_medium";
    case "low":
      return "matched_low";
    case "manual_review_required":
      return "manual_review_required";
  }
}

function createPreviewRow(input: {
  rowIndex: number;
  row: SupplierImportRawRow;
  supplierId: string;
  importSourceId: string | null;
  importBatchId: string | null;
  columnMapping: SupplierImportColumnMapping;
  defaultProductFamily: ProductFamily | string | null;
  defaultProductType: CatalogProductType | string | null;
  catalogProducts: readonly CatalogProduct[];
}): SupplierImportPreviewRow {
  const importedProduct = getMappedImportedProduct({
    supplierId: input.supplierId,
    importSourceId: input.importSourceId,
    importBatchId: input.importBatchId,
    row: input.row,
    mapping: input.columnMapping,
    defaultProductFamily: input.defaultProductFamily,
    defaultProductType: input.defaultProductType,
  });
  const normalizedProduct = normalizeImportedSupplierProduct(importedProduct);
  const productIssues = getMappedProductIssues({
    row: input.row,
    mapping: input.columnMapping,
    importedProduct,
    normalizedProduct,
  });

  if (productIssues.some((rowIssue) => rowIssue.severity === "error")) {
    return {
      rowIndex: input.rowIndex,
      rawRow: input.row,
      importedProduct,
      normalizedProduct,
      match: null,
      changes: [],
      status: "invalid",
      issues: productIssues,
    };
  }

  const match = matchSupplierProductToCatalog(
    normalizedProduct,
    input.catalogProducts,
  );
  const issues = [...productIssues, ...getMatchIssues(match)];

  return {
    rowIndex: input.rowIndex,
    rawRow: input.row,
    importedProduct,
    normalizedProduct,
    match,
    changes: createSupplierChangesForMatch(match),
    status: getRowStatus({ issues, match }),
    issues,
  };
}

function summarizeRows(
  rows: readonly SupplierImportPreviewRow[],
): SupplierImportPreviewSummary {
  return {
    totalRows: rows.length,
    normalizedRows: rows.filter(
      (row) => row.status !== "invalid" && row.normalizedProduct !== null,
    ).length,
    invalidRows: rows.filter((row) => row.status === "invalid").length,
    highConfidenceMatches: rows.filter((row) => row.status === "matched_high")
      .length,
    mediumConfidenceMatches: rows.filter((row) => row.status === "matched_medium")
      .length,
    lowConfidenceMatches: rows.filter((row) => row.status === "matched_low")
      .length,
    manualReviewRequired: rows.filter(
      (row) => row.status === "manual_review_required",
    ).length,
    newProductCandidates: rows.filter(
      (row) => row.status === "new_product_candidate",
    ).length,
  };
}

export function createSupplierImportPreview(
  input: SupplierImportPreviewInput,
): SupplierImportPreviewResult {
  const importSourceId = input.importSourceId ?? null;
  const importBatchId = input.importBatchId ?? null;
  const columnMapping = input.columnMapping ?? {};
  const defaultProductFamily = input.defaultProductFamily ?? null;
  const defaultProductType = input.defaultProductType ?? null;
  const catalogProducts = input.catalogProducts ?? getAllCatalogProducts();
  const rows = input.rows.map((row, index) =>
    createPreviewRow({
      rowIndex: index,
      row,
      supplierId: input.supplierId,
      importSourceId,
      importBatchId,
      columnMapping,
      defaultProductFamily,
      defaultProductType,
      catalogProducts,
    }),
  );

  return {
    supplierId: input.supplierId,
    importSourceId,
    importBatchId,
    rows,
    summary: summarizeRows(rows),
  };
}
