import {
  MODEL_CATEGORIES,
  type KitModelProduct,
  type MetalModelProduct,
  type ModelCategorySlug,
  type ModelProduct,
} from "@/content/models";
import { adaptCatalogProductToModelProduct } from "@/lib/catalog/adapters";
import {
  getAllCatalogProducts,
  getCatalogProductByLegacyCategoryAndSlug,
  getCatalogProductsByLegacyCategory,
  getFeaturedCatalogProductsByLegacyCategory,
} from "@/lib/catalog/products";
import type { CatalogProduct } from "@/lib/catalog/types";
import { ensureOwnerSchema, getOwnerSql } from "./db";
import type {
  OwnerProductMetaRecord,
  ProductStatusOverrideRecord,
} from "./types";

type AvailabilityOverrideMap = Map<string, ProductStatusOverrideRecord>;
type ProductMetaMap = Map<string, OwnerProductMetaRecord>;

function toIsoString(value: unknown) {
  return value instanceof Date
    ? value.toISOString()
    : new Date(String(value)).toISOString();
}

function normalizeOverrideRow(
  row: Record<string, unknown>,
): ProductStatusOverrideRecord {
  return {
    productId: String(row.product_id),
    status: row.status as ProductStatusOverrideRecord["status"],
    note: typeof row.note === "string" ? row.note : null,
    updatedAt: toIsoString(row.updated_at),
  };
}

function normalizeProductMetaRow(
  row: Record<string, unknown>,
): OwnerProductMetaRecord {
  return {
    productId: String(row.product_id),
    stockNote: typeof row.stock_note === "string" ? row.stock_note : null,
    incomingNote:
      typeof row.incoming_note === "string" ? row.incoming_note : null,
    ownerNote: typeof row.owner_note === "string" ? row.owner_note : null,
    updatedAt: toIsoString(row.updated_at),
  };
}

async function getAvailabilityOverrideMap(): Promise<AvailabilityOverrideMap> {
  const sql = getOwnerSql();
  if (!sql) {
    return new Map();
  }

  try {
    await ensureOwnerSchema();
    const rows = await sql`
      select product_id, status, note, updated_at
      from product_status_overrides
    `;

    return new Map(
      rows.map((row) => {
        const normalized = normalizeOverrideRow(row);
        return [normalized.productId, normalized] as const;
      }),
    );
  } catch {
    return new Map();
  }
}

async function getOwnerProductMetaMap(): Promise<ProductMetaMap> {
  const sql = getOwnerSql();
  if (!sql) {
    return new Map();
  }

  try {
    await ensureOwnerSchema();
    const rows = await sql`
      select product_id, stock_note, incoming_note, owner_note, updated_at
      from owner_product_meta
    `;

    return new Map(
      rows.map((row) => {
        const normalized = normalizeProductMetaRow(row);
        return [normalized.productId, normalized] as const;
      }),
    );
  } catch {
    return new Map();
  }
}

function applyOverride(
  product: ModelProduct,
  overrides: AvailabilityOverrideMap,
): ModelProduct {
  const override = overrides.get(product.id);
  if (!override) {
    return product;
  }

  return {
    ...product,
    availability: override.status,
  };
}

export function getModelByCategoryAndSlugFromCatalog(
  category: "metalni",
  slug: string,
): MetalModelProduct | undefined;
export function getModelByCategoryAndSlugFromCatalog(
  category: "sklapanje",
  slug: string,
): KitModelProduct | undefined;
export function getModelByCategoryAndSlugFromCatalog(
  category: ModelCategorySlug,
  slug: string,
): ModelProduct | undefined;
export function getModelByCategoryAndSlugFromCatalog(
  category: ModelCategorySlug,
  slug: string,
): ModelProduct | undefined {
  const product = getCatalogProductByLegacyCategoryAndSlug(category, slug);
  return product ? adaptCatalogProductToModelProduct(product) : undefined;
}

export async function getResolvedModelsForCatalogProducts(
  products: readonly CatalogProduct[],
) {
  const overrides = await getAvailabilityOverrideMap();
  return products.map((product) =>
    applyOverride(adaptCatalogProductToModelProduct(product), overrides),
  );
}

export async function getResolvedModelsByCategory(category: ModelCategorySlug) {
  return getResolvedModelsForCatalogProducts(
    getCatalogProductsByLegacyCategory(category),
  );
}

export async function getResolvedFeaturedModelsByCategory(
  category: ModelCategorySlug,
) {
  return getResolvedModelsForCatalogProducts(
    getFeaturedCatalogProductsByLegacyCategory(category),
  );
}

export async function getResolvedModelByCategoryAndSlug(
  category: ModelCategorySlug,
  slug: string,
) {
  const product = getModelByCategoryAndSlugFromCatalog(category, slug);
  if (!product) return undefined;

  const overrides = await getAvailabilityOverrideMap();
  return applyOverride(product, overrides);
}

export interface OwnerProductRow {
  id: string;
  name: string;
  slug: string;
  category: ModelCategorySlug;
  categoryLabel: string;
  contentStatus: ModelProduct["availability"];
  activeStatus: ModelProduct["availability"];
  stockNote: string | null;
  incomingNote: string | null;
  ownerNote: string | null;
  updatedAt: string | null;
}

function getLatestOwnerTimestamp(...values: Array<string | null | undefined>) {
  return values.reduce<string | null>((latest, value) => {
    if (!value) return latest;
    if (!latest) return value;
    return new Date(value).getTime() > new Date(latest).getTime() ? value : latest;
  }, null);
}

export async function getOwnerProductRows(): Promise<OwnerProductRow[]> {
  const [overrides, productMeta] = await Promise.all([
    getAvailabilityOverrideMap(),
    getOwnerProductMetaMap(),
  ]);

  return getAllCatalogProducts()
    .map((catalogProduct) => {
      const product = adaptCatalogProductToModelProduct(catalogProduct);
      const override = overrides.get(product.id);
      const meta = productMeta.get(product.id);

      return {
        id: product.id,
        name: product.name,
        slug: product.slug,
        category: product.category,
        categoryLabel: MODEL_CATEGORIES[product.category].label,
        contentStatus: product.availability,
        activeStatus: override?.status ?? product.availability,
        stockNote: meta?.stockNote ?? null,
        incomingNote: meta?.incomingNote ?? null,
        ownerNote: meta?.ownerNote ?? null,
        updatedAt: getLatestOwnerTimestamp(override?.updatedAt, meta?.updatedAt),
      };
    })
    .sort((left, right) => left.name.localeCompare(right.name, "sr"));
}
