import type { ModelCategorySlug } from "@/content/models";
import {
  getAllCatalogProducts,
  getCatalogFilterOptions,
} from "@/lib/catalog/products";
import type {
  CatalogBuildableModelProduct,
  CatalogCurrencyCode,
  CatalogDiecastModelProduct,
  CatalogFilterOptions,
  CatalogMoney,
  CatalogProduct,
  CatalogProductBase,
} from "@/lib/catalog/types";
import {
  CATALOG_AVAILABILITY_STATUSES,
  PRODUCT_FAMILIES,
  PRODUCT_TYPES,
  VEHICLE_TYPES,
  type CatalogAvailabilityStatus,
  type CatalogProductType,
  type ProductFamily,
  type VehicleType,
} from "@/lib/catalog/taxonomy";
import {
  getPublishedModelProducts,
  type PublishedModelProductRecord,
} from "@/lib/owner/published-model-products";

export type MergedCatalogDiagnosticCode =
  | "overlay_query_failed"
  | "overlay_invalid_payload"
  | "overlay_slug_collision";

export interface MergedCatalogDiagnostic {
  code: MergedCatalogDiagnosticCode;
  overlayId: string | null;
  sourceDraftId: string | null;
  category: ModelCategorySlug | null;
  slug: string | null;
  message: string;
}

export interface MergedCatalogProductsResult {
  products: readonly CatalogProduct[];
  diagnostics: readonly MergedCatalogDiagnostic[];
}

export type MergedCatalogOverlayDecisionKind =
  | "included"
  | "skipped"
  | "ignored";

export interface MergedCatalogOverlayDecision {
  overlayId: string;
  sourceDraftId: string;
  title: string | null;
  slug: string | null;
  category: ModelCategorySlug | null;
  productFamily: string | null;
  publicStatus: PublishedModelProductRecord["publicStatus"];
  decision: MergedCatalogOverlayDecisionKind;
  reason: string;
  diagnosticCode: MergedCatalogDiagnosticCode | null;
}

export interface MergedCatalogDiagnosticsReport
  extends MergedCatalogProductsResult {
  fileBackedProductCount: number;
  activeOverlayIncludedCount: number;
  draftOverlayIgnoredCount: number;
  archivedOverlayIgnoredCount: number;
  mergedProductCount: number;
  skippedSlugCollisionCount: number;
  overlayQueryFailed: boolean;
  overlayDecisions: readonly MergedCatalogOverlayDecision[];
}

const SUPPORTED_CURRENCIES = ["RSD", "EUR", "USD"] as const;

function normalizeSlug(value: string | string[] | null | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function hasKnownValue<T extends readonly string[]>(
  values: T,
  value: string | null,
): value is T[number] {
  return value !== null && values.some((item) => item === value);
}

function text(value: string | null) {
  return value?.trim() || null;
}

function getCategory(value: string | null): ModelCategorySlug | null {
  return value === "metalni" || value === "sklapanje" ? value : null;
}

function getProductFamily(value: string | null): ProductFamily | null {
  return hasKnownValue(PRODUCT_FAMILIES, value) ? value : null;
}

function getProductType(value: string | null): CatalogProductType | null {
  return hasKnownValue(PRODUCT_TYPES, value) ? value : null;
}

function getVehicleType(value: string | null): VehicleType {
  return hasKnownValue(VEHICLE_TYPES, value) ? value : "car";
}

function getAvailability(
  value: string | null,
): CatalogAvailabilityStatus {
  return hasKnownValue(CATALOG_AVAILABILITY_STATUSES, value)
    ? value
    : "inquiry";
}

function getCurrency(value: string | null): CatalogCurrencyCode {
  const normalized = value?.trim().toUpperCase() ?? null;
  return hasKnownValue(SUPPORTED_CURRENCIES, normalized) ? normalized : "RSD";
}

function getPrice(
  amount: number | null,
  currency: CatalogCurrencyCode,
): CatalogMoney | null {
  return typeof amount === "number" && Number.isFinite(amount)
    ? { amount, currency }
    : null;
}

function legacyAvailability(
  availability: CatalogAvailabilityStatus,
): "available" | "inquiry" | "sold-out" {
  switch (availability) {
    case "available":
      return "available";
    case "sold_out":
    case "unavailable":
      return "sold-out";
    case "inquiry":
    case "preorder":
      return "inquiry";
  }
}

function collisionKey(category: ModelCategorySlug, slug: string) {
  return `${category}:${slug}`;
}

function getTextFromRecord(record: unknown, key: string) {
  if (typeof record !== "object" || record === null || Array.isArray(record)) {
    return null;
  }

  const value = (record as Record<string, unknown>)[key];
  if (typeof value === "string") return text(value);
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}

function invalidOverlayDiagnostic(
  overlay: PublishedModelProductRecord,
  message: string,
): MergedCatalogDiagnostic {
  return {
    code: "overlay_invalid_payload",
    overlayId: overlay.id,
    sourceDraftId: overlay.sourceDraftId,
    category: getCategory(overlay.category),
    slug: text(overlay.slug),
    message,
  };
}

function getOverlayBaseFields(
  overlay: PublishedModelProductRecord,
  input: {
    category: ModelCategorySlug;
    productFamily: ProductFamily;
    productType: CatalogProductType;
    title: string;
    slug: string;
    scale: string;
    vehicleBrand: string;
    vehicleModel: string;
    modelManufacturer: string;
  },
): Omit<
  CatalogProductBase,
  "productFamily" | "productType" | "modelManufacturer"
> {
  const availability = getAvailability(overlay.availability);
  const currency = getCurrency(overlay.currency);
  const description =
    getTextFromRecord(overlay.publicPayload, "description") ?? input.title;

  return {
    id: `overlay:${overlay.id}`,
    title: input.title,
    slug: input.slug,
    handle: input.slug,
    description,
    status: "active",
    availability,
    price: getPrice(overlay.price, currency),
    compareAtPrice: null,
    costPrice: null,
    currency,
    sku: text(overlay.sku),
    originalSupplierSku: text(overlay.originalSupplierSku),
    supplierId: null,
    supplierUrl: null,
    supplierStatus: "not_connected",
    adminReviewRequired: false,
    createdAt: overlay.createdAt,
    updatedAt: overlay.updatedAt,
    vehicleType: getVehicleType(overlay.vehicleType),
    vehicleBrand: input.vehicleBrand,
    vehicleModel: input.vehicleModel,
    vehicleGeneration: null,
    vehicleYear: overlay.year,
    vehicleColor: text(overlay.color),
    vehicleThemes: [],
    vehicleSeries: null,
    isMovieVehicle: false,
    isRacingVehicle: false,
    isLimitedEdition: false,
    scale: input.scale,
    seoTitle: text(overlay.seoTitle),
    seoDescription: text(overlay.seoDescription),
    canonicalUrl: `/modeli/${input.category}/${input.slug}`,
    tags: [
      input.category,
      input.productFamily,
      input.productType,
      input.modelManufacturer,
      input.vehicleBrand,
      input.vehicleModel,
      input.scale,
    ].filter((tag): tag is string => Boolean(tag)),
    source: {
      source: "published_model_products",
      legacyCategory: input.category,
      legacyAvailability: legacyAvailability(availability),
      visualTone: "graphite",
      featured: false,
      overlayId: overlay.id,
      sourceDraftId: overlay.sourceDraftId,
      sourceCandidateId: overlay.sourceCandidateId,
      publicStatus: overlay.publicStatus,
    },
  };
}

function adaptOverlayToCatalogProduct(
  overlay: PublishedModelProductRecord,
): { product: CatalogProduct | null; diagnostic: MergedCatalogDiagnostic | null } {
  const category = getCategory(overlay.category);
  if (!category) {
    return {
      product: null,
      diagnostic: invalidOverlayDiagnostic(
        overlay,
        "Overlay category must be metalni or sklapanje.",
      ),
    };
  }

  const productFamily = getProductFamily(text(overlay.productFamily));
  const productType = getProductType(text(overlay.productType));
  const title = text(overlay.title);
  const slug = text(overlay.slug);
  const scale = text(overlay.scale);
  const vehicleBrand = text(overlay.vehicleBrand);
  const vehicleModel = text(overlay.vehicleModel);

  if (!productFamily || !productType || !title || !slug || !scale) {
    return {
      product: null,
      diagnostic: invalidOverlayDiagnostic(
        overlay,
        "Overlay is missing required catalog fields.",
      ),
    };
  }

  if (!vehicleBrand || !vehicleModel) {
    return {
      product: null,
      diagnostic: invalidOverlayDiagnostic(
        overlay,
        "Overlay is missing required vehicle brand or model.",
      ),
    };
  }

  if (
    (category === "metalni" &&
      (productFamily !== "diecast_model" || productType !== "diecast_car")) ||
    (category === "sklapanje" &&
      (productFamily !== "buildable_model" ||
        productType !== "buildable_car_kit"))
  ) {
    return {
      product: null,
      diagnostic: invalidOverlayDiagnostic(
        overlay,
        "Overlay category does not match product family and type.",
      ),
    };
  }

  const modelManufacturer =
    text(overlay.modelManufacturer) ?? "Nepoznat proizvođač";
  const baseFields = getOverlayBaseFields(overlay, {
    category,
    productFamily,
    productType,
    title,
    slug,
    scale,
    vehicleBrand,
    vehicleModel,
    modelManufacturer,
  });

  if (category === "metalni") {
    const product: CatalogDiecastModelProduct = {
      ...baseFields,
      productFamily: "diecast_model",
      productType: "diecast_car",
      modelManufacturer,
      diecast: {
        material: null,
        openingParts: null,
        hasRotatingWheels: null,
        hasSteerableWheels: null,
        packagingType: null,
        line: null,
        finishNote: null,
        collectorState: null,
        presentation: null,
      },
    };

    return { product, diagnostic: null };
  }

  const product: CatalogBuildableModelProduct = {
    ...baseFields,
    productFamily: "buildable_model",
    productType: "buildable_car_kit",
    modelManufacturer,
    buildable: {
      pieceCount: null,
      recommendedAge: null,
      difficulty: "other",
      difficultyLabel: null,
      assembledLengthCm: null,
      assembledWidthCm: null,
      assembledHeightCm: null,
      hasMovingParts: null,
      hasPullback: null,
      hasStickers: null,
      boxIncluded: null,
      compatibleWithLegoStyle: null,
      paintProfile: null,
      buildFocus: null,
    },
  };

  return { product, diagnostic: null };
}

async function getOverlayRecordsWithDiagnostics() {
  try {
    const overlays = await getPublishedModelProducts();
    return {
      overlays,
      diagnostics: [] as MergedCatalogDiagnostic[],
    };
  } catch (error) {
    return {
      overlays: [] as PublishedModelProductRecord[],
      diagnostics: [
        {
          code: "overlay_query_failed",
          overlayId: null,
          sourceDraftId: null,
          category: null,
          slug: null,
          message:
            error instanceof Error
              ? error.message
              : "Unable to query published model overlays.",
        },
      ] satisfies MergedCatalogDiagnostic[],
    };
  }
}

function getIgnoredOverlayReason(overlay: PublishedModelProductRecord) {
  if (overlay.publicStatus === "draft_overlay") {
    return "Ignored because draft_overlay records are not eligible for merged public reads.";
  }

  if (overlay.publicStatus === "archived") {
    return "Ignored because archived records are hidden from future public merge.";
  }

  return null;
}

export async function getMergedCatalogDiagnosticsReport(): Promise<MergedCatalogDiagnosticsReport> {
  const fileBackedProducts = [...getAllCatalogProducts()];
  const diagnostics: MergedCatalogDiagnostic[] = [];
  const seenKeys = new Set(
    fileBackedProducts.map((product) =>
      collisionKey(product.source.legacyCategory, product.slug),
    ),
  );

  const overlayResult = await getOverlayRecordsWithDiagnostics();
  diagnostics.push(...overlayResult.diagnostics);

  const overlayProducts: CatalogProduct[] = [];
  const overlayDecisions: MergedCatalogOverlayDecision[] = [];
  for (const overlay of overlayResult.overlays) {
    const ignoredReason = getIgnoredOverlayReason(overlay);
    if (ignoredReason) {
      overlayDecisions.push({
        overlayId: overlay.id,
        sourceDraftId: overlay.sourceDraftId,
        title: text(overlay.title),
        slug: text(overlay.slug),
        category: getCategory(overlay.category),
        productFamily: text(overlay.productFamily),
        publicStatus: overlay.publicStatus,
        decision: "ignored",
        reason: ignoredReason,
        diagnosticCode: null,
      });
      continue;
    }

    const adapted = adaptOverlayToCatalogProduct(overlay);
    if (adapted.diagnostic) {
      diagnostics.push(adapted.diagnostic);
      overlayDecisions.push({
        overlayId: overlay.id,
        sourceDraftId: overlay.sourceDraftId,
        title: text(overlay.title),
        slug: text(overlay.slug),
        category: getCategory(overlay.category),
        productFamily: text(overlay.productFamily),
        publicStatus: overlay.publicStatus,
        decision: "skipped",
        reason: adapted.diagnostic.message,
        diagnosticCode: adapted.diagnostic.code,
      });
      continue;
    }

    if (!adapted.product) continue;

    const key = collisionKey(
      adapted.product.source.legacyCategory,
      adapted.product.slug,
    );
    if (seenKeys.has(key)) {
      diagnostics.push({
        code: "overlay_slug_collision",
        overlayId: overlay.id,
        sourceDraftId: overlay.sourceDraftId,
        category: adapted.product.source.legacyCategory,
        slug: adapted.product.slug,
        message:
          "Overlay slug collides with an existing catalog product in the same category. File-backed product wins.",
      });
      overlayDecisions.push({
        overlayId: overlay.id,
        sourceDraftId: overlay.sourceDraftId,
        title: text(overlay.title),
        slug: adapted.product.slug,
        category: adapted.product.source.legacyCategory,
        productFamily: adapted.product.productFamily,
        publicStatus: overlay.publicStatus,
        decision: "skipped",
        reason:
          "Overlay slug collides with an existing catalog product in the same category. File-backed product wins.",
        diagnosticCode: "overlay_slug_collision",
      });
      continue;
    }

    seenKeys.add(key);
    overlayProducts.push(adapted.product);
    overlayDecisions.push({
      overlayId: overlay.id,
      sourceDraftId: overlay.sourceDraftId,
      title: adapted.product.title,
      slug: adapted.product.slug,
      category: adapted.product.source.legacyCategory,
      productFamily: adapted.product.productFamily,
      publicStatus: overlay.publicStatus,
      decision: "included",
      reason: "Active overlay would be included by the merged catalog helper.",
      diagnosticCode: null,
    });
  }

  const products = [...fileBackedProducts, ...overlayProducts];

  return {
    products,
    diagnostics,
    fileBackedProductCount: fileBackedProducts.length,
    activeOverlayIncludedCount: overlayDecisions.filter(
      (decision) => decision.decision === "included",
    ).length,
    draftOverlayIgnoredCount: overlayDecisions.filter(
      (decision) => decision.publicStatus === "draft_overlay",
    ).length,
    archivedOverlayIgnoredCount: overlayDecisions.filter(
      (decision) => decision.publicStatus === "archived",
    ).length,
    mergedProductCount: products.length,
    skippedSlugCollisionCount: diagnostics.filter(
      (diagnostic) => diagnostic.code === "overlay_slug_collision",
    ).length,
    overlayQueryFailed: diagnostics.some(
      (diagnostic) => diagnostic.code === "overlay_query_failed",
    ),
    overlayDecisions,
  };
}

export async function getMergedCatalogProductsWithDiagnostics(): Promise<MergedCatalogProductsResult> {
  const result = await getMergedCatalogDiagnosticsReport();
  return {
    products: result.products,
    diagnostics: result.diagnostics,
  };
}

export async function getMergedCatalogProducts(): Promise<
  readonly CatalogProduct[]
> {
  const result = await getMergedCatalogProductsWithDiagnostics();
  return result.products;
}

export async function getMergedCatalogProductsByFamily(
  productFamily: ProductFamily,
): Promise<readonly CatalogProduct[]> {
  const products = await getMergedCatalogProducts();
  return products.filter((product) => product.productFamily === productFamily);
}

export async function getMergedCatalogProductsByLegacyCategory(
  category: ModelCategorySlug,
): Promise<readonly CatalogProduct[]> {
  const products = await getMergedCatalogProducts();
  return products.filter((product) => product.source.legacyCategory === category);
}

export async function getMergedCatalogProductBySlug(
  slug: string | string[] | null | undefined,
): Promise<CatalogProduct | undefined> {
  const normalizedSlug = normalizeSlug(slug);
  if (!normalizedSlug) return undefined;

  const products = await getMergedCatalogProducts();
  return products.find((product) => product.slug === normalizedSlug);
}

export async function getMergedCatalogProductByLegacyCategoryAndSlug(
  category: ModelCategorySlug,
  slug: string | string[] | null | undefined,
): Promise<CatalogProduct | undefined> {
  const normalizedSlug = normalizeSlug(slug);
  if (!normalizedSlug) return undefined;

  const products = await getMergedCatalogProducts();
  return products.find(
    (product) =>
      product.source.legacyCategory === category &&
      product.slug === normalizedSlug,
  );
}

export async function getMergedCatalogFilterOptions(
  products?: readonly CatalogProduct[],
): Promise<CatalogFilterOptions> {
  return getCatalogFilterOptions(products ?? (await getMergedCatalogProducts()));
}
