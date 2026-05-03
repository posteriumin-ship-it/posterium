import Link from "next/link";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import {
  MODEL_CATEGORIES,
  MODEL_CATEGORY_ORDER,
  type ModelCategorySlug,
} from "@/content/models";
import {
  filterCatalogProducts,
  formatAvailabilityFilterLabel,
  formatDifficultyFilterLabel,
  formatStatusFilterLabel,
  formatThemeFilterLabel,
  formatVehicleTypeFilterLabel,
  getActiveCatalogFilterCount,
  getCatalogFilterValueSlug,
  parseCatalogProductFilters,
  type CatalogFilterParamKey,
  type CatalogFilterSearchParams,
} from "@/lib/catalog/filters";
import {
  getCatalogFilterOptions,
  getCatalogProductsByLegacyCategory,
} from "@/lib/catalog/products";
import type {
  CatalogBuildableModelProduct,
  CatalogFilterOptions,
  CatalogProduct,
} from "@/lib/catalog/types";
import { getResolvedModelsForCatalogProducts } from "@/lib/owner/products";
import { cn } from "@/lib/utils/cn";
import {
  ListingFilterControls,
  type ListingActiveFilterPill,
  type ListingFilterGroup,
} from "./ListingFilterControls";
import { ProductCard } from "./ProductCard";

type ParsedCatalogFilters = ReturnType<typeof parseCatalogProductFilters>;

interface FilterOptionSource {
  value: string;
  label: string;
  count?: number;
}

interface FilterGroupDefinition {
  paramKey: CatalogFilterParamKey;
  label: string;
  options: readonly FilterOptionSource[];
}

export async function ModelListingPage({
  category,
  searchParams,
}: {
  category: ModelCategorySlug;
  searchParams?: CatalogFilterSearchParams;
}) {
  const definition = MODEL_CATEGORIES[category];
  const catalogProducts = getCatalogProductsByLegacyCategory(category);
  const filters = parseCatalogProductFilters(searchParams);
  const activeFilterCount = getActiveCatalogFilterCount(filters);
  const filterOptions = getCatalogFilterOptions(catalogProducts);
  const filteredCatalogProducts = filterCatalogProducts(catalogProducts, filters);
  const products = await getResolvedModelsForCatalogProducts(filteredCatalogProducts);
  const totalCount = catalogProducts.length;
  const filterGroups = buildListingFilterGroups({
    category,
    products: catalogProducts,
    options: filterOptions,
    filters,
    searchParams,
  });
  const activePills = buildActiveFilterPills({
    category,
    groups: filterGroups.sourceGroups,
    filters,
    searchParams,
  });

  return (
    <main className="min-h-screen bg-graphite text-chalk">
      <TrackedPageView surface={`model-listing:${category}`} />

      <section
        className="border-b border-line"
        style={{
          background:
            category === "metalni"
              ? "radial-gradient(circle at 20% 30%, rgba(160,210,255,0.04) 0%, transparent 50%), var(--color-graphite-soft)"
              : "radial-gradient(circle at 80% 30%, rgba(255,205,140,0.04) 0%, transparent 50%), var(--color-graphite-soft)",
        }}
      >
        <div className="mx-auto max-w-[1360px] px-4 py-8 min-[901px]:px-8 min-[901px]:py-12">
          <nav className="mb-5 flex min-w-0 flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-chalk-dim">
            <Link href="/modeli" className="transition-colors duration-[180ms] hover:text-chalk">
              Modeli
            </Link>
            <span className="text-chalk-ghost">/</span>
            <span className="min-w-0 break-words text-chalk-mid">
              {definition.label}
            </span>
          </nav>

          <div className="grid gap-8 min-[901px]:grid-cols-[minmax(0,1fr)_auto] min-[901px]:items-end">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
                {definition.heroEyebrow}
              </p>
              <h1 className="mt-3 max-w-[780px] font-serif text-[clamp(28px,3.8vw,52px)] leading-[1.06] tracking-normal text-chalk">
                {definition.heroTitle}
              </h1>
              <p className="mt-4 max-w-[58ch] font-serif text-[15px] leading-[1.65] text-chalk-mid">
                {definition.heroBody}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 min-[901px]:flex-col min-[901px]:items-stretch">
              {MODEL_CATEGORY_ORDER.map((slug) => {
                const item = MODEL_CATEGORIES[slug];
                const active = slug === category;

                return (
                  <Link
                    key={slug}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-8 items-center justify-center rounded-[2px] border px-3",
                      "font-mono text-[9px] uppercase tracking-[0.15em]",
                      "transition-colors duration-[180ms]",
                      active
                        ? "border-steel/55 bg-steel-dim text-steel"
                        : "border-line bg-transparent text-chalk-dim hover:border-line-mid hover:text-chalk",
                    )}
                  >
                    {item.navLabel}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ListingFilterControls
        groups={filterGroups.renderGroups}
        activePills={activePills}
        activeFilterCount={activeFilterCount}
        totalCount={totalCount}
        filteredCount={products.length}
        resetHref={definition.href}
      >
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2 min-[760px]:gap-3.5 min-[1200px]:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="max-w-[480px] py-10">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-chalk-dim">
              Nema rezultata
            </p>
            <h2 className="mt-4 font-serif text-[28px] leading-[1.1] text-chalk">
              Nema modela za izabrane filtere.
            </h2>
            <p className="mt-4 font-serif text-[15px] leading-[1.65] text-chalk-mid">
              Probaj širi izbor ili resetuj filtere da se vrati cela kategorija.
            </p>
            <Link
              href={definition.href}
              className="mt-6 inline-flex min-h-10 items-center rounded-[2px] border border-line-mid px-4 font-mono text-[9px] uppercase tracking-[0.18em] text-chalk transition-colors duration-[180ms] hover:border-line-hi"
            >
              Resetuj filtere →
            </Link>
          </div>
        )}
      </ListingFilterControls>
    </main>
  );
}

function buildListingFilterGroups({
  category,
  products,
  options,
  filters,
  searchParams,
}: {
  category: ModelCategorySlug;
  products: readonly CatalogProduct[];
  options: CatalogFilterOptions;
  filters: ParsedCatalogFilters;
  searchParams: CatalogFilterSearchParams | undefined;
}) {
  const sourceGroups = getSourceFilterGroups(category, options, products)
    .map((group) => ({
      ...group,
      options: group.options.map((option) => ({
        ...option,
        count:
          option.count ??
          getFilterOptionCount(products, group.paramKey, option.value),
      })),
    }))
    .filter((group) => {
      const activeValues = getActiveFilterValues(filters, group.paramKey);
      return group.options.length > 1 || activeValues.length > 0;
    });

  const renderGroups: ListingFilterGroup[] = sourceGroups.map((group) => ({
    key: group.paramKey,
    label: group.label,
    options: group.options.map((option) => {
      const active = getActiveFilterValues(filters, group.paramKey).includes(
        option.value,
      );

      return {
        value: option.value,
        label: option.label,
        count: option.count,
        active,
        href: buildFilterHref({
          category,
          searchParams,
          paramKey: group.paramKey,
          value: option.value,
          active,
        }),
      };
    }),
  }));

  return { sourceGroups, renderGroups };
}

function getSourceFilterGroups(
  category: ModelCategorySlug,
  options: CatalogFilterOptions,
  products: readonly CatalogProduct[],
): readonly FilterGroupDefinition[] {
  if (category === "metalni") {
    return [
      createFilterGroup(
        "modelManufacturer",
        "Proizvođač modela",
        options.modelManufacturers.map((value) => ({
          value: getCatalogFilterValueSlug(value),
          label: value,
        })),
      ),
      createFilterGroup(
        "vehicleBrand",
        "Marka vozila",
        options.vehicleBrands.map((value) => ({
          value: getCatalogFilterValueSlug(value),
          label: value,
        })),
      ),
      createFilterGroup(
        "vehicleType",
        "Tip vozila",
        options.vehicleTypes.map((value) => ({
          value: getCatalogFilterValueSlug(value),
          label: formatVehicleTypeFilterLabel(value),
        })),
      ),
      createFilterGroup(
        "scale",
        "Skala",
        options.scales.map((value) => ({
          value: getCatalogFilterValueSlug(value),
          label: value,
        })),
      ),
      createFilterGroup(
        "theme",
        "Tema",
        options.themes.map((value) => ({
          value: getCatalogFilterValueSlug(value),
          label: formatThemeFilterLabel(value),
        })),
      ),
      createFilterGroup(
        "availability",
        "Dostupnost",
        options.availability.map((value) => ({
          value: getCatalogFilterValueSlug(value),
          label: formatAvailabilityFilterLabel(value),
        })),
      ),
      createFilterGroup(
        "status",
        "Status",
        options.statuses.map((value) => ({
          value: getCatalogFilterValueSlug(value),
          label: formatStatusFilterLabel(value),
        })),
      ),
    ];
  }

  return [
    createFilterGroup(
      "vehicleBrand",
      "Marka vozila",
      options.vehicleBrands.map((value) => ({
        value: getCatalogFilterValueSlug(value),
        label: value,
      })),
    ),
    createFilterGroup(
      "vehicleType",
      "Tip vozila",
      options.vehicleTypes.map((value) => ({
        value: getCatalogFilterValueSlug(value),
        label: formatVehicleTypeFilterLabel(value),
      })),
    ),
    createFilterGroup(
      "pieceCount",
      "Broj delova",
      options.pieceCountRanges.map((range) => ({
        value: range.value,
        label: range.label,
        count: range.count,
      })),
    ),
    createFilterGroup(
      "difficulty",
      "Težina",
      options.buildableDifficulties.map((value) => ({
        value: getCatalogFilterValueSlug(value),
        label: formatDifficultyFilterLabel(value),
      })),
    ),
    createFilterGroup(
      "availability",
      "Dostupnost",
      options.availability.map((value) => ({
        value: getCatalogFilterValueSlug(value),
        label: formatAvailabilityFilterLabel(value),
      })),
    ),
    createFilterGroup(
      "status",
      "Status",
      options.statuses.map((value) => ({
        value: getCatalogFilterValueSlug(value),
        label: formatStatusFilterLabel(value),
      })),
    ),
  ].filter((group) => {
    if (group.paramKey !== "pieceCount") return true;
    return products.some(isBuildableProduct);
  });
}

function createFilterGroup(
  paramKey: CatalogFilterParamKey,
  label: string,
  options: readonly FilterOptionSource[],
): FilterGroupDefinition {
  return {
    paramKey,
    label,
    options,
  };
}

function buildActiveFilterPills({
  category,
  groups,
  filters,
  searchParams,
}: {
  category: ModelCategorySlug;
  groups: readonly FilterGroupDefinition[];
  filters: ParsedCatalogFilters;
  searchParams: CatalogFilterSearchParams | undefined;
}): ListingActiveFilterPill[] {
  return groups.flatMap((group) => {
    const activeValues = getActiveFilterValues(filters, group.paramKey);

    return activeValues.flatMap((value) => {
      const option = group.options.find((item) => item.value === value);
      if (!option) return [];

      return [
        {
          key: `${group.paramKey}:${value}`,
          label: option.label,
          href: buildFilterHref({
            category,
            searchParams,
            paramKey: group.paramKey,
            value,
            active: true,
          }),
        },
      ];
    });
  });
}

function getActiveFilterValues(
  filters: ParsedCatalogFilters,
  paramKey: CatalogFilterParamKey,
) {
  if (paramKey === "pieceCount") {
    return filters.pieceCount ? [filters.pieceCount.value] : [];
  }

  return filters[paramKey];
}

function buildFilterHref({
  category,
  searchParams,
  paramKey,
  value,
  active,
}: {
  category: ModelCategorySlug;
  searchParams: CatalogFilterSearchParams | undefined;
  paramKey: CatalogFilterParamKey;
  value: string;
  active: boolean;
}) {
  const params = new URLSearchParams();

  for (const [key, paramValue] of Object.entries(searchParams ?? {})) {
    if (paramValue === undefined || key === paramKey) continue;

    if (Array.isArray(paramValue)) {
      for (const item of paramValue) {
        if (item) params.append(key, item);
      }
    } else if (paramValue) {
      params.set(key, paramValue);
    }
  }

  if (!active) {
    params.set(paramKey, value);
  }

  const query = params.toString();
  return `${MODEL_CATEGORIES[category].href}${query ? `?${query}` : ""}`;
}

function getFilterOptionCount(
  products: readonly CatalogProduct[],
  paramKey: CatalogFilterParamKey,
  value: string,
) {
  return products.filter((product) => productMatchesOption(product, paramKey, value))
    .length;
}

function productMatchesOption(
  product: CatalogProduct,
  paramKey: CatalogFilterParamKey,
  value: string,
) {
  switch (paramKey) {
    case "modelManufacturer":
      return slugMatches(product.modelManufacturer, value);
    case "vehicleBrand":
      return slugMatches(product.vehicleBrand, value);
    case "vehicleType":
      return slugMatches(product.vehicleType, value);
    case "scale":
      return slugMatches(product.scale, value);
    case "theme":
      return product.vehicleThemes.some((theme) => slugMatches(theme, value));
    case "availability":
      return slugMatches(product.availability, value);
    case "status":
      return slugMatches(product.status, value);
    case "difficulty":
      return isBuildableProduct(product)
        ? slugMatches(product.buildable.difficulty, value)
        : false;
    case "pieceCount":
      return isBuildableProduct(product)
        ? pieceCountMatches(value, product.buildable.pieceCount)
        : false;
  }
}

function slugMatches(value: string | null, filterValue: string) {
  return Boolean(value && getCatalogFilterValueSlug(value) === filterValue);
}

function isBuildableProduct(
  product: CatalogProduct,
): product is CatalogBuildableModelProduct {
  return product.productFamily === "buildable_model";
}

function pieceCountMatches(value: string, pieceCount: number | null) {
  if (pieceCount === null) return false;

  const match = value.match(/^(\d*)-(\d*)$/);
  if (!match) return false;

  const min = match[1] ? Number(match[1]) : null;
  const max = match[2] ? Number(match[2]) : null;

  return (min === null || pieceCount >= min) && (max === null || pieceCount <= max);
}
