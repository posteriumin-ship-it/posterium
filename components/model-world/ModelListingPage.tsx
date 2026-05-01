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
import { getResolvedModelsForCatalogProducts } from "@/lib/owner/products";
import { cn } from "@/lib/utils/cn";
import { ProductCard } from "./ProductCard";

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
  const otherCategory =
    category === "metalni" ? MODEL_CATEGORIES.sklapanje : MODEL_CATEGORIES.metalni;

  return (
    <main className="min-h-screen bg-carbon text-ivory">
      <TrackedPageView surface={`model-listing:${category}`} />
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0",
            category === "metalni"
              ? "bg-[radial-gradient(circle_at_top_left,rgb(255_255_255_/_0.05),transparent_26%),linear-gradient(180deg,#101216_0%,#14181e_54%,#0f1013_100%)]"
              : "bg-[radial-gradient(circle_at_80%_18%,rgb(255_222_182_/_0.06),transparent_26%),linear-gradient(180deg,#141414_0%,#191714_54%,#0f1013_100%)]",
          )}
        />
        <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1.15fr)_360px] xl:gap-12">
            <div className="max-w-[780px]">
              <p className="caption text-ivory/48">{definition.heroEyebrow}</p>
              <h1 className="font-serif display mt-5 text-[clamp(40px,6vw,82px)] text-ivory">
                {definition.heroTitle}
              </h1>
              <p className="mt-8 max-w-[62ch] font-serif text-[18px] leading-[1.62] text-ivory/78">
                {definition.heroBody}
              </p>
            </div>

            <aside
              className={cn(
                "self-start rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-7 md:p-8",
                "shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)]",
              )}
            >
              <p className="caption text-ivory/46">Kako čitaš kolekciju</p>
              <dl className="mt-6 space-y-5">
                <ListingMeta
                  label={definition.audienceLabel}
                  value={definition.audienceValue}
                />
                <ListingMeta
                  label={definition.focusLabel}
                  value={definition.focusValue}
                />
                <ListingMeta
                  label="U ovoj fazi"
                  value={`${products.length} ručno upisanih komada i čist listing bez filter buke.`}
                />
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-ivory/10 bg-carbon-soft/55">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-5 md:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-3">
              {MODEL_CATEGORY_ORDER.map((slug) => {
                const item = MODEL_CATEGORIES[slug];
                const active = slug === category;

                return (
                  <Link
                    key={slug}
                    href={item.href}
                    className={cn(
                      "inline-flex min-h-10 items-center rounded-full px-4",
                      "caption text-[11px] tracking-[0.22em]",
                      "transition-[transform,background-color,border-color,color] duration-[var(--duration-short)]",
                      "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
                      active
                        ? "bg-ivory text-carbon"
                        : "border border-ivory/14 bg-ivory/0 text-ivory hover:border-ivory/24 hover:bg-ivory/[0.04]",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/44">
              {products.length} komada · ručno kurirana lista
            </p>
          </div>
        </div>
      </section>

      <CatalogFilterStrip
        category={category}
        searchParams={searchParams}
        filters={filters}
        activeFilterCount={activeFilterCount}
        totalCount={catalogProducts.length}
        filteredCount={products.length}
        options={filterOptions}
      />

      <section className="relative">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-18">
          {products.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-7 md:p-8">
              <p className="caption text-ivory/46">Nema rezultata</p>
              <h2 className="mt-4 font-serif text-[30px] leading-[1.08] text-ivory">
                Nema modela za izabrane filtere.
              </h2>
              <p className="mt-4 max-w-[58ch] font-serif text-[16px] leading-[1.62] text-ivory/72">
                Probaj širi izbor ili resetuj filtere da se vrati cela
                kategorija.
              </p>
              <Link
                href={definition.href}
                className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full border border-ivory/14 px-5 text-ivory transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/24 hover:bg-ivory/[0.04]"
              >
                <span className="caption text-[12px] tracking-[0.22em]">
                  Resetuj filtere
                </span>
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="relative border-t border-ivory/10 bg-[linear-gradient(180deg,#13161b_0%,#0f1013_100%)]">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-12">
            <div>
              <p className="caption text-ivory/48">Posterium standard</p>
              <h2 className="font-serif display mt-4 text-[clamp(34px,5vw,62px)] text-ivory">
                {definition.footerTitle}
              </h2>
              <p className="mt-6 max-w-[62ch] font-serif text-[17px] leading-[1.62] text-ivory/76">
                {definition.footerBody}
              </p>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {definition.standards.map((item) => (
                  <article
                    key={item.label}
                    className="rounded-[3px] border border-ivory/10 bg-carbon-soft/86 p-5"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/44">
                      {item.label}
                    </p>
                    <p className="mt-3 font-serif text-[15px] leading-[1.58] text-ivory/76">
                      {item.value}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <aside
              className={cn(
                "self-start rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-7 md:p-8",
                "shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)]",
              )}
            >
              <p className="caption text-ivory/46">Drugi pravac</p>
              <h3 className="mt-4 font-serif text-[30px] leading-[1.08] text-ivory">
                {otherCategory.label}
              </h3>
              <p className="mt-4 font-serif text-[16px] leading-[1.62] text-ivory/74">
                {otherCategory.entryBody}
              </p>
              <Link
                href={otherCategory.href}
                className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-ivory/14 px-5 text-ivory transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/24 hover:bg-ivory/[0.04]"
              >
                <span className="caption text-[12px] tracking-[0.22em]">
                  {otherCategory.ctaLabel}
                </span>
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  →
                </span>
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

interface FilterChipOption {
  value: string;
  label: string;
}

function CatalogFilterStrip({
  category,
  searchParams,
  filters,
  activeFilterCount,
  totalCount,
  filteredCount,
  options,
}: {
  category: ModelCategorySlug;
  searchParams: CatalogFilterSearchParams | undefined;
  filters: ReturnType<typeof parseCatalogProductFilters>;
  activeFilterCount: number;
  totalCount: number;
  filteredCount: number;
  options: ReturnType<typeof getCatalogFilterOptions>;
}) {
  const groups =
    category === "metalni"
      ? [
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
        ]
      : [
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
        ];

  const visibleGroups = groups.filter((group) => {
    const activeValues = getActiveFilterValues(filters, group.paramKey);
    return group.options.length > 1 || activeValues.length > 0;
  });

  if (visibleGroups.length === 0) return null;

  return (
    <section className="border-b border-ivory/10 bg-carbon-soft/35">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-6 md:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="caption text-ivory/46">Filteri</p>
            <p className="mt-2 font-serif text-[15px] leading-[1.5] text-ivory/64">
              {activeFilterCount > 0
                ? `${filteredCount} od ${totalCount} modela u izboru`
                : `${totalCount} modela u kategoriji`}
            </p>
          </div>

          {activeFilterCount > 0 && (
            <Link
              href={MODEL_CATEGORIES[category].href}
              className="inline-flex min-h-10 w-fit items-center rounded-full border border-ivory/14 px-4 text-ivory transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/24 hover:bg-ivory/[0.04]"
            >
              <span className="caption text-[11px] tracking-[0.22em]">
                Resetuj filtere
              </span>
            </Link>
          )}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {visibleGroups.map((group) => (
            <FilterGroup
              key={group.paramKey}
              category={category}
              searchParams={searchParams}
              filters={filters}
              paramKey={group.paramKey}
              label={group.label}
              options={group.options}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function createFilterGroup(
  paramKey: CatalogFilterParamKey,
  label: string,
  options: readonly FilterChipOption[],
) {
  return {
    paramKey,
    label,
    options,
  };
}

function FilterGroup({
  category,
  searchParams,
  filters,
  paramKey,
  label,
  options,
}: {
  category: ModelCategorySlug;
  searchParams: CatalogFilterSearchParams | undefined;
  filters: ReturnType<typeof parseCatalogProductFilters>;
  paramKey: CatalogFilterParamKey;
  label: string;
  options: readonly FilterChipOption[];
}) {
  const activeValues = getActiveFilterValues(filters, paramKey);

  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
        {label}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const active = activeValues.includes(option.value);

          return (
            <Link
              key={option.value}
              href={buildFilterHref({
                category,
                searchParams,
                paramKey,
                value: option.value,
                active,
              })}
              aria-current={active ? "true" : undefined}
              className={cn(
                "inline-flex min-h-9 items-center rounded-full border px-3",
                "font-mono text-[10px] uppercase tracking-[0.14em]",
                "transition-[transform,background-color,border-color,color] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
                active
                  ? "border-ivory bg-ivory text-carbon"
                  : "border-ivory/12 bg-carbon/30 text-ivory/66 hover:border-ivory/24 hover:bg-ivory/[0.04] hover:text-ivory",
              )}
            >
              {option.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function getActiveFilterValues(
  filters: ReturnType<typeof parseCatalogProductFilters>,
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

function ListingMeta({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border-t border-ivory/10 pt-5 first:border-t-0 first:pt-0">
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
        {label}
      </dt>
      <dd className="mt-2 font-serif text-[17px] leading-[1.5] text-ivory/78">
        {value}
      </dd>
    </div>
  );
}
