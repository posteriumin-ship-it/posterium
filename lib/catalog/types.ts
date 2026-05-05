import type {
  BuildableDifficulty,
  CatalogAvailabilityStatus,
  CatalogProductStatus,
  CatalogProductType,
  CatalogScale,
  DiecastOpeningParts,
  ProductFamily,
  SupplierStatus,
  VehicleTheme,
  VehicleType,
} from "./taxonomy";

export type CatalogCurrencyCode = "RSD" | "EUR" | "USD";

export interface CatalogMoney {
  amount: number;
  currency: CatalogCurrencyCode;
}

export interface CatalogSourceSnapshot {
  source: "content/models.ts" | "published_model_products";
  legacyCategory: "metalni" | "sklapanje";
  legacyAvailability: "available" | "inquiry" | "sold-out";
  visualTone: string;
  featured: boolean;
  overlayId?: string;
  sourceDraftId?: string;
  sourceCandidateId?: string | null;
  publicStatus?: string;
}

export interface CatalogSeoFields {
  seoTitle: string | null;
  seoDescription: string | null;
  canonicalUrl: string | null;
  tags: readonly string[];
}

export interface CatalogProductBase extends CatalogSeoFields {
  id: string;
  title: string;
  slug: string;
  handle: string;
  description: string;
  productFamily: ProductFamily;
  productType: CatalogProductType;
  status: CatalogProductStatus;
  availability: CatalogAvailabilityStatus;
  price: CatalogMoney | null;
  compareAtPrice: CatalogMoney | null;
  costPrice: CatalogMoney | null;
  currency: CatalogCurrencyCode;
  sku: string | null;
  originalSupplierSku: string | null;
  supplierId: string | null;
  supplierUrl: string | null;
  supplierStatus: SupplierStatus;
  adminReviewRequired: boolean;
  createdAt: string | null;
  updatedAt: string | null;
  vehicleType: VehicleType;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleGeneration: string | null;
  vehicleYear: number | null;
  vehicleColor: string | null;
  vehicleThemes: readonly VehicleTheme[];
  vehicleSeries: string | null;
  isMovieVehicle: boolean;
  isRacingVehicle: boolean;
  isLimitedEdition: boolean;
  modelManufacturer: string | null;
  scale: CatalogScale;
  source: CatalogSourceSnapshot;
}

export interface CatalogDiecastDetails {
  material: string | null;
  openingParts: DiecastOpeningParts | null;
  hasRotatingWheels: boolean | null;
  hasSteerableWheels: boolean | null;
  packagingType: string | null;
  line: string | null;
  finishNote: string | null;
  collectorState: string | null;
  presentation: string | null;
}

export interface CatalogBuildableDetails {
  pieceCount: number | null;
  recommendedAge: string | null;
  difficulty: BuildableDifficulty;
  difficultyLabel: string | null;
  assembledLengthCm: number | null;
  assembledWidthCm: number | null;
  assembledHeightCm: number | null;
  hasMovingParts: boolean | null;
  hasPullback: boolean | null;
  hasStickers: boolean | null;
  boxIncluded: boolean | null;
  compatibleWithLegoStyle: boolean | null;
  paintProfile: string | null;
  buildFocus: string | null;
}

export interface CatalogDiecastModelProduct extends CatalogProductBase {
  productFamily: "diecast_model";
  productType: "diecast_car";
  modelManufacturer: string;
  diecast: CatalogDiecastDetails;
}

export interface CatalogBuildableModelProduct extends CatalogProductBase {
  productFamily: "buildable_model";
  productType: "buildable_car_kit";
  modelManufacturer: string;
  buildable: CatalogBuildableDetails;
}

export type CatalogProduct =
  | CatalogDiecastModelProduct
  | CatalogBuildableModelProduct;

export interface CatalogPieceCountRangeOption {
  value: string;
  label: string;
  min: number | null;
  max: number | null;
  count: number;
}

export interface CatalogFilterOptions {
  productFamilies: readonly ProductFamily[];
  productTypes: readonly CatalogProductType[];
  modelManufacturers: readonly string[];
  vehicleBrands: readonly string[];
  vehicleTypes: readonly VehicleType[];
  scales: readonly string[];
  themes: readonly string[];
  availability: readonly CatalogAvailabilityStatus[];
  statuses: readonly CatalogProductStatus[];
  buildableDifficulties: readonly BuildableDifficulty[];
  pieceCountRanges: readonly CatalogPieceCountRangeOption[];
}
