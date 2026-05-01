import { normalizeTextForMatching } from "./normalize";

export type SupplierImportRowValue = string | number | null | undefined;

export type SupplierImportRawRow = Record<string, SupplierImportRowValue>;

export type SupplierImportColumnField =
  | "supplierProductId"
  | "title"
  | "description"
  | "sku"
  | "originalSku"
  | "modelManufacturer"
  | "vehicleBrand"
  | "vehicleModel"
  | "vehicleType"
  | "productFamily"
  | "productType"
  | "scale"
  | "year"
  | "color"
  | "themes"
  | "price"
  | "compareAtPrice"
  | "currency"
  | "availability"
  | "status"
  | "stockStatus"
  | "supplierUrl"
  | "imageUrls";

export type SupplierImportColumnMapping = Partial<
  Record<SupplierImportColumnField, string | readonly string[]>
>;

export interface SupplierImportResolvedColumn {
  field: SupplierImportColumnField;
  column: string | null;
  source: "explicit" | "alias" | null;
}

const DEFAULT_COLUMN_ALIASES = {
  supplierProductId: [
    "supplier product id",
    "supplier_product_id",
    "product id",
    "product_id",
    "id",
  ],
  title: ["title", "name", "product name", "product_name", "naziv"],
  description: ["description", "opis"],
  sku: ["sku", "code", "product code", "product_code", "sifra", "šifra"],
  originalSku: [
    "original sku",
    "original_sku",
    "supplier sku",
    "supplier_sku",
    "supplier code",
    "supplier_code",
  ],
  modelManufacturer: [
    "model manufacturer",
    "model_manufacturer",
    "manufacturer",
    "maker",
    "producer",
    "proizvodjac",
    "proizvođač",
  ],
  vehicleBrand: [
    "vehicle brand",
    "vehicle_brand",
    "car brand",
    "car_brand",
    "vehicle make",
    "vehicle_make",
    "make",
    "marque",
    "marka vozila",
    "marka_vozila",
  ],
  vehicleModel: [
    "vehicle model",
    "vehicle_model",
    "car model",
    "car_model",
    "model",
    "model vozila",
    "model_vozila",
  ],
  vehicleType: [
    "vehicle type",
    "vehicle_type",
    "type of vehicle",
    "tip vozila",
    "tip_vozila",
  ],
  productFamily: [
    "product family",
    "product_family",
    "family",
    "kategorija",
    "category",
  ],
  productType: [
    "product type",
    "product_type",
    "type",
    "tip proizvoda",
    "tip_proizvoda",
  ],
  scale: ["scale", "razmera", "mjerilo", "merilo"],
  year: ["year", "vehicle year", "vehicle_year", "godina"],
  color: ["color", "colour", "boja"],
  themes: ["themes", "theme", "tags", "tagovi"],
  price: ["price", "cena", "cijena"],
  compareAtPrice: [
    "compare at price",
    "compare_at_price",
    "old price",
    "old_price",
    "stara cena",
    "stara_cena",
  ],
  currency: ["currency", "valuta"],
  availability: ["availability", "available", "dostupnost"],
  status: ["status"],
  stockStatus: [
    "stock status",
    "stock_status",
    "stock",
    "inventory",
    "lager",
    "zaliha",
  ],
  supplierUrl: [
    "supplier url",
    "supplier_url",
    "url",
    "link",
    "product url",
    "product_url",
  ],
  imageUrls: [
    "image urls",
    "image_urls",
    "image",
    "images",
    "slike",
    "slika",
  ],
} as const satisfies Record<SupplierImportColumnField, readonly string[]>;

function normalizeColumnKey(value: string) {
  return normalizeTextForMatching(value)?.replace(/\s+/g, "") ?? "";
}

function toColumnList(value: string | readonly string[] | undefined) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function hasCellValue(value: SupplierImportRowValue) {
  return value !== null && value !== undefined && String(value).trim() !== "";
}

export function findSupplierImportColumn(
  row: SupplierImportRawRow,
  field: SupplierImportColumnField,
  mapping: SupplierImportColumnMapping = {},
): SupplierImportResolvedColumn {
  const normalizedRowKeys = new Map(
    Object.keys(row).map((key) => [normalizeColumnKey(key), key] as const),
  );

  for (const explicitColumn of toColumnList(mapping[field])) {
    const column = normalizedRowKeys.get(normalizeColumnKey(explicitColumn));
    if (column) {
      return { field, column, source: "explicit" };
    }
  }

  for (const alias of DEFAULT_COLUMN_ALIASES[field]) {
    const column = normalizedRowKeys.get(normalizeColumnKey(alias));
    if (column) {
      return { field, column, source: "alias" };
    }
  }

  return { field, column: null, source: null };
}

export function getSupplierImportCellValue(
  row: SupplierImportRawRow,
  field: SupplierImportColumnField,
  mapping: SupplierImportColumnMapping = {},
): SupplierImportRowValue {
  const resolved = findSupplierImportColumn(row, field, mapping);
  return resolved.column ? row[resolved.column] : undefined;
}

export function getSupplierImportTextValue(
  row: SupplierImportRawRow,
  field: SupplierImportColumnField,
  mapping: SupplierImportColumnMapping = {},
) {
  const value = getSupplierImportCellValue(row, field, mapping);
  if (!hasCellValue(value)) return null;

  return String(value).trim();
}

export function hasGenericBrandColumn(row: SupplierImportRawRow) {
  return Object.keys(row).some((key) => {
    const normalizedKey = normalizeColumnKey(key);
    return normalizedKey === "brand" || normalizedKey === "marka";
  });
}

export function isExplicitlyMapped(
  field: SupplierImportColumnField,
  mapping: SupplierImportColumnMapping = {},
) {
  return toColumnList(mapping[field]).length > 0;
}
