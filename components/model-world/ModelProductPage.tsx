import Link from "next/link";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import {
  MODEL_CATEGORIES,
  getAvailabilityContent,
  getModelInquiryHref,
  type ModelProduct,
} from "@/content/models";
import { cn } from "@/lib/utils/cn";
import { ModelAvailabilityBadge } from "./ModelAvailabilityBadge";
import { ModelStage } from "./ModelStage";

export function ModelProductPage({ product }: { product: ModelProduct }) {
  const category = MODEL_CATEGORIES[product.category];
  const availability = getAvailabilityContent(product.availability);
  const otherCategory =
    product.category === "metalni"
      ? MODEL_CATEGORIES.sklapanje
      : MODEL_CATEGORIES.metalni;

  return (
    <main className="min-h-screen bg-carbon text-ivory">
      <TrackedPageView
        eventName="product_view"
        surface="model-product"
        productId={product.id}
        productSlug={product.slug}
      />
      <section className="relative overflow-hidden border-b border-ivory/10">
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0",
            product.category === "metalni"
              ? "bg-[radial-gradient(circle_at_top_left,rgb(255_255_255_/_0.05),transparent_26%),linear-gradient(180deg,#101216_0%,#151920_54%,#0f1013_100%)]"
              : "bg-[radial-gradient(circle_at_80%_18%,rgb(255_222_182_/_0.06),transparent_26%),linear-gradient(180deg,#141414_0%,#1a1714_54%,#0f1013_100%)]",
          )}
        />
        <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-10 md:px-10 md:py-14">
          <nav className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/44">
            <Link href="/modeli" className="transition-colors duration-[120ms] hover:text-ivory">
              Modeli
            </Link>
            <span className="mx-2 text-ivory/28">/</span>
            <Link
              href={category.href}
              className="transition-colors duration-[120ms] hover:text-ivory"
            >
              {category.label}
            </Link>
            <span className="mx-2 text-ivory/28">/</span>
            <span className="text-ivory/64">{product.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 xl:grid-cols-[minmax(0,1.15fr)_420px] xl:items-start xl:gap-12">
            <div>
              <ModelStage
                product={product}
                className="aspect-[5/4] bg-carbon-soft shadow-[0_40px_90px_-58px_rgb(0_0_0_/_0.82)]"
                scaleClassName="bottom-4 right-4 text-[12px]"
              />
            </div>

            <div>
              <p className="caption text-ivory/48">{category.heroEyebrow}</p>
              <h1 className="font-serif display mt-5 text-[clamp(38px,5vw,74px)] text-ivory">
                {product.name}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ModelAvailabilityBadge availability={product.availability} />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/46">
                  {product.category === "metalni"
                    ? `${product.brand} · ${product.line} · ${product.scale}`
                    : `${product.manufacturer} · ${product.scale} · ${product.difficulty}`}
                </span>
              </div>

              <p className="mt-6 font-serif text-[18px] leading-[1.62] text-ivory/78">
                {product.story}
              </p>

              <div className="mt-8 rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-6 shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)]">
                <p className="caption text-ivory/46">Availability i sledeći korak</p>
                <h2 className="mt-4 font-serif text-[30px] leading-[1.1] text-ivory">
                  {availability.panelTitle}
                </h2>
                <p className="mt-4 font-serif text-[16px] leading-[1.62] text-ivory/76">
                  {availability.panelBody}
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row xl:flex-col">
                  <Link
                    href={getModelInquiryHref(product)}
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0]"
                  >
                    <span className="caption text-[12px] tracking-[0.22em]">
                      {availability.ctaLabel}
                    </span>
                    <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                      →
                    </span>
                  </Link>
                  <Link
                    href={category.href}
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-ivory/14 px-5 text-ivory transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/24 hover:bg-ivory/[0.04]"
                  >
                    <span className="caption text-[12px] tracking-[0.22em]">
                      Nazad na {category.navLabel.toLowerCase()}
                    </span>
                    <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-18">
          <div className="max-w-[720px]">
            <p className="caption text-ivory/48">Kako čitaš ovaj komad</p>
            <h2 className="font-serif display mt-4 text-[clamp(32px,4.2vw,56px)] text-ivory">
              {product.category === "metalni"
                ? "Detalji koji nose display karakter."
                : "Detalji koji određuju build iskustvo."}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {getPrimaryDetailCards(product).map((item) => (
              <article
                key={item.label}
                className="rounded-[3px] border border-ivory/10 bg-carbon-soft/86 p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                  {item.label}
                </p>
                <p className="mt-3 font-serif text-[16px] leading-[1.58] text-ivory/78">
                  {item.value}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-10">
            <article className="rounded-[3px] border border-ivory/10 bg-carbon-soft/86 p-6 md:p-8">
              <p className="caption text-ivory/46">
                {product.category === "metalni" ? "Display note" : "Build note"}
              </p>
              <h2 className="mt-4 font-serif text-[30px] leading-[1.1] text-ivory">
                {product.category === "metalni"
                  ? "Kako ovaj model radi u kolekciji."
                  : "Kako ovaj kit radi na stolu."}
              </h2>
              <div className="mt-5 space-y-4 font-serif text-[16px] leading-[1.65] text-ivory/76">
                {getReadingParagraphs(product).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>

            <aside className="rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-6 md:p-8">
              <p className="caption text-ivory/46">Drugi pravac</p>
              <h2 className="mt-4 font-serif text-[30px] leading-[1.08] text-ivory">
                {otherCategory.label}
              </h2>
              <p className="mt-4 font-serif text-[16px] leading-[1.62] text-ivory/74">
                {otherCategory.entryBody}
              </p>
              <Link
                href={otherCategory.href}
                className="mt-8 inline-flex items-center font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
              >
                {otherCategory.ctaLabel}
                <span aria-hidden="true" className="ml-2">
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

function getPrimaryDetailCards(product: ModelProduct) {
  if (product.category === "metalni") {
    return [
      { label: "Brand", value: product.brand },
      { label: "Line", value: product.line },
      { label: "Materijal", value: product.material },
      { label: "Finish", value: product.finishNote },
    ] as const;
  }

  return [
    { label: "Proizvođač", value: product.manufacturer },
    { label: "Težina", value: product.difficulty },
    { label: "Delovi", value: `${product.parts} komada` },
    { label: "Farbanje", value: product.paintProfile },
  ] as const;
}

function getReadingParagraphs(product: ModelProduct) {
  if (product.category === "metalni") {
    return [
      `Skala ${product.scale} ovde nije samo tehnički podatak. Ona direktno menja koliko model nosi policu, vitrinu ili radni sto kada ostane sam u kadru.`,
      `${product.collectorState}. Zato je važnije kako model stoji i kako hvata svetlo nego koliko marketinških elemenata guramo oko njega.`,
      `${product.presentation}. Finish je ovde deo utiska jednako koliko i sama silueta.`,
    ] as const;
  }

  return [
    `Težina "${product.difficulty}" i ${product.parts} delova govore koliko ovaj kit traži vremena, strpljenja i kontinuiteta na stolu.`,
    `${product.buildFocus}. To je deo koji određuje da li je build opušten ili traži ozbiljniji pristup.`,
    `${product.paintProfile}. Ovde je proces deo proizvoda, zato ta informacija mora da stoji isto toliko jasno kao i naziv modela.`,
  ] as const;
}
