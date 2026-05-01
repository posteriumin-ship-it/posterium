import type { CatalogProduct } from "@/lib/catalog/types";
import { normalizeImportedSupplierProduct } from "./normalize";
import type {
  ImportedSupplierProduct,
  NormalizedSupplierProduct,
  SupplierChange,
  SupplierChangeField,
  SupplierChangeType,
  SupplierProductMatch,
  SupplierReviewStatus,
} from "./types";

function normalizeSupplierProductInput(
  supplierProduct: ImportedSupplierProduct | NormalizedSupplierProduct,
) {
  return "normalizedTitle" in supplierProduct
    ? supplierProduct
    : normalizeImportedSupplierProduct(supplierProduct);
}

function slugifyChangePart(value: string | null | undefined) {
  return (
    value
      ?.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "unknown"
  );
}

function createChangeId(input: {
  type: SupplierChangeType;
  supplierProduct: NormalizedSupplierProduct;
  catalogProductId: string | null;
}) {
  return [
    "supplier-change",
    slugifyChangePart(input.supplierProduct.supplierId),
    slugifyChangePart(input.supplierProduct.importBatchId),
    input.type,
    slugifyChangePart(
      input.supplierProduct.supplierProductId ??
        input.supplierProduct.normalizedSku ??
        input.supplierProduct.normalizedTitle,
    ),
    slugifyChangePart(input.catalogProductId),
  ].join(":");
}

export function createSupplierChange(input: {
  type: SupplierChangeType;
  supplierProduct: ImportedSupplierProduct | NormalizedSupplierProduct;
  match?: SupplierProductMatch | null;
  catalogProductId?: string | null;
  status?: SupplierReviewStatus;
  title: string;
  summary: string;
  fields?: readonly SupplierChangeField[];
}): SupplierChange {
  const supplierProduct = normalizeSupplierProductInput(input.supplierProduct);
  const catalogProductId =
    input.catalogProductId ?? input.match?.catalogProductId ?? null;

  return {
    id: createChangeId({
      type: input.type,
      supplierProduct,
      catalogProductId,
    }),
    type: input.type,
    status: input.status ?? "pending",
    supplierId: supplierProduct.supplierId,
    importSourceId: supplierProduct.importSourceId,
    supplierProductId: supplierProduct.supplierProductId,
    catalogProductId,
    matchConfidence: input.match?.confidence ?? "manual_review_required",
    matchScore: input.match?.score ?? 0,
    title: input.title,
    summary: input.summary,
    fields: input.fields ?? [],
    supplierProduct,
    match: input.match ?? null,
    createdAt: null,
    reviewedAt: null,
    reviewedBy: null,
    adminNote: null,
  };
}

export function createSupplierChangesForMatch(
  match: SupplierProductMatch,
): readonly SupplierChange[] {
  if (!match.catalogProduct) {
    return [
      createSupplierChange({
        type: "new_product_found",
        supplierProduct: match.supplierProduct,
        match,
        title: "New supplier product found",
        summary:
          "Supplier product does not have a confident catalog match. Create a draft only after admin review.",
      }),
    ];
  }

  if (match.confidence === "manual_review_required") {
    return [
      createSupplierChange({
        type: "manual_review_required",
        supplierProduct: match.supplierProduct,
        match,
        title: "Manual product match review required",
        summary:
          "Supplier product could not be matched safely enough for an automatic mapping.",
        fields: match.comparedFields
          .filter((field) => field.status === "mismatched")
          .map((field) => ({
            field: field.field,
            currentValue: field.catalogValue,
            incomingValue: field.supplierValue,
          })),
      }),
    ];
  }

  if (match.confidence === "low") {
    return [
      createSupplierChange({
        type: "possible_mismatch",
        supplierProduct: match.supplierProduct,
        match,
        title: "Possible supplier/catalog mismatch",
        summary:
          "Supplier product has a weak catalog match and should be checked before any update is considered.",
        fields: match.comparedFields
          .filter((field) => field.status === "mismatched")
          .map((field) => ({
            field: field.field,
            currentValue: field.catalogValue,
            incomingValue: field.supplierValue,
          })),
      }),
    ];
  }

  return [];
}

export function createMissingFromSupplierChange(input: {
  supplierId: string;
  catalogProduct: CatalogProduct;
  supplierProduct?: ImportedSupplierProduct | NormalizedSupplierProduct;
}): SupplierChange {
  const supplierProduct =
    input.supplierProduct ??
    normalizeImportedSupplierProduct({
      supplierId: input.supplierId,
      title: input.catalogProduct.title,
      sku: input.catalogProduct.sku,
      originalSku: input.catalogProduct.originalSupplierSku,
      modelManufacturer: input.catalogProduct.modelManufacturer,
      vehicleBrand: input.catalogProduct.vehicleBrand,
      vehicleModel: input.catalogProduct.vehicleModel,
      vehicleType: input.catalogProduct.vehicleType,
      productFamily: input.catalogProduct.productFamily,
      productType: input.catalogProduct.productType,
      scale: input.catalogProduct.scale,
      year: input.catalogProduct.vehicleYear,
      color: input.catalogProduct.vehicleColor,
      supplierUrl: input.catalogProduct.supplierUrl,
    });

  return createSupplierChange({
    type: "product_missing_from_supplier",
    supplierProduct,
    catalogProductId: input.catalogProduct.id,
    title: "Catalog product missing from supplier",
    summary:
      "Supplier source did not include this catalog product. Mark unavailable only after admin review.",
    fields: [
      {
        field: "supplierStatus",
        currentValue: input.catalogProduct.supplierStatus,
        incomingValue: "missing_from_supplier",
      },
      {
        field: "availability",
        currentValue: input.catalogProduct.availability,
        incomingValue: "unavailable",
      },
      {
        field: "adminReviewRequired",
        currentValue: input.catalogProduct.adminReviewRequired,
        incomingValue: true,
      },
    ],
  });
}
