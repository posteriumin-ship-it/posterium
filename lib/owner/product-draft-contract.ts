import type { CatalogCurrencyCode, CatalogMoney } from "@/lib/catalog/types";
import {
  BUILDABLE_DIFFICULTIES,
  PRODUCT_FAMILIES,
  PRODUCT_TYPES,
  VEHICLE_TYPES,
  type BuildableDifficulty,
  type CatalogProductType,
  type ProductFamily,
  type VehicleType,
} from "@/lib/catalog/taxonomy";
import type { OwnerProductCandidateRecord } from "./product-candidates";

export type ProductDraftValidationSeverity = "blocking" | "warning";

export type ProductDraftValidationCode =
  | "candidate_status_not_ready"
  | "missing_title"
  | "missing_product_family"
  | "unknown_product_family"
  | "missing_product_type"
  | "unknown_product_type"
  | "product_family_type_mismatch"
  | "missing_vehicle_brand"
  | "missing_vehicle_model"
  | "missing_scale"
  | "missing_sku"
  | "missing_model_manufacturer"
  | "missing_price"
  | "missing_currency"
  | "unsupported_currency"
  | "missing_color"
  | "missing_year"
  | "missing_image_gallery_data"
  | "generated_seo_needs_review"
  | "uncertain_supplier_metadata";

export interface ProductDraftValidationIssue {
  severity: ProductDraftValidationSeverity;
  code: ProductDraftValidationCode;
  field: string | null;
  message: string;
}

export interface ProductDraftSlugProposal {
  value: string | null;
  source: "generated_from_title" | "not_generated";
  uniqueness: "not_checked";
  includesScale: boolean;
  baseText: string | null;
}

export interface ProductDraftSeoProposal {
  seoTitle: string | null;
  seoDescription: string | null;
  source: "generated_from_candidate" | "not_generated";
  includesScale: boolean;
  needsReview: boolean;
}

export interface ProductDraftSourceProposal {
  candidateId: string;
  sourceRowId: string;
  sourceBatchId: string;
  rawCandidate: unknown;
  sourceSnapshot: unknown;
}

export interface ProductDraftVehicleProposal {
  vehicleType: VehicleType | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  vehicleGeneration: string | null;
  vehicleYear: number | null;
  vehicleColor: string | null;
}

export interface ProductDraftDiecastProposal {
  material: string | null;
  openingParts: string | null;
  packagingType: string | null;
}

export interface ProductDraftBuildableProposal {
  pieceCount: number | null;
  recommendedAge: string | null;
  difficulty: BuildableDifficulty | null;
  assembledLengthCm: number | null;
  assembledWidthCm: number | null;
  assembledHeightCm: number | null;
  hasMovingParts: boolean | null;
  hasPullback: boolean | null;
  hasStickers: boolean | null;
  compatibleWithLegoStyle: boolean | null;
}

export interface ProductDraftProposal {
  title: string | null;
  handle: string | null;
  description: string | null;
  productFamily: ProductFamily | null;
  productType: CatalogProductType | null;
  status: "draft";
  availability: "inquiry";
  supplierStatus: "supplier_review_required";
  adminReviewRequired: true;
  price: CatalogMoney | null;
  currency: CatalogCurrencyCode | null;
  sku: string | null;
  originalSupplierSku: string | null;
  modelManufacturer: string | null;
  scale: string | null;
  vehicle: ProductDraftVehicleProposal;
  diecast: ProductDraftDiecastProposal | null;
  buildable: ProductDraftBuildableProposal | null;
  slug: ProductDraftSlugProposal;
  seo: ProductDraftSeoProposal;
  source: ProductDraftSourceProposal;
}

export interface ProductDraftConversionResult {
  proposal: ProductDraftProposal;
  slugProposal: ProductDraftSlugProposal;
  seoProposal: ProductDraftSeoProposal;
  issues: readonly ProductDraftValidationIssue[];
  blockingIssues: readonly ProductDraftValidationIssue[];
  warnings: readonly ProductDraftValidationIssue[];
  canCreateDraft: boolean;
}

const SUPPORTED_CURRENCIES = ["RSD", "EUR", "USD"] as const;

const SERBIAN_LATIN_CHARACTER_MAP: Record<string, string> = {
  č: "c",
  ć: "c",
  đ: "dj",
  š: "s",
  ž: "z",
  Č: "c",
  Ć: "c",
  Đ: "dj",
  Š: "s",
  Ž: "z",
};

function normalizeText(value: string | null | undefined) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().replace(/\s+/g, " ");
  return trimmed ? trimmed : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyRecord(value: unknown) {
  return isRecord(value) && Object.keys(value).length > 0;
}

function hasKnownValue<T extends readonly string[]>(
  values: T,
  value: string | null,
): value is T[number] {
  return value !== null && values.some((item) => item === value);
}

function normalizeProductFamily(value: string | null) {
  return hasKnownValue(PRODUCT_FAMILIES, value) ? value : null;
}

function normalizeProductType(value: string | null) {
  return hasKnownValue(PRODUCT_TYPES, value) ? value : null;
}

function normalizeVehicleType(value: string | null) {
  return hasKnownValue(VEHICLE_TYPES, value) ? value : null;
}

function normalizeDifficulty(value: string | null) {
  return hasKnownValue(BUILDABLE_DIFFICULTIES, value) ? value : null;
}

function normalizeCurrency(value: string | null) {
  const normalized = value?.trim().toUpperCase() ?? null;
  return hasKnownValue(SUPPORTED_CURRENCIES, normalized) ? normalized : null;
}

function issue(
  severity: ProductDraftValidationSeverity,
  code: ProductDraftValidationCode,
  field: string | null,
  message: string,
): ProductDraftValidationIssue {
  return { severity, code, field, message };
}

function truncateAtWord(value: string, maxLength: number) {
  if (value.length <= maxLength) return value;

  const truncated = value.slice(0, maxLength).trim();
  const lastSpace = truncated.lastIndexOf(" ");
  return (lastSpace > 32 ? truncated.slice(0, lastSpace) : truncated).trim();
}

function toLatinSafeSlug(value: string) {
  const transliterated = value
    .replace(/[čćđšžČĆĐŠŽ]/g, (character) => {
      return SERBIAN_LATIN_CHARACTER_MAP[character] ?? "";
    })
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return transliterated
    .toLowerCase()
    .replace(/&/g, " i ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function createSlugProposal(input: {
  title: string | null;
  scale: string | null;
}): ProductDraftSlugProposal {
  if (!input.title) {
    return {
      value: null,
      source: "not_generated",
      uniqueness: "not_checked",
      includesScale: false,
      baseText: null,
    };
  }

  const baseText = [input.title, input.scale].filter(Boolean).join(" ");
  const value = toLatinSafeSlug(baseText);

  return {
    value: value || null,
    source: value ? "generated_from_title" : "not_generated",
    uniqueness: "not_checked",
    includesScale: Boolean(input.scale),
    baseText,
  };
}

function createSeoProposal(input: {
  title: string | null;
  scale: string | null;
}): ProductDraftSeoProposal {
  if (!input.title) {
    return {
      seoTitle: null,
      seoDescription: null,
      source: "not_generated",
      includesScale: false,
      needsReview: true,
    };
  }

  const titleWithScale = [input.title, input.scale].filter(Boolean).join(" ");
  const seoTitle = truncateAtWord(titleWithScale, 60);
  const scaleText = input.scale ? ` u razmeri ${input.scale}` : "";
  const seoDescription = truncateAtWord(
    `${input.title}${scaleText} u Posterium katalogu modela. Proverite dostupnost i detalje pre poručivanja.`,
    155,
  );

  return {
    seoTitle,
    seoDescription,
    source: "generated_from_candidate",
    includesScale: Boolean(input.scale),
    needsReview: true,
  };
}

function getTextFromRecord(record: unknown, key: string) {
  if (!isRecord(record)) return null;
  const value = record[key];
  if (typeof value === "string") return normalizeText(value);
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}

function getNumberFromRecord(record: unknown, key: string) {
  if (!isRecord(record)) return null;
  const value = record[key];
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "string" || !value.trim()) return null;

  const parsed = Number(value.replace(",", "."));
  return Number.isFinite(parsed) ? parsed : null;
}

function getBooleanFromRecord(record: unknown, key: string) {
  if (!isRecord(record)) return null;
  const value = record[key];
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return null;

  const normalized = value.trim().toLowerCase();
  if (["true", "yes", "da", "1"].includes(normalized)) return true;
  if (["false", "no", "ne", "0"].includes(normalized)) return false;
  return null;
}

function getNestedSourceRecords(candidate: OwnerProductCandidateRecord) {
  const records: unknown[] = [candidate.rawCandidate, candidate.sourceSnapshot];

  for (const source of [candidate.rawCandidate, candidate.sourceSnapshot]) {
    if (!isRecord(source)) continue;

    records.push(
      source.importedProduct,
      source.normalizedProduct,
      source.sourceSnapshot,
    );
  }

  return records;
}

function findSourceText(
  candidate: OwnerProductCandidateRecord,
  keys: readonly string[],
) {
  for (const record of getNestedSourceRecords(candidate)) {
    for (const key of keys) {
      const value = getTextFromRecord(record, key);
      if (value) return value;
    }
  }

  return null;
}

function findSourceNumber(
  candidate: OwnerProductCandidateRecord,
  keys: readonly string[],
) {
  for (const record of getNestedSourceRecords(candidate)) {
    for (const key of keys) {
      const value = getNumberFromRecord(record, key);
      if (value !== null) return value;
    }
  }

  return null;
}

function findSourceBoolean(
  candidate: OwnerProductCandidateRecord,
  keys: readonly string[],
) {
  for (const record of getNestedSourceRecords(candidate)) {
    for (const key of keys) {
      const value = getBooleanFromRecord(record, key);
      if (value !== null) return value;
    }
  }

  return null;
}

function sourceHasImageData(candidate: OwnerProductCandidateRecord) {
  const imageKeys = [
    "image",
    "images",
    "imageUrl",
    "image_url",
    "gallery",
    "galleryImages",
    "thumbnail",
    "photo",
    "photos",
  ];

  return getNestedSourceRecords(candidate).some((record) => {
    if (!isRecord(record)) return false;

    return imageKeys.some((key) => {
      const value = record[key];
      if (typeof value === "string") return Boolean(value.trim());
      if (Array.isArray(value)) return value.length > 0;
      return isNonEmptyRecord(value);
    });
  });
}

function sourceHasReviewIssues(candidate: OwnerProductCandidateRecord) {
  return getNestedSourceRecords(candidate).some((record) => {
    if (!isRecord(record)) return false;
    const issues = record.issues;
    return Array.isArray(issues) && issues.length > 0;
  });
}

function isModelProduct(
  productFamily: ProductFamily | null,
  productType: CatalogProductType | null,
) {
  return (
    productFamily === "diecast_model" ||
    productFamily === "buildable_model" ||
    productType === "diecast_car" ||
    productType === "buildable_car_kit"
  );
}

function getExpectedFamilyForType(productType: CatalogProductType | null) {
  if (productType === "diecast_car") return "diecast_model";
  if (productType === "buildable_car_kit") return "buildable_model";
  return null;
}

function createValidationIssues(input: {
  candidate: OwnerProductCandidateRecord;
  title: string | null;
  productFamily: ProductFamily | null;
  productType: CatalogProductType | null;
  rawProductFamily: string | null;
  rawProductType: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  scale: string | null;
  sku: string | null;
  modelManufacturer: string | null;
  rawPrice: number | null;
  currency: CatalogCurrencyCode | null;
  rawCurrency: string | null;
  color: string | null;
  year: number | null;
  seo: ProductDraftSeoProposal;
}) {
  const issues: ProductDraftValidationIssue[] = [];
  const {
    candidate,
    title,
    productFamily,
    productType,
    rawProductFamily,
    rawProductType,
    vehicleBrand,
    vehicleModel,
    scale,
    sku,
    modelManufacturer,
    rawPrice,
    currency,
    rawCurrency,
    color,
    year,
    seo,
  } = input;

  if (candidate.candidateStatus !== "ready_for_product") {
    issues.push(
      issue(
        "blocking",
        "candidate_status_not_ready",
        "candidateStatus",
        "Candidate status must be ready_for_product before a draft can be proposed for creation.",
      ),
    );
  }

  if (!title) {
    issues.push(
      issue("blocking", "missing_title", "title", "Product title is required."),
    );
  }

  if (!rawProductFamily) {
    issues.push(
      issue(
        "blocking",
        "missing_product_family",
        "productFamily",
        "Product family is required.",
      ),
    );
  } else if (!productFamily) {
    issues.push(
      issue(
        "blocking",
        "unknown_product_family",
        "productFamily",
        `Product family "${rawProductFamily}" is not part of the current taxonomy.`,
      ),
    );
  }

  if (!rawProductType) {
    issues.push(
      issue(
        "blocking",
        "missing_product_type",
        "productType",
        "Product type is required.",
      ),
    );
  } else if (!productType) {
    issues.push(
      issue(
        "blocking",
        "unknown_product_type",
        "productType",
        `Product type "${rawProductType}" is not part of the current taxonomy.`,
      ),
    );
  }

  const expectedFamily = getExpectedFamilyForType(productType);
  if (productFamily && expectedFamily && productFamily !== expectedFamily) {
    issues.push(
      issue(
        "blocking",
        "product_family_type_mismatch",
        "productFamily",
        `Product type "${productType}" belongs to product family "${expectedFamily}".`,
      ),
    );
  }

  if (isModelProduct(productFamily, productType)) {
    if (!vehicleBrand) {
      issues.push(
        issue(
          "blocking",
          "missing_vehicle_brand",
          "vehicleBrand",
          "Vehicle brand is required for model products.",
        ),
      );
    }

    if (!vehicleModel) {
      issues.push(
        issue(
          "blocking",
          "missing_vehicle_model",
          "vehicleModel",
          "Vehicle model is required for model products.",
        ),
      );
    }

    if (!scale) {
      issues.push(
        issue(
          "blocking",
          "missing_scale",
          "scale",
          "Scale is required for model products.",
        ),
      );
    }
  }

  if (!sku) {
    issues.push(
      issue(
        "warning",
        "missing_sku",
        "sku",
        "Internal SKU is missing and should be reviewed before draft creation.",
      ),
    );
  }

  if (!modelManufacturer) {
    issues.push(
      issue(
        "warning",
        "missing_model_manufacturer",
        "modelManufacturer",
        "Model manufacturer is missing.",
      ),
    );
  }

  if (rawPrice === null) {
    issues.push(
      issue("warning", "missing_price", "price", "Product price is missing."),
    );
  }

  if (!rawCurrency) {
    issues.push(
      issue(
        "warning",
        "missing_currency",
        "currency",
        "Product currency is missing.",
      ),
    );
  } else if (!currency) {
    issues.push(
      issue(
        "warning",
        "unsupported_currency",
        "currency",
        `Currency "${rawCurrency}" is not supported by the current catalog money type.`,
      ),
    );
  }

  if (!color) {
    issues.push(
      issue("warning", "missing_color", "color", "Vehicle color is missing."),
    );
  }

  if (year === null) {
    issues.push(
      issue("warning", "missing_year", "year", "Vehicle year is missing."),
    );
  }

  if (!sourceHasImageData(candidate)) {
    issues.push(
      issue(
        "warning",
        "missing_image_gallery_data",
        "images",
        "No image or gallery data was found in the candidate snapshots.",
      ),
    );
  }

  if (seo.needsReview) {
    issues.push(
      issue(
        "warning",
        "generated_seo_needs_review",
        "seo",
        "SEO title and description are generated proposals and need manual review.",
      ),
    );
  }

  if (
    !isNonEmptyRecord(candidate.rawCandidate) ||
    !isNonEmptyRecord(candidate.sourceSnapshot) ||
    sourceHasReviewIssues(candidate)
  ) {
    issues.push(
      issue(
        "warning",
        "uncertain_supplier_metadata",
        "sourceSnapshot",
        "Supplier metadata is missing, incomplete, or contains review issues.",
      ),
    );
  }

  return issues;
}

export function createProductDraftProposalFromCandidate(
  candidate: OwnerProductCandidateRecord,
): ProductDraftConversionResult {
  const title = normalizeText(candidate.title);
  const rawProductFamily = normalizeText(candidate.productFamily);
  const rawProductType = normalizeText(candidate.productType);
  const productFamily = normalizeProductFamily(rawProductFamily);
  const productType = normalizeProductType(rawProductType);
  const rawCurrency = normalizeText(candidate.currency);
  const currency = normalizeCurrency(rawCurrency);
  const rawPrice = candidate.price;
  const price =
    rawPrice !== null && currency !== null
      ? { amount: rawPrice, currency }
      : null;
  const sku = normalizeText(candidate.sku);
  const originalSupplierSku = normalizeText(candidate.originalSupplierSku);
  const modelManufacturer = normalizeText(candidate.modelManufacturer);
  const scale = normalizeText(candidate.scale);
  const vehicleBrand = normalizeText(candidate.vehicleBrand);
  const vehicleModel = normalizeText(candidate.vehicleModel);
  const vehicleType = normalizeVehicleType(normalizeText(candidate.vehicleType));
  const vehicleColor = normalizeText(candidate.color);
  const slugProposal = createSlugProposal({ title, scale });
  const seoProposal = createSeoProposal({ title, scale });

  const proposal: ProductDraftProposal = {
    title,
    handle: slugProposal.value,
    description: null,
    productFamily,
    productType,
    status: "draft",
    availability: "inquiry",
    supplierStatus: "supplier_review_required",
    adminReviewRequired: true,
    price,
    currency,
    sku,
    originalSupplierSku,
    modelManufacturer,
    scale,
    vehicle: {
      vehicleType,
      vehicleBrand,
      vehicleModel,
      vehicleGeneration: null,
      vehicleYear: candidate.year,
      vehicleColor,
    },
    diecast:
      productFamily === "diecast_model" || productType === "diecast_car"
        ? {
            material: findSourceText(candidate, ["material"]),
            openingParts: findSourceText(candidate, [
              "openingParts",
              "opening_parts",
            ]),
            packagingType: findSourceText(candidate, [
              "packagingType",
              "packaging_type",
            ]),
          }
        : null,
    buildable:
      productFamily === "buildable_model" ||
      productType === "buildable_car_kit"
        ? {
            pieceCount: findSourceNumber(candidate, ["pieceCount", "parts"]),
            recommendedAge: findSourceText(candidate, [
              "recommendedAge",
              "recommended_age",
            ]),
            difficulty: normalizeDifficulty(
              findSourceText(candidate, ["difficulty"]),
            ),
            assembledLengthCm: findSourceNumber(candidate, [
              "assembledLengthCm",
              "assembled_length_cm",
            ]),
            assembledWidthCm: findSourceNumber(candidate, [
              "assembledWidthCm",
              "assembled_width_cm",
            ]),
            assembledHeightCm: findSourceNumber(candidate, [
              "assembledHeightCm",
              "assembled_height_cm",
            ]),
            hasMovingParts: findSourceBoolean(candidate, [
              "hasMovingParts",
              "has_moving_parts",
            ]),
            hasPullback: findSourceBoolean(candidate, [
              "hasPullback",
              "has_pullback",
            ]),
            hasStickers: findSourceBoolean(candidate, [
              "hasStickers",
              "has_stickers",
            ]),
            compatibleWithLegoStyle: findSourceBoolean(candidate, [
              "compatibleWithLegoStyle",
              "compatible_with_lego_style",
            ]),
          }
        : null,
    slug: slugProposal,
    seo: seoProposal,
    source: {
      candidateId: candidate.id,
      sourceRowId: candidate.sourceRowId,
      sourceBatchId: candidate.sourceBatchId,
      rawCandidate: candidate.rawCandidate,
      sourceSnapshot: candidate.sourceSnapshot,
    },
  };

  const issues = createValidationIssues({
    candidate,
    title,
    productFamily,
    productType,
    rawProductFamily,
    rawProductType,
    vehicleBrand,
    vehicleModel,
    scale,
    sku,
    modelManufacturer,
    rawPrice,
    currency,
    rawCurrency,
    color: vehicleColor,
    year: candidate.year,
    seo: seoProposal,
  });
  const blockingIssues = issues.filter(
    (validationIssue) => validationIssue.severity === "blocking",
  );
  const warnings = issues.filter(
    (validationIssue) => validationIssue.severity === "warning",
  );

  return {
    proposal,
    slugProposal,
    seoProposal,
    issues,
    blockingIssues,
    warnings,
    canCreateDraft: blockingIssues.length === 0,
  };
}
