import Link from "next/link";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import {
  MODEL_CATEGORIES,
  getAvailabilityContent,
  getModelInquiryHref,
  type ModelProduct,
} from "@/content/models";
import { getCatalogProductByLegacyCategoryAndSlug } from "@/lib/catalog/products";
import type {
  CatalogBuildableModelProduct,
  CatalogDiecastModelProduct,
  CatalogProduct,
} from "@/lib/catalog/types";
import { cn } from "@/lib/utils/cn";
import { ModelAvailabilityBadge } from "./ModelAvailabilityBadge";
import { ModelStage } from "./ModelStage";

interface ProductFact {
  label: string;
  value: string;
}

interface ProductNote {
  label: string;
  title: string;
  body: string;
}

export function ModelProductPage({ product }: { product: ModelProduct }) {
  const category = MODEL_CATEGORIES[product.category];
  const otherCategory =
    product.category === "metalni"
      ? MODEL_CATEGORIES.sklapanje
      : MODEL_CATEGORIES.metalni;
  const catalogProduct = getCatalogProductByLegacyCategoryAndSlug(
    product.category,
    product.slug,
  );
  const availability = getAvailabilityContent(product.availability);
  const facts = getProductFacts(product, catalogProduct);
  const keyFacts = getKeyFacts(product, catalogProduct);
  const notes = getDetailNotes(product, catalogProduct);

  return (
    <main className="min-h-screen bg-graphite text-chalk">
      <TrackedPageView
        eventName="product_view"
        surface="model-product"
        productId={product.id}
        productSlug={product.slug}
      />

      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0",
            product.category === "metalni"
              ? "bg-[radial-gradient(circle_at_18%_18%,rgb(125_164_178_/_0.12),transparent_28%),linear-gradient(180deg,#0b0e12_0%,#111419_58%,#0b0e12_100%)]"
              : "bg-[radial-gradient(circle_at_78%_20%,rgb(207_164_105_/_0.1),transparent_28%),linear-gradient(180deg,#0b0e12_0%,#12151a_58%,#0b0e12_100%)]",
          )}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.018] [background-image:linear-gradient(rgb(255_255_255)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255)_1px,transparent_1px)] [background-size:72px_72px]"
        />

        <div className="relative mx-auto max-w-[var(--container-page)] px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:py-12">
          <div className="flex flex-col gap-4 border-b border-line pb-4 md:flex-row md:items-center md:justify-between">
            <nav className="flex min-w-0 flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-chalk-dim">
              <Link
                href="/modeli"
                className="transition-colors duration-[120ms] hover:text-chalk"
              >
                Modeli
              </Link>
              <span aria-hidden="true" className="text-chalk-ghost">
                /
              </span>
              <Link
                href={category.href}
                className="transition-colors duration-[120ms] hover:text-chalk"
              >
                {category.navLabel}
              </Link>
              <span aria-hidden="true" className="text-chalk-ghost">
                /
              </span>
              <span className="min-w-0 break-words text-chalk-mid">
                {product.name}
              </span>
            </nav>

            <Link
              href={category.href}
              className="inline-flex max-w-full items-center gap-2 rounded-[2px] border border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-chalk-dim transition-colors duration-[120ms] hover:border-line-mid hover:bg-steel-glow hover:text-chalk"
            >
              <span aria-hidden="true">←</span>
              <span className="min-w-0 break-words">
                Nazad na {category.navLabel.toLowerCase()}
              </span>
            </Link>
          </div>

          <div className="grid gap-8 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,420px)] lg:gap-10 xl:gap-14">
            <div className="min-w-0">
              <ModelStage
                product={product}
                className="aspect-[16/11] border-line bg-graphite-soft shadow-[0_32px_82px_-54px_rgb(0_0_0_/_0.85)]"
                scaleClassName="bottom-4 right-4 rounded-[2px] border border-line bg-graphite/75 px-3 py-1.5 text-[10px] text-chalk-mid backdrop-blur-sm"
              />

              <div className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
                {getGallerySignals(product).map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[2px] border border-line bg-graphite-soft/72 px-3 py-2"
                  >
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-chalk-dim">
                      {item.label}
                    </p>
                    <p className="mt-1 break-words font-serif text-[13px] leading-tight text-chalk-mid">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-[84px]">
              <ModelAvailabilityBadge availability={product.availability} />
              <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-steel">
                {getHeroMetaLine(product, catalogProduct)}
              </p>
              <h1 className="mt-4 break-words font-serif text-[34px] leading-[1.03] tracking-normal text-chalk sm:text-[48px] lg:text-[52px]">
                {product.name}
              </h1>
              <p className="mt-5 font-serif text-[16px] leading-[1.68] tracking-normal text-chalk-mid">
                {product.story}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                {keyFacts.map((fact) => (
                  <FactTile key={fact.label} fact={fact} compact />
                ))}
              </div>

              <div className="mt-7 rounded-[3px] border border-line-mid bg-graphite-mid/84 p-5 shadow-[0_24px_60px_-30px_rgb(0_0_0_/_0.55)]">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
                  {availability.label}
                </p>
                <h2 className="mt-3 font-serif text-[24px] leading-[1.12] tracking-normal text-chalk">
                  {availability.panelTitle}
                </h2>
                <p className="mt-3 font-serif text-[15px] leading-[1.62] tracking-normal text-chalk-mid">
                  {availability.panelBody}
                </p>

                <div className="mt-6 flex flex-col gap-2">
                  <Link
                    href={getModelInquiryHref(product)}
                    className="inline-flex min-h-11 items-center justify-center rounded-[2px] bg-chalk px-3 text-center text-graphite transition-[background-color,transform] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-steel"
                  >
                    <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em]">
                      {availability.ctaLabel}
                    </span>
                    <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                      →
                    </span>
                  </Link>
                  <Link
                    href={category.href}
                    className="inline-flex min-h-10 items-center justify-center rounded-[2px] border border-line px-4 text-chalk-dim transition-colors duration-[120ms] hover:border-line-mid hover:bg-steel-glow hover:text-chalk"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
                      Nazad na listu
                    </span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-graphite-soft">
        <div className="mx-auto max-w-[var(--container-page)] px-4 py-12 sm:px-6 md:px-8 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
                {product.category === "metalni"
                  ? "Specifikacije modela"
                  : "Specifikacije kita"}
              </p>
              <h2 className="mt-4 font-serif text-[32px] leading-[1.08] tracking-normal text-chalk sm:text-[38px]">
                Brzi pregled bez viška kataloškog šuma.
              </h2>
              <p className="mt-4 font-serif text-[15px] leading-[1.68] tracking-normal text-chalk-mid">
                Specifikacije su grupisane tako da brzo vidiš ono što je
                bitno, bez pretvaranja stranice u suvu tabelu.
              </p>
            </div>

            <div className="grid gap-2 min-[520px]:grid-cols-2 xl:grid-cols-4">
              {facts.map((fact) => (
                <FactTile key={fact.label} fact={fact} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-graphite">
        <div className="mx-auto max-w-[var(--container-page)] px-4 py-12 sm:px-6 md:px-8 md:py-16">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-10">
            <article className="rounded-[3px] border border-line bg-graphite-soft/86 p-6 md:p-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
                {product.category === "metalni" ? "Opis modela" : "Opis kita"}
              </p>
              <h2 className="mt-4 font-serif text-[30px] leading-[1.1] tracking-normal text-chalk sm:text-[36px]">
                {product.category === "metalni"
                  ? "Collector kontekst."
                  : "Build kontekst."}
              </h2>
              <div className="mt-6 space-y-4 font-serif text-[16px] leading-[1.7] tracking-normal text-chalk-mid">
                {getDescriptionParagraphs(product, catalogProduct).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>

            <div className="grid gap-3">
              {notes.map((note) => (
                <article
                  key={note.label}
                  className="rounded-[3px] border border-line bg-graphite-soft/86 p-5"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-chalk-dim">
                    {note.label}
                  </p>
                  <h3 className="mt-3 font-serif text-[22px] leading-[1.12] tracking-normal text-chalk">
                    {note.title}
                  </h3>
                  <p className="mt-3 font-serif text-[15px] leading-[1.62] tracking-normal text-chalk-mid">
                    {note.body}
                  </p>
                </article>
              ))}

              <article className="rounded-[3px] border border-line-mid bg-steel-glow p-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
                  Sledeći korak
                </p>
                <h3 className="mt-3 font-serif text-[22px] leading-[1.12] tracking-normal text-chalk">
                  Upit ostaje ručan i vezan za ovaj model.
                </h3>
                <p className="mt-3 font-serif text-[15px] leading-[1.62] tracking-normal text-chalk-mid">
                  Status prati ručno zabeleženu dostupnost i vodi ka jasnom
                  upitu za baš ovaj model.
                </p>
                <Link
                  href={getModelInquiryHref(product)}
                  className="mt-5 inline-flex w-full items-center justify-center rounded-[2px] border border-steel/30 bg-steel-dim px-3 py-3 text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-steel transition-colors duration-[120ms] hover:bg-steel-glow hover:text-chalk"
                >
                  {availability.ctaLabel} →
                </Link>
              </article>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={category.href}
              className="inline-flex items-center break-words font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-dim transition-colors duration-[120ms] hover:text-chalk"
            >
              ← Nazad na {category.label.toLowerCase()}
            </Link>
            <Link
              href={otherCategory.href}
              className="inline-flex items-center break-words font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-dim transition-colors duration-[120ms] hover:text-steel"
            >
              Pogledaj i {otherCategory.navLabel.toLowerCase()}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function FactTile({
  fact,
  compact = false,
}: {
  fact: ProductFact;
  compact?: boolean;
}) {
  return (
    <article
      className={cn(
        "rounded-[2px] border border-line bg-graphite-mid/68",
        compact ? "p-3" : "p-4",
      )}
    >
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-chalk-dim">
        {fact.label}
      </p>
      <p
        className={cn(
          "mt-2 break-words font-serif leading-[1.35] tracking-normal text-chalk-mid",
          compact ? "text-[14px]" : "text-[15px]",
        )}
      >
        {fact.value}
      </p>
    </article>
  );
}

function getProductFacts(
  product: ModelProduct,
  catalogProduct: CatalogProduct | undefined,
): ProductFact[] {
  const availability = getAvailabilityContent(product.availability);

  if (product.category === "metalni") {
    const diecast = isDiecastProduct(catalogProduct) ? catalogProduct : undefined;

    return compactFacts([
      createFact("Proizvođač modela", diecast?.modelManufacturer ?? product.brand),
      createFact("Linija", diecast?.diecast.line ?? product.line),
      createFact("Vozilo", getVehicleDisplay(catalogProduct) ?? product.name),
      createFact("Skala", product.scale),
      createFact("Boja", catalogProduct?.vehicleColor ?? product.finishNote),
      createFact("Godina", formatYear(catalogProduct?.vehicleYear)),
      createFact("Materijal", diecast?.diecast.material ?? product.material),
      createFact("Otvaranja", formatOpeningParts(diecast?.diecast.openingParts)),
      createFact("Status", availability.label),
    ]);
  }

  const buildable = isBuildableProduct(catalogProduct) ? catalogProduct : undefined;

  return compactFacts([
    createFact("Proizvođač kita", buildable?.modelManufacturer ?? product.manufacturer),
    createFact("Vozilo", getVehicleDisplay(catalogProduct) ?? product.name),
    createFact("Skala", product.scale),
    createFact(
      "Broj delova",
      formatPieceCount(buildable?.buildable.pieceCount ?? product.parts),
    ),
    createFact(
      "Težina",
      buildable?.buildable.difficultyLabel ?? product.difficulty,
    ),
    createFact("Dimenzije", formatDimensions(buildable)),
    createFact("Pokretni delovi", formatBoolean(buildable?.buildable.hasMovingParts)),
    createFact("Status", availability.label),
  ]);
}

function getKeyFacts(
  product: ModelProduct,
  catalogProduct: CatalogProduct | undefined,
): ProductFact[] {
  if (product.category === "metalni") {
    return compactFacts([
      createFact("Brand", product.brand),
      createFact("Skala", product.scale),
      createFact("Boja", catalogProduct?.vehicleColor ?? product.finishNote),
      createFact("Status", getAvailabilityContent(product.availability).label),
    ]);
  }

  return compactFacts([
    createFact("Delovi", formatPieceCount(product.parts)),
    createFact("Težina", product.difficulty),
    createFact("Skala", product.scale),
    createFact("Status", getAvailabilityContent(product.availability).label),
  ]);
}

function getDetailNotes(
  product: ModelProduct,
  catalogProduct: CatalogProduct | undefined,
): ProductNote[] {
  if (product.category === "metalni") {
    const diecast = isDiecastProduct(catalogProduct) ? catalogProduct : undefined;

    return compactNotes([
      createNote(
        "Collector note",
        "Stanje i karakter komada",
        diecast?.diecast.collectorState ?? product.collectorState,
      ),
      createNote(
        "Display note",
        "Kako radi u prostoru",
        diecast?.diecast.presentation ?? product.presentation,
      ),
      createNote(
        "Materijal i finish",
        product.finishNote,
        diecast?.diecast.material ?? product.material,
      ),
    ]);
  }

  const buildable = isBuildableProduct(catalogProduct) ? catalogProduct : undefined;

  return compactNotes([
    createNote(
      "Build focus",
      "Šta određuje ritam sklapanja",
      buildable?.buildable.buildFocus ?? product.buildFocus,
    ),
    createNote(
      "Paint profile",
      "Završna obrada",
      buildable?.buildable.paintProfile ?? product.paintProfile,
    ),
  ]);
}

function getDescriptionParagraphs(
  product: ModelProduct,
  catalogProduct: CatalogProduct | undefined,
) {
  if (product.category === "metalni") {
    const vehicle = getVehicleDisplay(catalogProduct);

    return [
      product.story,
      `Skala ${product.scale} ovde nije samo tehnički podatak. Ona menja koliko model nosi policu, vitrinu ili radni sto kada stoji sam u kadru.`,
      compactText(
        [
          vehicle ? `${vehicle} daje osnovni automobilski kontekst.` : null,
          product.collectorState,
          product.presentation,
        ].filter(Boolean).join(" "),
      ),
    ].filter((paragraph): paragraph is string => Boolean(paragraph));
  }

  return [
    product.story,
    `Težina "${product.difficulty}" i ${product.parts} delova govore koliko ovaj kit traži vremena, strpljenja i kontinuiteta na stolu.`,
    compactText(`${product.buildFocus} ${product.paintProfile}`),
  ].filter((paragraph): paragraph is string => Boolean(paragraph));
}

function getGallerySignals(product: ModelProduct): readonly ProductFact[] {
  if (product.category === "metalni") {
    return compactFacts([
      createFact("Skala", product.scale),
      createFact("Finish", product.finishNote),
      createFact("Linija", product.line),
    ]);
  }

  return compactFacts([
    createFact("Skala", product.scale),
    createFact("Delovi", formatPieceCount(product.parts)),
    createFact("Težina", product.difficulty),
  ]);
}

function getHeroMetaLine(
  product: ModelProduct,
  catalogProduct: CatalogProduct | undefined,
) {
  if (product.category === "metalni") {
    return [
      product.brand,
      catalogProduct?.vehicleBrand,
      product.scale,
    ].filter(Boolean).join(" · ");
  }

  return [
    product.manufacturer,
    catalogProduct?.vehicleBrand,
    product.scale,
    product.difficulty,
  ].filter(Boolean).join(" · ");
}

function createFact(
  label: string,
  value: string | number | null | undefined,
): ProductFact | null {
  const normalized =
    typeof value === "number" ? String(value) : compactText(value ?? "");

  return normalized ? { label, value: normalized } : null;
}

function createNote(
  label: string,
  title: string,
  body: string | null | undefined,
): ProductNote | null {
  const normalizedBody = compactText(body ?? "");
  const normalizedTitle = compactText(title);

  return normalizedBody && normalizedTitle
    ? { label, title: normalizedTitle, body: normalizedBody }
    : null;
}

function compactFacts(
  facts: readonly (ProductFact | null)[],
): ProductFact[] {
  return facts.filter((fact): fact is ProductFact => Boolean(fact));
}

function compactNotes(
  notes: readonly (ProductNote | null)[],
): ProductNote[] {
  return notes.filter((note): note is ProductNote => Boolean(note));
}

function compactText(value: string) {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function getVehicleDisplay(product: CatalogProduct | undefined) {
  if (!product) return null;

  return [
    product.vehicleBrand,
    product.vehicleModel,
    product.vehicleGeneration,
  ].filter(Boolean).join(" ");
}

function formatYear(year: number | null | undefined) {
  return typeof year === "number" ? String(year) : null;
}

function formatPieceCount(pieceCount: number | null | undefined) {
  return typeof pieceCount === "number" && pieceCount > 0
    ? `${pieceCount} delova`
    : null;
}

function formatDimensions(product: CatalogBuildableModelProduct | undefined) {
  if (!product) return null;

  const { assembledLengthCm, assembledWidthCm, assembledHeightCm } =
    product.buildable;

  if (
    assembledLengthCm === null &&
    assembledWidthCm === null &&
    assembledHeightCm === null
  ) {
    return null;
  }

  return [assembledLengthCm, assembledWidthCm, assembledHeightCm]
    .map((value) => (value === null ? "?" : `${value} cm`))
    .join(" × ");
}

function formatBoolean(value: boolean | null | undefined) {
  if (value === null || value === undefined) return null;
  return value ? "Da" : "Ne";
}

function formatOpeningParts(
  value: CatalogDiecastModelProduct["diecast"]["openingParts"] | undefined,
) {
  switch (value) {
    case "none":
      return "Nema otvaranja";
    case "doors":
      return "Vrata";
    case "hood":
      return "Hauba";
    case "trunk":
      return "Gepek";
    case "doors_and_hood":
      return "Vrata i hauba";
    case "doors_hood_trunk":
      return "Vrata, hauba i gepek";
    case "other":
      return "Drugo";
    case null:
    case undefined:
      return null;
  }
}

function isDiecastProduct(
  product: CatalogProduct | undefined,
): product is CatalogDiecastModelProduct {
  return product?.productFamily === "diecast_model";
}

function isBuildableProduct(
  product: CatalogProduct | undefined,
): product is CatalogBuildableModelProduct {
  return product?.productFamily === "buildable_model";
}
