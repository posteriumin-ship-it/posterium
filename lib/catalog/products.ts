import {
  getAllModelProducts,
  type ModelCategorySlug,
} from "@/content/models";
import { adaptModelProductsToCatalog } from "./adapters";
import type {
  CatalogBuildableModelProduct,
  CatalogFilterOptions,
  CatalogPieceCountRangeOption,
  CatalogProduct,
} from "./types";
import type {
  BuildableDifficulty,
  CatalogAvailabilityStatus,
  CatalogProductStatus,
  CatalogProductType,
  ProductFamily,
  VehicleType,
} from "./taxonomy";

export const CATALOG_PRODUCTS = adaptModelProductsToCatalog(getAllModelProducts());

const PIECE_COUNT_RANGE_DEFINITIONS = [
  { value: "0-150", label: "Do 150 delova", min: null, max: 150 },
  { value: "151-300", label: "151-300 delova", min: 151, max: 300 },
  { value: "301-600", label: "301-600 delova", min: 301, max: 600 },
  { value: "601-", label: "Preko 600 delova", min: 601, max: null },
] as const;

function sortValues<T extends string>(values: readonly T[]) {
  return [...values].sort((left, right) => left.localeCompare(right, "sr"));
}

function uniqueValues<T extends string>(
  values: readonly (T | null | undefined)[],
) {
  return sortValues(
    Array.from(
      new Set(
        values.filter((value): value is T => Boolean(value && value.trim())),
      ),
    ),
  );
}

function isBuildableProduct(
  product: CatalogProduct,
): product is CatalogBuildableModelProduct {
  return product.productFamily === "buildable_model";
}

function getPieceCountRangeOptions(
  products: readonly CatalogProduct[],
): readonly CatalogPieceCountRangeOption[] {
  const pieceCounts = products
    .filter(isBuildableProduct)
    .map((product) => product.buildable.pieceCount)
    .filter((pieceCount): pieceCount is number => pieceCount !== null);

  return PIECE_COUNT_RANGE_DEFINITIONS.map((range) => {
    const count = pieceCounts.filter((pieceCount) => {
      const aboveMin = range.min === null || pieceCount >= range.min;
      const belowMax = range.max === null || pieceCount <= range.max;
      return aboveMin && belowMax;
    }).length;

    return {
      ...range,
      count,
    };
  }).filter((range) => range.count > 0);
}

function normalizeSlug(value: string | string[] | null | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function getAllCatalogProducts(): readonly CatalogProduct[] {
  return CATALOG_PRODUCTS;
}

export function getCatalogProductsByFamily(
  productFamily: ProductFamily,
): readonly CatalogProduct[] {
  return CATALOG_PRODUCTS.filter(
    (product) => product.productFamily === productFamily,
  );
}

export function getCatalogProductsByLegacyCategory(
  category: ModelCategorySlug,
): readonly CatalogProduct[] {
  return CATALOG_PRODUCTS.filter(
    (product) => product.source.legacyCategory === category,
  );
}

export function getFeaturedCatalogProductsByLegacyCategory(
  category: ModelCategorySlug,
): readonly CatalogProduct[] {
  return getCatalogProductsByLegacyCategory(category).filter(
    (product) => product.source.featured,
  );
}

export function getCatalogProductBySlug(
  slug: string | string[] | null | undefined,
): CatalogProduct | undefined {
  const normalizedSlug = normalizeSlug(slug);
  if (!normalizedSlug) return undefined;

  return CATALOG_PRODUCTS.find((product) => product.slug === normalizedSlug);
}

export function getCatalogProductByLegacyCategoryAndSlug(
  category: ModelCategorySlug,
  slug: string | string[] | null | undefined,
): CatalogProduct | undefined {
  const normalizedSlug = normalizeSlug(slug);
  if (!normalizedSlug) return undefined;

  return CATALOG_PRODUCTS.find(
    (product) =>
      product.source.legacyCategory === category &&
      product.slug === normalizedSlug,
  );
}

export function getCatalogFilterOptions(
  products: readonly CatalogProduct[] = CATALOG_PRODUCTS,
): CatalogFilterOptions {
  return {
    productFamilies: uniqueValues(
      products.map((product) => product.productFamily),
    ) as readonly ProductFamily[],
    productTypes: uniqueValues(
      products.map((product) => product.productType),
    ) as readonly CatalogProductType[],
    modelManufacturers: uniqueValues(
      products.map((product) => product.modelManufacturer),
    ),
    vehicleBrands: uniqueValues(
      products.map((product) => product.vehicleBrand),
    ),
    vehicleTypes: uniqueValues(
      products.map((product) => product.vehicleType),
    ) as readonly VehicleType[],
    scales: uniqueValues(products.map((product) => product.scale)),
    themes: uniqueValues(products.flatMap((product) => product.vehicleThemes)),
    availability: uniqueValues(
      products.map((product) => product.availability),
    ) as readonly CatalogAvailabilityStatus[],
    statuses: uniqueValues(
      products.map((product) => product.status),
    ) as readonly CatalogProductStatus[],
    buildableDifficulties: uniqueValues(
      products
        .filter(isBuildableProduct)
        .map((product) => product.buildable.difficulty),
    ) as readonly BuildableDifficulty[],
    pieceCountRanges: getPieceCountRangeOptions(products),
  };
}
