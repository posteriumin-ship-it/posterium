import type { CatalogProduct } from "@/lib/catalog/types";
import {
  normalizeBrandName,
  normalizeImportedSupplierProduct,
  normalizeScale,
  normalizeSku,
  normalizeTextForMatching,
  normalizeVehicleName,
} from "./normalize";
import type {
  ImportedSupplierProduct,
  NormalizedSupplierProduct,
  SupplierFieldComparison,
  SupplierMatchConfidence,
  SupplierMatchField,
  SupplierProductMatch,
} from "./types";

export const SUPPLIER_MATCH_FIELD_WEIGHTS = {
  originalSku: 30,
  normalizedSku: 24,
  modelManufacturer: 14,
  vehicleBrand: 14,
  vehicleModel: 22,
  scale: 14,
  year: 6,
  color: 4,
  productFamily: 8,
  productType: 8,
} as const satisfies Record<SupplierMatchField, number>;

const SKU_FIELDS: readonly SupplierMatchField[] = [
  "originalSku",
  "normalizedSku",
];

const CRITICAL_FIELDS: readonly SupplierMatchField[] = [
  "productFamily",
  "productType",
  "vehicleBrand",
  "vehicleModel",
  "scale",
];

const CONFIDENCE_PRIORITY: Record<SupplierMatchConfidence, number> = {
  high: 4,
  medium: 3,
  low: 2,
  manual_review_required: 1,
};

function isNormalizedProduct(
  product: ImportedSupplierProduct | NormalizedSupplierProduct,
): product is NormalizedSupplierProduct {
  return "normalizedTitle" in product && "raw" in product;
}

function normalizeSupplierProduct(
  product: ImportedSupplierProduct | NormalizedSupplierProduct,
) {
  return isNormalizedProduct(product)
    ? product
    : normalizeImportedSupplierProduct(product);
}

function textDisplay(value: string | number | null | undefined) {
  if (value === null || value === undefined) return null;

  const text = String(value).trim();
  return text ? text : null;
}

function getCatalogVehicleModelCandidates(product: CatalogProduct) {
  return [
    product.vehicleModel,
    product.vehicleGeneration
      ? `${product.vehicleModel} ${product.vehicleGeneration}`
      : null,
    product.vehicleSeries,
  ]
    .map((value) => normalizeVehicleName(value))
    .filter((value): value is string => Boolean(value));
}

function getSupplierVehicleModelCandidates(product: NormalizedSupplierProduct) {
  return [
    product.normalizedVehicleModel,
    product.normalizedVehicleName,
    product.normalizedTitle,
  ].filter((value): value is string => Boolean(value));
}

function tokenSafeContains(left: string, right: string) {
  if (left === right) return true;

  const leftTokens = left.split(" ");
  const rightTokens = right.split(" ");
  const shorter = leftTokens.length <= rightTokens.length ? leftTokens : rightTokens;
  const longer = leftTokens.length > rightTokens.length ? leftTokens : rightTokens;

  if (shorter.length === 0) return false;
  if (shorter.length === 1 && shorter[0].length < 3) return false;

  return shorter.every((token) => longer.includes(token));
}

function valuesMatch(
  supplierValue: string | number | null,
  catalogValue: string | number | null,
  options?: {
    fuzzy?: boolean;
    normalize?: (value: string | number | null | undefined) => string | null;
  },
) {
  if (supplierValue === null || catalogValue === null) return false;

  const normalize = options?.normalize ?? normalizeTextForMatching;
  const normalizedSupplierValue = normalize(supplierValue);
  const normalizedCatalogValue = normalize(catalogValue);

  if (!normalizedSupplierValue || !normalizedCatalogValue) return false;
  if (normalizedSupplierValue === normalizedCatalogValue) return true;

  return options?.fuzzy
    ? tokenSafeContains(normalizedSupplierValue, normalizedCatalogValue)
    : false;
}

function compareField(
  field: SupplierMatchField,
  supplierValue: string | number | null,
  catalogValue: string | number | null,
  matched: boolean,
): SupplierFieldComparison {
  const hasSupplierValue = supplierValue !== null;
  const hasCatalogValue = catalogValue !== null;

  return {
    field,
    weight: SUPPLIER_MATCH_FIELD_WEIGHTS[field],
    supplierValue,
    catalogValue,
    status:
      hasSupplierValue && hasCatalogValue
        ? matched
          ? "matched"
          : "mismatched"
        : "missing",
  };
}

function compareVehicleModel(
  supplierProduct: NormalizedSupplierProduct,
  catalogProduct: CatalogProduct,
) {
  const supplierCandidates = getSupplierVehicleModelCandidates(supplierProduct);
  const catalogCandidates = getCatalogVehicleModelCandidates(catalogProduct);
  const matched = supplierCandidates.some((supplierValue) =>
    catalogCandidates.some((catalogValue) =>
      tokenSafeContains(supplierValue, catalogValue),
    ),
  );

  return compareField(
    "vehicleModel",
    supplierProduct.vehicleModel ?? supplierProduct.title,
    catalogProduct.vehicleGeneration
      ? `${catalogProduct.vehicleModel} ${catalogProduct.vehicleGeneration}`
      : catalogProduct.vehicleModel,
    matched,
  );
}

function compareSupplierProductToCatalogProduct(
  supplierProduct: NormalizedSupplierProduct,
  catalogProduct: CatalogProduct,
): SupplierFieldComparison[] {
  const catalogOriginalSku = catalogProduct.originalSupplierSku;
  const catalogNormalizedSku = normalizeSku(
    catalogProduct.sku ?? catalogProduct.originalSupplierSku,
  );

  return [
    compareField(
      "originalSku",
      supplierProduct.originalSku,
      catalogOriginalSku,
      valuesMatch(supplierProduct.originalSku, catalogOriginalSku),
    ),
    compareField(
      "normalizedSku",
      supplierProduct.normalizedSku,
      catalogNormalizedSku,
      supplierProduct.normalizedSku !== null &&
        catalogNormalizedSku !== null &&
        supplierProduct.normalizedSku === catalogNormalizedSku,
    ),
    compareField(
      "modelManufacturer",
      supplierProduct.modelManufacturer,
      catalogProduct.modelManufacturer,
      valuesMatch(
        supplierProduct.modelManufacturer,
        catalogProduct.modelManufacturer,
        { normalize: normalizeBrandName },
      ),
    ),
    compareField(
      "vehicleBrand",
      supplierProduct.vehicleBrand,
      catalogProduct.vehicleBrand,
      valuesMatch(supplierProduct.vehicleBrand, catalogProduct.vehicleBrand, {
        normalize: normalizeBrandName,
      }),
    ),
    compareVehicleModel(supplierProduct, catalogProduct),
    compareField(
      "scale",
      supplierProduct.scale,
      normalizeScale(catalogProduct.scale),
      supplierProduct.scale !== null &&
        normalizeScale(catalogProduct.scale) !== null &&
        supplierProduct.scale === normalizeScale(catalogProduct.scale),
    ),
    compareField(
      "year",
      supplierProduct.year,
      catalogProduct.vehicleYear,
      supplierProduct.year !== null &&
        catalogProduct.vehicleYear !== null &&
        supplierProduct.year === catalogProduct.vehicleYear,
    ),
    compareField(
      "color",
      supplierProduct.color,
      catalogProduct.vehicleColor,
      valuesMatch(supplierProduct.color, catalogProduct.vehicleColor, {
        fuzzy: true,
      }),
    ),
    compareField(
      "productFamily",
      supplierProduct.productFamily,
      catalogProduct.productFamily,
      supplierProduct.productFamily !== null &&
        supplierProduct.productFamily === catalogProduct.productFamily,
    ),
    compareField(
      "productType",
      supplierProduct.productType,
      catalogProduct.productType,
      supplierProduct.productType !== null &&
        supplierProduct.productType === catalogProduct.productType,
    ),
  ];
}

function getConfidence(
  comparisons: readonly SupplierFieldComparison[],
  score: number,
  nonSkuScore: number,
): SupplierMatchConfidence {
  const matchedFields = new Set(
    comparisons
      .filter((comparison) => comparison.status === "matched")
      .map((comparison) => comparison.field),
  );
  const criticalMismatches = comparisons.filter(
    (comparison) =>
      comparison.status === "mismatched" &&
      CRITICAL_FIELDS.includes(comparison.field),
  );
  const skuOnly = score > 0 && nonSkuScore === 0;
  const hasCoreVehicleMatch =
    matchedFields.has("vehicleBrand") &&
    matchedFields.has("vehicleModel") &&
    matchedFields.has("scale");

  if (score === 0 || skuOnly) return "manual_review_required";
  if (criticalMismatches.length >= 2) return "manual_review_required";

  if (
    score >= 72 &&
    nonSkuScore >= 48 &&
    criticalMismatches.length === 0 &&
    hasCoreVehicleMatch
  ) {
    return "high";
  }

  if (score >= 50 && nonSkuScore >= 30 && criticalMismatches.length === 0) {
    return "medium";
  }

  if (score >= 30 && nonSkuScore >= 18) {
    return "low";
  }

  return "manual_review_required";
}

function buildMatch(
  supplierProduct: NormalizedSupplierProduct,
  catalogProduct: CatalogProduct | null,
  comparisons: readonly SupplierFieldComparison[],
  notes: readonly string[] = [],
): SupplierProductMatch {
  const score = comparisons
    .filter((comparison) => comparison.status === "matched")
    .reduce((total, comparison) => total + comparison.weight, 0);
  const possibleScore = comparisons
    .filter((comparison) => comparison.status !== "missing")
    .reduce((total, comparison) => total + comparison.weight, 0);
  const nonSkuScore = comparisons
    .filter(
      (comparison) =>
        comparison.status === "matched" && !SKU_FIELDS.includes(comparison.field),
    )
    .reduce((total, comparison) => total + comparison.weight, 0);
  const confidence = catalogProduct
    ? getConfidence(comparisons, score, nonSkuScore)
    : "manual_review_required";

  return {
    supplierProduct,
    catalogProduct,
    catalogProductId: catalogProduct?.id ?? null,
    confidence,
    score,
    possibleScore,
    scorePercent:
      possibleScore > 0 ? Math.round((score / possibleScore) * 100) : 0,
    nonSkuScore,
    comparedFields: comparisons,
    matchedFields: comparisons
      .filter((comparison) => comparison.status === "matched")
      .map((comparison) => comparison.field),
    mismatchedFields: comparisons
      .filter((comparison) => comparison.status === "mismatched")
      .map((comparison) => comparison.field),
    missingFields: comparisons
      .filter((comparison) => comparison.status === "missing")
      .map((comparison) => comparison.field),
    notes,
  };
}

function compareMatchRank(left: SupplierProductMatch, right: SupplierProductMatch) {
  const confidenceDelta =
    CONFIDENCE_PRIORITY[right.confidence] - CONFIDENCE_PRIORITY[left.confidence];
  if (confidenceDelta !== 0) return confidenceDelta;

  return right.score - left.score;
}

function withManualReviewNote(
  match: SupplierProductMatch,
  note: string,
): SupplierProductMatch {
  return {
    ...match,
    confidence: "manual_review_required",
    notes: [...match.notes, note],
  };
}

export function matchSupplierProductToCatalog(
  supplierProductInput: ImportedSupplierProduct | NormalizedSupplierProduct,
  catalogProducts: readonly CatalogProduct[],
): SupplierProductMatch {
  const supplierProduct = normalizeSupplierProduct(supplierProductInput);

  if (catalogProducts.length === 0) {
    return buildMatch(supplierProduct, null, [], ["No catalog products to compare."]);
  }

  const matches = catalogProducts
    .map((catalogProduct) =>
      buildMatch(
        supplierProduct,
        catalogProduct,
        compareSupplierProductToCatalogProduct(supplierProduct, catalogProduct),
      ),
    )
    .sort(compareMatchRank);
  const bestMatch = matches[0];

  if (!bestMatch || bestMatch.score === 0) {
    return buildMatch(supplierProduct, null, [], [
      "No weighted catalog match was found.",
    ]);
  }

  const nextMatch = matches[1];
  if (
    nextMatch &&
    bestMatch.score - nextMatch.score <= 8 &&
    bestMatch.confidence !== "manual_review_required"
  ) {
    return withManualReviewNote(
      bestMatch,
      "Multiple catalog candidates scored close together; admin review should choose the product mapping.",
    );
  }

  return bestMatch;
}

export function matchSupplierProductsToCatalog(
  supplierProducts: readonly (ImportedSupplierProduct | NormalizedSupplierProduct)[],
  catalogProducts: readonly CatalogProduct[],
) {
  return supplierProducts.map((supplierProduct) =>
    matchSupplierProductToCatalog(supplierProduct, catalogProducts),
  );
}
