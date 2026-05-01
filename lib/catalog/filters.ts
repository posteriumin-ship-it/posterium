import type {
  BuildableDifficulty,
  CatalogAvailabilityStatus,
  CatalogProductStatus,
  VehicleType,
} from "./taxonomy";
import type { CatalogBuildableModelProduct, CatalogProduct } from "./types";

export type CatalogFilterSearchParams = Record<
  string,
  string | string[] | undefined
>;

export interface CatalogPieceCountRange {
  value: string;
  min: number | null;
  max: number | null;
}

export interface CatalogProductFilters {
  modelManufacturer: readonly string[];
  vehicleBrand: readonly string[];
  vehicleType: readonly string[];
  scale: readonly string[];
  theme: readonly string[];
  availability: readonly string[];
  status: readonly string[];
  difficulty: readonly string[];
  pieceCount: CatalogPieceCountRange | null;
}

export const CATALOG_FILTER_PARAM_KEYS = [
  "modelManufacturer",
  "vehicleBrand",
  "vehicleType",
  "scale",
  "theme",
  "availability",
  "status",
  "difficulty",
  "pieceCount",
] as const;

export type CatalogFilterParamKey = (typeof CATALOG_FILTER_PARAM_KEYS)[number];

export function getCatalogFilterValueSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/:/g, "-")
    .replace(/_/g, "-")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getSearchParamValues(
  searchParams: CatalogFilterSearchParams | undefined,
  key: string,
) {
  const value = searchParams?.[key];
  const values = Array.isArray(value) ? value : value ? [value] : [];

  return values
    .flatMap((item) => item.split(","))
    .map((item) => item.trim())
    .filter(Boolean);
}

function getSlugValues(
  searchParams: CatalogFilterSearchParams | undefined,
  key: string,
) {
  return getSearchParamValues(searchParams, key).map((value) =>
    getCatalogFilterValueSlug(value),
  );
}

function parsePieceCountRange(
  searchParams: CatalogFilterSearchParams | undefined,
) {
  const [value] = getSearchParamValues(searchParams, "pieceCount");
  if (!value) return null;

  const match = value.match(/^(\d*)-(\d*)$/);
  if (!match) return null;

  const min = match[1] ? Number(match[1]) : null;
  const max = match[2] ? Number(match[2]) : null;

  if ((min !== null && Number.isNaN(min)) || (max !== null && Number.isNaN(max))) {
    return null;
  }

  return {
    value,
    min,
    max,
  };
}

export function parseCatalogProductFilters(
  searchParams: CatalogFilterSearchParams | undefined,
): CatalogProductFilters {
  return {
    modelManufacturer: getSlugValues(searchParams, "modelManufacturer"),
    vehicleBrand: getSlugValues(searchParams, "vehicleBrand"),
    vehicleType: getSlugValues(searchParams, "vehicleType"),
    scale: getSlugValues(searchParams, "scale"),
    theme: getSlugValues(searchParams, "theme"),
    availability: getSlugValues(searchParams, "availability"),
    status: getSlugValues(searchParams, "status"),
    difficulty: getSlugValues(searchParams, "difficulty"),
    pieceCount: parsePieceCountRange(searchParams),
  };
}

function fieldMatches(filterValues: readonly string[], value: string | null) {
  if (filterValues.length === 0) return true;
  if (!value) return false;

  return filterValues.includes(getCatalogFilterValueSlug(value));
}

function arrayFieldMatches(
  filterValues: readonly string[],
  values: readonly string[],
) {
  if (filterValues.length === 0) return true;

  return values.some((value) =>
    filterValues.includes(getCatalogFilterValueSlug(value)),
  );
}

function isBuildableProduct(
  product: CatalogProduct,
): product is CatalogBuildableModelProduct {
  return product.productFamily === "buildable_model";
}

function pieceCountMatches(
  range: CatalogPieceCountRange | null,
  product: CatalogProduct,
) {
  if (!range) return true;
  if (!isBuildableProduct(product) || product.buildable.pieceCount === null) {
    return false;
  }

  const pieceCount = product.buildable.pieceCount;
  const aboveMin = range.min === null || pieceCount >= range.min;
  const belowMax = range.max === null || pieceCount <= range.max;

  return aboveMin && belowMax;
}

export function filterCatalogProducts(
  products: readonly CatalogProduct[],
  filters: CatalogProductFilters,
): readonly CatalogProduct[] {
  return products.filter((product) => {
    const difficulty = isBuildableProduct(product)
      ? product.buildable.difficulty
      : null;

    return (
      fieldMatches(filters.modelManufacturer, product.modelManufacturer) &&
      fieldMatches(filters.vehicleBrand, product.vehicleBrand) &&
      fieldMatches(filters.vehicleType, product.vehicleType) &&
      fieldMatches(filters.scale, product.scale) &&
      fieldMatches(filters.availability, product.availability) &&
      fieldMatches(filters.status, product.status) &&
      fieldMatches(filters.difficulty, difficulty) &&
      arrayFieldMatches(filters.theme, product.vehicleThemes) &&
      pieceCountMatches(filters.pieceCount, product)
    );
  });
}

export function getActiveCatalogFilterCount(filters: CatalogProductFilters) {
  return (
    filters.modelManufacturer.length +
    filters.vehicleBrand.length +
    filters.vehicleType.length +
    filters.scale.length +
    filters.theme.length +
    filters.availability.length +
    filters.status.length +
    filters.difficulty.length +
    (filters.pieceCount ? 1 : 0)
  );
}

export function formatAvailabilityFilterLabel(
  availability: CatalogAvailabilityStatus,
) {
  switch (availability) {
    case "available":
      return "Dostupno";
    case "inquiry":
      return "Na upit";
    case "sold_out":
      return "Bez komada";
    case "preorder":
      return "Poruči unapred";
    case "unavailable":
      return "Nedostupno";
  }
}

export function formatStatusFilterLabel(status: CatalogProductStatus) {
  switch (status) {
    case "active":
      return "Aktivno";
    case "draft":
      return "Draft";
    case "archived":
      return "Arhivirano";
    case "unavailable":
      return "Nedostupno";
    case "missing_from_supplier":
      return "Nedostaje kod dobavljača";
    case "supplier_review_required":
      return "Traži proveru";
  }
}

export function formatDifficultyFilterLabel(difficulty: BuildableDifficulty) {
  switch (difficulty) {
    case "beginner":
      return "Početni";
    case "intermediate":
      return "Srednji";
    case "advanced":
      return "Napredni";
    case "other":
      return "Drugo";
  }
}

export function formatVehicleTypeFilterLabel(vehicleType: VehicleType) {
  switch (vehicleType) {
    case "car":
      return "Automobil";
    case "motorcycle":
      return "Motocikl";
    case "truck":
      return "Kamion";
    case "van":
      return "Kombi";
    case "tractor":
      return "Traktor";
    case "bus":
      return "Autobus";
    case "trailer":
      return "Prikolica";
    case "formula_car":
      return "Formula";
    case "rally_car":
      return "Rally auto";
    case "emergency_vehicle":
      return "Službeno vozilo";
    case "movie_vehicle":
      return "Filmsko vozilo";
    case "other":
      return "Drugo";
  }
}

export function formatThemeFilterLabel(theme: string) {
  switch (theme) {
    case "JDM":
      return "JDM";
    case "American muscle":
      return "Američki muscle";
    case "European classic":
      return "Evropski klasik";
    case "German performance":
      return "Nemačke performanse";
    case "supercar":
      return "Superautomobil";
    case "hypercar":
      return "Hiperautomobil";
    case "rally":
      return "Rally";
    case "racing":
      return "Trkački";
    case "Formula":
      return "Formula";
    case "movie car":
      return "Filmski auto";
    case "police":
      return "Policija";
    case "emergency":
      return "Hitne službe";
    case "luxury":
      return "Luksuz";
    case "off-road":
      return "Off-road";
    case "vintage":
      return "Vintage";
    case "youngtimer":
      return "Youngtimer";
    case "drift":
      return "Drift";
    case "tuner":
      return "Tuner";
    default:
      return theme;
  }
}
