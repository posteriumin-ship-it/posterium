import type { ModelCategorySlug } from "@/content/models";
import type {
  CatalogCurrencyCode,
  CatalogMoney,
  CatalogProduct,
} from "@/lib/catalog/types";
import {
  PRODUCT_FAMILIES,
  PRODUCT_TYPES,
  VEHICLE_TYPES,
  type CatalogAvailabilityStatus,
  type CatalogProductStatus,
  type CatalogProductType,
  type ProductFamily,
  type VehicleType,
} from "@/lib/catalog/taxonomy";
import type { OwnerProductDraftRecord } from "./product-drafts";

export type ProductPublishValidationSeverity = "blocking" | "warning";

export type ProductPublishValidationCode =
  | "draft_status_not_ready"
  | "missing_title"
  | "missing_slug"
  | "invalid_slug_format"
  | "missing_product_family"
  | "unknown_product_family"
  | "missing_product_type"
  | "unknown_product_type"
  | "product_family_type_mismatch"
  | "unsupported_public_model_category"
  | "missing_vehicle_brand"
  | "missing_vehicle_model"
  | "missing_scale"
  | "slug_collision"
  | "missing_seo_title"
  | "missing_seo_description"
  | "missing_sku"
  | "missing_model_manufacturer"
  | "missing_price"
  | "missing_currency"
  | "unsupported_currency"
  | "missing_color"
  | "missing_year"
  | "missing_image_gallery_data"
  | "missing_source_candidate"
  | "slug_uniqueness_not_checked"
  | "generated_fields_need_review"
  | "seo_length_review";

export interface ProductPublishValidationIssue {
  severity: ProductPublishValidationSeverity;
  code: ProductPublishValidationCode;
  field: string | null;
  message: string;
}

export interface ProductPublishCollisionItem {
  id: string;
  title: string;
  slug: string;
  category: ModelCategorySlug;
}

export interface ProductPublishCollisionCheck {
  checked: boolean;
  category: ModelCategorySlug | null;
  slug: string | null;
  hasCollision: boolean;
  collisions: readonly ProductPublishCollisionItem[];
}

export interface ProductPublishSlugCheck {
  original: string | null;
  normalized: string | null;
  isPresent: boolean;
  isValidFormat: boolean;
  normalizedDiffersFromOriginal: boolean;
  uniqueness: "not_checked" | "unique" | "collision";
}

export interface ProductPublishSeoCheck {
  seoTitle: string | null;
  seoDescription: string | null;
  hasSeoTitle: boolean;
  hasSeoDescription: boolean;
  titleLength: number | null;
  descriptionLength: number | null;
  needsReview: boolean;
}

export interface ProductPublishProposal {
  sourceDraftId: string;
  sourceCandidateId: string | null;
  sourceRowId: string | null;
  sourceBatchId: string | null;
  productFamily: ProductFamily | null;
  productType: CatalogProductType | null;
  category: ModelCategorySlug | null;
  pathTarget: `/modeli/${ModelCategorySlug}` | null;
  canonicalPath: string | null;
  slug: string | null;
  originalSlug: string | null;
  title: string | null;
  description: string | null;
  sku: string | null;
  originalSupplierSku: string | null;
  modelManufacturer: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  vehicleType: VehicleType | null;
  scale: string | null;
  year: number | null;
  color: string | null;
  price: CatalogMoney | null;
  currency: CatalogCurrencyCode | null;
  seoTitle: string | null;
  seoDescription: string | null;
  status: CatalogProductStatus;
  availability: CatalogAvailabilityStatus;
  rawDraftSnapshot: OwnerProductDraftRecord;
}

export interface ProductPublishConversionResult {
  proposal: ProductPublishProposal;
  slugCheck: ProductPublishSlugCheck;
  seoCheck: ProductPublishSeoCheck;
  collisionCheck: ProductPublishCollisionCheck;
  issues: readonly ProductPublishValidationIssue[];
  blockingIssues: readonly ProductPublishValidationIssue[];
  warnings: readonly ProductPublishValidationIssue[];
  canPublish: boolean;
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

function normalizeCurrency(value: string | null) {
  const normalized = value?.trim().toUpperCase() ?? null;
  return hasKnownValue(SUPPORTED_CURRENCIES, normalized) ? normalized : null;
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

function inferCategory(
  productFamily: ProductFamily | null,
  productType: CatalogProductType | null,
): ModelCategorySlug | null {
  if (productFamily === "diecast_model" || productType === "diecast_car") {
    return "metalni";
  }

  if (
    productFamily === "buildable_model" ||
    productType === "buildable_car_kit"
  ) {
    return "sklapanje";
  }

  return null;
}

function getExpectedFamilyForType(productType: CatalogProductType | null) {
  if (productType === "diecast_car") return "diecast_model";
  if (productType === "buildable_car_kit") return "buildable_model";
  return null;
}

function issue(
  severity: ProductPublishValidationSeverity,
  code: ProductPublishValidationCode,
  field: string | null,
  message: string,
): ProductPublishValidationIssue {
  return { severity, code, field, message };
}

function createSlugCheck(
  draft: OwnerProductDraftRecord,
  collisionCheck: ProductPublishCollisionCheck,
): ProductPublishSlugCheck {
  const original = normalizeText(draft.slug);
  const normalized = original ? toLatinSafeSlug(original) : null;
  const isPresent = original !== null;
  const isValidFormat = Boolean(original && normalized && original === normalized);
  const uniqueness = !collisionCheck.checked
    ? "not_checked"
    : collisionCheck.hasCollision
      ? "collision"
      : "unique";

  return {
    original,
    normalized,
    isPresent,
    isValidFormat,
    normalizedDiffersFromOriginal: Boolean(
      original && normalized && original !== normalized,
    ),
    uniqueness,
  };
}

function createCollisionCheck(input: {
  category: ModelCategorySlug | null;
  slug: string | null;
  existingCatalogProducts: readonly CatalogProduct[] | undefined;
}): ProductPublishCollisionCheck {
  if (!input.existingCatalogProducts) {
    return {
      checked: false,
      category: input.category,
      slug: input.slug,
      hasCollision: false,
      collisions: [],
    };
  }

  if (!input.category || !input.slug) {
    return {
      checked: true,
      category: input.category,
      slug: input.slug,
      hasCollision: false,
      collisions: [],
    };
  }

  const collisions = input.existingCatalogProducts
    .filter((product) => {
      return (
        product.source.legacyCategory === input.category &&
        product.slug === input.slug
      );
    })
    .map((product) => ({
      id: product.id,
      title: product.title,
      slug: product.slug,
      category: product.source.legacyCategory,
    }));

  return {
    checked: true,
    category: input.category,
    slug: input.slug,
    hasCollision: collisions.length > 0,
    collisions,
  };
}

function createSeoCheck(draft: OwnerProductDraftRecord): ProductPublishSeoCheck {
  const seoTitle = normalizeText(draft.seoTitle);
  const seoDescription = normalizeText(draft.seoDescription);

  return {
    seoTitle,
    seoDescription,
    hasSeoTitle: seoTitle !== null,
    hasSeoDescription: seoDescription !== null,
    titleLength: seoTitle?.length ?? null,
    descriptionLength: seoDescription?.length ?? null,
    needsReview:
      seoTitle === null ||
      seoDescription === null ||
      (seoTitle?.length ?? 0) > 70 ||
      (seoDescription?.length ?? 0) > 170,
  };
}

function getTextFromRecord(record: unknown, key: string) {
  if (!isRecord(record)) return null;
  const value = record[key];
  if (typeof value === "string") return normalizeText(value);
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}

function getNestedSourceRecords(draft: OwnerProductDraftRecord) {
  const records: unknown[] = [
    draft.rawProposal,
    draft.sourceSnapshot,
    draft.validationIssues,
    draft.warnings,
  ];

  for (const source of [draft.rawProposal, draft.sourceSnapshot]) {
    if (!isRecord(source)) continue;

    records.push(
      source.source,
      source.rawDraftSnapshot,
      source.rawCandidate,
      source.importedProduct,
      source.normalizedProduct,
      source.sourceSnapshot,
    );
  }

  return records;
}

function sourceHasImageData(draft: OwnerProductDraftRecord) {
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

  return getNestedSourceRecords(draft).some((record) => {
    if (!isRecord(record)) return false;

    return imageKeys.some((key) => {
      const value = record[key];
      if (typeof value === "string") return Boolean(value.trim());
      if (Array.isArray(value)) return value.length > 0;
      return isRecord(value) && Object.keys(value).length > 0;
    });
  });
}

function sourceHasGeneratedFieldSignals(draft: OwnerProductDraftRecord) {
  return getNestedSourceRecords(draft).some((record) => {
    if (!isRecord(record)) return false;

    return (
      getTextFromRecord(record, "source") === "generated_from_candidate" ||
      getTextFromRecord(record, "source") === "generated_from_title" ||
      record.needsReview === true ||
      record.uniqueness === "not_checked"
    );
  });
}

function createValidationIssues(input: {
  draft: OwnerProductDraftRecord;
  productFamily: ProductFamily | null;
  productType: CatalogProductType | null;
  rawProductFamily: string | null;
  rawProductType: string | null;
  category: ModelCategorySlug | null;
  title: string | null;
  scale: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  sku: string | null;
  modelManufacturer: string | null;
  price: CatalogMoney | null;
  rawPrice: number | null;
  currency: CatalogCurrencyCode | null;
  rawCurrency: string | null;
  color: string | null;
  year: number | null;
  slugCheck: ProductPublishSlugCheck;
  seoCheck: ProductPublishSeoCheck;
  collisionCheck: ProductPublishCollisionCheck;
}) {
  const issues: ProductPublishValidationIssue[] = [];
  const {
    draft,
    productFamily,
    productType,
    rawProductFamily,
    rawProductType,
    category,
    title,
    scale,
    vehicleBrand,
    vehicleModel,
    sku,
    modelManufacturer,
    price,
    rawPrice,
    currency,
    rawCurrency,
    color,
    year,
    slugCheck,
    seoCheck,
    collisionCheck,
  } = input;

  if (draft.draftStatus !== "ready_for_publish") {
    issues.push(
      issue(
        "blocking",
        "draft_status_not_ready",
        "draftStatus",
        "Draft status must be ready_for_publish before a public publish proposal can be used.",
      ),
    );
  }

  if (!title) {
    issues.push(
      issue("blocking", "missing_title", "title", "Product title is required."),
    );
  }

  if (!slugCheck.isPresent) {
    issues.push(
      issue("blocking", "missing_slug", "slug", "Public slug is required."),
    );
  } else if (!slugCheck.isValidFormat) {
    issues.push(
      issue(
        "blocking",
        "invalid_slug_format",
        "slug",
        "Draft slug must already be lowercase, Latin-safe, hyphenated, and free of unsafe characters before publishing.",
      ),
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

  if (!category) {
    issues.push(
      issue(
        "blocking",
        "unsupported_public_model_category",
        "productFamily",
        "Only diecast model and buildable model drafts can target public /modeli publishing.",
      ),
    );
  }

  if (!vehicleBrand) {
    issues.push(
      issue(
        "blocking",
        "missing_vehicle_brand",
        "vehicleBrand",
        "Vehicle brand is required for public model products.",
      ),
    );
  }

  if (!vehicleModel) {
    issues.push(
      issue(
        "blocking",
        "missing_vehicle_model",
        "vehicleModel",
        "Vehicle model is required for public model products.",
      ),
    );
  }

  if (!scale) {
    issues.push(
      issue(
        "blocking",
        "missing_scale",
        "scale",
        "Scale is required for public model products.",
      ),
    );
  }

  if (collisionCheck.hasCollision) {
    issues.push(
      issue(
        "blocking",
        "slug_collision",
        "slug",
        `Slug "${collisionCheck.slug}" already exists in the ${collisionCheck.category} public catalog category.`,
      ),
    );
  }

  if (!seoCheck.hasSeoTitle) {
    issues.push(
      issue(
        "blocking",
        "missing_seo_title",
        "seoTitle",
        "SEO title is required before public publishing.",
      ),
    );
  }

  if (!seoCheck.hasSeoDescription) {
    issues.push(
      issue(
        "blocking",
        "missing_seo_description",
        "seoDescription",
        "SEO description is required before public publishing.",
      ),
    );
  }

  if (!sku) {
    issues.push(
      issue(
        "warning",
        "missing_sku",
        "sku",
        "SKU is missing and should be reviewed before public publishing.",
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
  } else if (!price) {
    issues.push(
      issue(
        "warning",
        "missing_currency",
        "currency",
        "A price exists, but it cannot become catalog money without a supported currency.",
      ),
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

  if (!sourceHasImageData(draft)) {
    issues.push(
      issue(
        "warning",
        "missing_image_gallery_data",
        "images",
        "No image or gallery data was found in the draft source snapshots.",
      ),
    );
  }

  if (!draft.sourceCandidateId) {
    issues.push(
      issue(
        "warning",
        "missing_source_candidate",
        "sourceCandidateId",
        "Draft is not linked to a source candidate.",
      ),
    );
  }

  if (!collisionCheck.checked) {
    issues.push(
      issue(
        "warning",
        "slug_uniqueness_not_checked",
        "slug",
        "Slug uniqueness was not checked because existing catalog products were not provided.",
      ),
    );
  }

  if (sourceHasGeneratedFieldSignals(draft) || slugCheck.normalizedDiffersFromOriginal) {
    issues.push(
      issue(
        "warning",
        "generated_fields_need_review",
        null,
        "Draft contains generated or normalized field signals that should be manually reviewed before publishing.",
      ),
    );
  }

  if (
    (seoCheck.titleLength !== null && seoCheck.titleLength > 70) ||
    (seoCheck.descriptionLength !== null && seoCheck.descriptionLength > 170)
  ) {
    issues.push(
      issue(
        "warning",
        "seo_length_review",
        "seo",
        "SEO title or description is longer than the preferred review range.",
      ),
    );
  }

  return issues;
}

export function createProductPublishProposalFromDraft(
  draft: OwnerProductDraftRecord,
  existingCatalogProducts?: readonly CatalogProduct[],
): ProductPublishConversionResult {
  const title = normalizeText(draft.title);
  const rawProductFamily = normalizeText(draft.productFamily);
  const rawProductType = normalizeText(draft.productType);
  const productFamily = normalizeProductFamily(rawProductFamily);
  const productType = normalizeProductType(rawProductType);
  const category = inferCategory(productFamily, productType);
  const originalSlug = normalizeText(draft.slug);
  const normalizedSlug = originalSlug ? toLatinSafeSlug(originalSlug) : null;
  const rawCurrency = normalizeText(draft.currency);
  const currency = normalizeCurrency(rawCurrency);
  const rawPrice = draft.price;
  const price =
    rawPrice !== null && currency !== null
      ? { amount: rawPrice, currency }
      : null;
  const vehicleBrand = normalizeText(draft.vehicleBrand);
  const vehicleModel = normalizeText(draft.vehicleModel);
  const vehicleType = normalizeVehicleType(normalizeText(draft.vehicleType));
  const scale = normalizeText(draft.scale);
  const color = normalizeText(draft.color);
  const modelManufacturer = normalizeText(draft.modelManufacturer);
  const sku = normalizeText(draft.sku);
  const seoCheck = createSeoCheck(draft);
  const collisionCheck = createCollisionCheck({
    category,
    slug: normalizedSlug,
    existingCatalogProducts,
  });
  const slugCheck = createSlugCheck(draft, collisionCheck);
  const canonicalPath =
    category && normalizedSlug ? `/modeli/${category}/${normalizedSlug}` : null;

  const proposal: ProductPublishProposal = {
    sourceDraftId: draft.id,
    sourceCandidateId: draft.sourceCandidateId,
    sourceRowId: draft.sourceRowId,
    sourceBatchId: draft.sourceBatchId,
    productFamily,
    productType,
    category,
    pathTarget: category ? `/modeli/${category}` : null,
    canonicalPath,
    slug: normalizedSlug,
    originalSlug,
    title,
    description: title,
    sku,
    originalSupplierSku: normalizeText(draft.originalSupplierSku),
    modelManufacturer,
    vehicleBrand,
    vehicleModel,
    vehicleType,
    scale,
    year: draft.year,
    color,
    price,
    currency,
    seoTitle: seoCheck.seoTitle,
    seoDescription: seoCheck.seoDescription,
    status: "active",
    availability: "inquiry",
    rawDraftSnapshot: draft,
  };

  const issues = createValidationIssues({
    draft,
    productFamily,
    productType,
    rawProductFamily,
    rawProductType,
    category,
    title,
    scale,
    vehicleBrand,
    vehicleModel,
    sku,
    modelManufacturer,
    price,
    rawPrice,
    currency,
    rawCurrency,
    color,
    year: draft.year,
    slugCheck,
    seoCheck,
    collisionCheck,
  });
  const blockingIssues = issues.filter(
    (validationIssue) => validationIssue.severity === "blocking",
  );
  const warnings = issues.filter(
    (validationIssue) => validationIssue.severity === "warning",
  );

  return {
    proposal,
    slugCheck,
    seoCheck,
    collisionCheck,
    issues,
    blockingIssues,
    warnings,
    canPublish: blockingIssues.length === 0,
  };
}
