import {
  CATALOG_PRODUCT_STATUSES,
  CATALOG_AVAILABILITY_STATUSES,
  PRODUCT_FAMILIES,
  PRODUCT_TYPES,
  VEHICLE_TYPES,
  type CatalogAvailabilityStatus,
  type CatalogProductStatus,
  type CatalogProductType,
  type ProductFamily,
  type VehicleType,
} from "@/lib/catalog/taxonomy";
import type { CatalogCurrencyCode, CatalogMoney } from "@/lib/catalog/types";
import type {
  ImportedSupplierProduct,
  NormalizedSupplierProduct,
} from "./types";

const DEFAULT_CURRENCY: CatalogCurrencyCode = "RSD";

function getTrimmedText(value: string | number | null | undefined) {
  if (value === null || value === undefined) return null;

  const trimmed = String(value).trim();
  return trimmed ? trimmed : null;
}

function normalizeEnumValue<T extends string>(
  value: string | null | undefined,
  values: readonly T[],
): T | null {
  const normalized = normalizeTextForMatching(value)?.replace(/\s+/g, "_");
  if (!normalized) return null;

  return values.find((item) => item === normalized) ?? null;
}

function normalizeCatalogMoney(
  value: CatalogMoney | number | string | null | undefined,
  currency: string | null | undefined,
): CatalogMoney | null {
  if (value === null || value === undefined) return null;

  if (typeof value === "object") {
    return value;
  }

  const amount =
    typeof value === "number"
      ? value
      : Number(
          value
            .replace(/\s/g, "")
            .replace(/\./g, "")
            .replace(",", ".")
            .replace(/[^\d.-]/g, ""),
        );

  if (!Number.isFinite(amount)) return null;

  return {
    amount,
    currency: (currency?.trim().toUpperCase() as CatalogCurrencyCode) || DEFAULT_CURRENCY,
  };
}

export function normalizeTextForMatching(
  value: string | number | null | undefined,
) {
  const trimmed = getTrimmedText(value);
  if (!trimmed) return null;

  return (
    trimmed
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/&/g, " and ")
      .replace(/['’]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase() || null
  );
}

export function normalizeSku(value: string | number | null | undefined) {
  const trimmed = getTrimmedText(value);
  if (!trimmed) return null;

  return trimmed.replace(/[^a-zA-Z0-9]/g, "").toUpperCase() || null;
}

export function normalizeBrandName(value: string | number | null | undefined) {
  return normalizeTextForMatching(value);
}

export function normalizeScale(value: string | number | null | undefined) {
  const trimmed = getTrimmedText(value);
  if (!trimmed) return null;

  const match = trimmed.match(/\b1\s*[:/\\-]\s*(\d{1,3})\b/i);
  if (match?.[1]) {
    return `1:${match[1]}`;
  }

  const normalized = normalizeTextForMatching(trimmed);
  return normalized === "other" ? "other" : null;
}

export function normalizeVehicleName(
  value: string | number | null | undefined,
) {
  const trimmed = getTrimmedText(value);
  if (!trimmed) return null;

  return normalizeTextForMatching(
    trimmed.replace(/\b1\s*[:/\\-]\s*\d{1,3}\b/gi, " "),
  );
}

export function normalizeYear(value: string | number | null | undefined) {
  if (typeof value === "number") {
    return value >= 1886 && value <= 2100 ? Math.trunc(value) : null;
  }

  const trimmed = getTrimmedText(value);
  if (!trimmed) return null;

  const match = trimmed.match(/\b(19\d{2}|20\d{2})\b/);
  if (!match?.[1]) return null;

  return Number(match[1]);
}

export function normalizeImportedSupplierProduct(
  product: ImportedSupplierProduct,
): NormalizedSupplierProduct {
  const originalSku = getTrimmedText(product.originalSku ?? product.sku);
  const modelManufacturer = getTrimmedText(product.modelManufacturer);
  const vehicleBrand = getTrimmedText(product.vehicleBrand);
  const vehicleModel = getTrimmedText(product.vehicleModel);
  const title = getTrimmedText(product.title) ?? "";
  const scale = normalizeScale(product.scale ?? title);
  const year = normalizeYear(product.year ?? title);
  const currency = product.currency?.trim().toUpperCase() ?? null;

  return {
    raw: product,
    supplierId: product.supplierId,
    importSourceId: product.importSourceId ?? null,
    importBatchId: product.importBatchId ?? null,
    supplierProductId: getTrimmedText(product.supplierProductId),
    title,
    normalizedTitle: normalizeTextForMatching(title),
    description: getTrimmedText(product.description),
    originalSku,
    normalizedSku: normalizeSku(originalSku),
    modelManufacturer,
    normalizedModelManufacturer: normalizeBrandName(modelManufacturer),
    vehicleBrand,
    normalizedVehicleBrand: normalizeBrandName(vehicleBrand),
    vehicleModel,
    normalizedVehicleModel: normalizeVehicleName(vehicleModel),
    normalizedVehicleName: normalizeVehicleName(vehicleModel ?? title),
    vehicleType: normalizeEnumValue(product.vehicleType ?? null, VEHICLE_TYPES),
    productFamily: normalizeEnumValue(
      product.productFamily ?? null,
      PRODUCT_FAMILIES,
    ),
    productType: normalizeEnumValue(product.productType ?? null, PRODUCT_TYPES),
    scale,
    year,
    color: getTrimmedText(product.color),
    normalizedColor: normalizeTextForMatching(product.color),
    themes: product.themes?.filter((theme) => Boolean(theme.trim())) ?? [],
    price: normalizeCatalogMoney(product.price, currency),
    compareAtPrice: normalizeCatalogMoney(product.compareAtPrice, currency),
    currency,
    availability:
      normalizeEnumValue(
        product.availability ?? null,
        CATALOG_AVAILABILITY_STATUSES,
      ) ??
      getTrimmedText(product.availability),
    status:
      normalizeEnumValue(product.status ?? null, CATALOG_PRODUCT_STATUSES) ??
      getTrimmedText(product.status),
    stockStatus: getTrimmedText(product.stockStatus),
    supplierUrl: getTrimmedText(product.supplierUrl),
    imageUrls: product.imageUrls?.filter((url) => Boolean(url.trim())) ?? [],
  };
}

export type NormalizedImportEnum =
  | ProductFamily
  | CatalogProductType
  | VehicleType
  | CatalogAvailabilityStatus
  | CatalogProductStatus;
