import {
  getAllModelProducts,
  type ModelCategorySlug,
} from "@/content/models";
import { adaptModelProductsToCatalog } from "./adapters";
import type {
  CatalogBuildableModelProduct,
  CatalogFilterOptions,
  CatalogProduct,
} from "./types";
import type {
  BuildableDifficulty,
  CatalogAvailabilityStatus,
  CatalogProductType,
  ProductFamily,
  VehicleType,
} from "./taxonomy";

export const CATALOG_PRODUCTS = adaptModelProductsToCatalog(getAllModelProducts());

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
    buildableDifficulties: uniqueValues(
      products
        .filter(isBuildableProduct)
        .map((product) => product.buildable.difficulty),
    ) as readonly BuildableDifficulty[],
  };
}
