import type {
  CatalogMoney,
  CatalogProduct,
} from "@/lib/catalog/types";
import type {
  CatalogAvailabilityStatus,
  CatalogProductStatus,
  CatalogProductType,
  ProductFamily,
  VehicleType,
} from "@/lib/catalog/taxonomy";

export const SUPPLIER_IMPORT_SOURCE_TYPES = [
  "api",
  "csv",
  "xml",
  "excel",
  "public_page",
  "manual_url_list",
  "manual",
] as const;

export type SupplierImportSourceType =
  (typeof SUPPLIER_IMPORT_SOURCE_TYPES)[number];

export const SUPPLIER_MATCH_CONFIDENCES = [
  "high",
  "medium",
  "low",
  "manual_review_required",
] as const;

export type SupplierMatchConfidence =
  (typeof SUPPLIER_MATCH_CONFIDENCES)[number];

export const SUPPLIER_CHANGE_TYPES = [
  "new_product_found",
  "product_missing_from_supplier",
  "price_changed",
  "stock_changed",
  "title_changed",
  "image_changed",
  "sku_changed",
  "possible_duplicate",
  "possible_mismatch",
  "manual_review_required",
] as const;

export type SupplierChangeType = (typeof SUPPLIER_CHANGE_TYPES)[number];

export const SUPPLIER_REVIEW_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "ignored",
  "resolved",
] as const;

export type SupplierReviewStatus = (typeof SUPPLIER_REVIEW_STATUSES)[number];

export type SupplierMatchField =
  | "originalSku"
  | "normalizedSku"
  | "modelManufacturer"
  | "vehicleBrand"
  | "vehicleModel"
  | "scale"
  | "year"
  | "color"
  | "productFamily"
  | "productType";

export type SupplierFieldComparisonStatus =
  | "matched"
  | "mismatched"
  | "missing";

export interface Supplier {
  id: string;
  name: string;
  displayName: string;
  baseUrl: string | null;
  active: boolean;
  notes: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface SupplierImportSource {
  id: string;
  supplierId: string;
  sourceType: SupplierImportSourceType;
  label: string;
  url: string | null;
  fileName: string | null;
  importedAt: string | null;
  uploadedAt: string | null;
  notes: string | null;
}

export interface ImportedSupplierProduct {
  supplierId: string;
  importSourceId?: string | null;
  importBatchId?: string | null;
  supplierProductId?: string | null;
  title: string;
  description?: string | null;
  sku?: string | null;
  originalSku?: string | null;
  modelManufacturer?: string | null;
  vehicleBrand?: string | null;
  vehicleModel?: string | null;
  vehicleType?: VehicleType | string | null;
  productFamily?: ProductFamily | string | null;
  productType?: CatalogProductType | string | null;
  scale?: string | null;
  year?: number | string | null;
  color?: string | null;
  themes?: readonly string[] | null;
  price?: CatalogMoney | number | string | null;
  compareAtPrice?: CatalogMoney | number | string | null;
  currency?: string | null;
  availability?: CatalogAvailabilityStatus | string | null;
  status?: CatalogProductStatus | string | null;
  stockStatus?: string | null;
  supplierUrl?: string | null;
  imageUrls?: readonly string[] | null;
  raw?: Record<string, unknown> | null;
}

export interface NormalizedSupplierProduct {
  raw: ImportedSupplierProduct;
  supplierId: string;
  importSourceId: string | null;
  importBatchId: string | null;
  supplierProductId: string | null;
  title: string;
  normalizedTitle: string | null;
  description: string | null;
  originalSku: string | null;
  normalizedSku: string | null;
  modelManufacturer: string | null;
  normalizedModelManufacturer: string | null;
  vehicleBrand: string | null;
  normalizedVehicleBrand: string | null;
  vehicleModel: string | null;
  normalizedVehicleModel: string | null;
  normalizedVehicleName: string | null;
  vehicleType: VehicleType | null;
  productFamily: ProductFamily | null;
  productType: CatalogProductType | null;
  scale: string | null;
  year: number | null;
  color: string | null;
  normalizedColor: string | null;
  themes: readonly string[];
  price: CatalogMoney | null;
  compareAtPrice: CatalogMoney | null;
  currency: string | null;
  availability: string | null;
  status: string | null;
  stockStatus: string | null;
  supplierUrl: string | null;
  imageUrls: readonly string[];
}

export interface SupplierFieldComparison {
  field: SupplierMatchField;
  status: SupplierFieldComparisonStatus;
  weight: number;
  supplierValue: string | number | null;
  catalogValue: string | number | null;
}

export interface SupplierProductMatch {
  supplierProduct: NormalizedSupplierProduct;
  catalogProduct: CatalogProduct | null;
  catalogProductId: string | null;
  confidence: SupplierMatchConfidence;
  score: number;
  possibleScore: number;
  scorePercent: number;
  nonSkuScore: number;
  comparedFields: readonly SupplierFieldComparison[];
  matchedFields: readonly SupplierMatchField[];
  mismatchedFields: readonly SupplierMatchField[];
  missingFields: readonly SupplierMatchField[];
  notes: readonly string[];
}

export interface SupplierChangeField {
  field: string;
  currentValue: unknown;
  incomingValue: unknown;
}

export interface SupplierChange {
  id: string;
  type: SupplierChangeType;
  status: SupplierReviewStatus;
  supplierId: string;
  importSourceId: string | null;
  supplierProductId: string | null;
  catalogProductId: string | null;
  matchConfidence: SupplierMatchConfidence;
  matchScore: number;
  title: string;
  summary: string;
  fields: readonly SupplierChangeField[];
  supplierProduct: NormalizedSupplierProduct;
  match: SupplierProductMatch | null;
  createdAt: string | null;
  reviewedAt: string | null;
  reviewedBy: string | null;
  adminNote: string | null;
}
