import Link from "next/link";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import {
  MODEL_CATEGORIES,
  MODEL_CATEGORY_ORDER,
  type ModelCategorySlug,
} from "@/content/models";
import { getResolvedFeaturedModelsByCategory } from "@/lib/owner/products";
import { cn } from "@/lib/utils/cn";
import { ProductCard } from "./ProductCard";

export async function ModelWorldLanding() {
  const featuredByCategory = {
    metalni: await getResolvedFeaturedModelsByCategory("metalni"),
    sklapanje: await getResolvedFeaturedModelsByCategory("sklapanje"),
  };

  return (
    <main className="min-h-screen bg-carbon text-ivory">
      <TrackedPageView surface="model-hub" />
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgb(255_255_255_/_0.06),transparent_28%),radial-gradient(circle_at_80%_20%,rgb(220_207_174_/_0.07),transparent_24%),linear-gradient(180deg,#0f1013_0%,#13151a_56%,#0f1013_100%)]"
        />
        <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1.15fr)_360px] xl:gap-12">
            <div className="max-w-[780px]">
              <p className="caption text-ivory/48">Posterium · Modeli</p>
              <h1 className="font-serif display mt-5 text-[clamp(40px,6vw,82px)] text-ivory">
                Kolekcionarski modeli, mirno kurirani.
              </h1>
              <p className="mt-8 max-w-[62ch] font-serif text-[18px] leading-[1.62] text-ivory/78">
                `/modeli` ne treba da glumi generičan ecommerce hodnik.
                Prvo biraš pravac: gotov metalni model za display ili kit koji
                prolazi kroz tvoje ruke. Tek posle toga dolazi pregled komada.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ModelLink href="/modeli/metalni" tone="primary">
                  Metalni modeli
                </ModelLink>
                <ModelLink href="/modeli/sklapanje" tone="secondary">
                  Modeli za sklapanje
                </ModelLink>
              </div>
            </div>

            <aside
              className={cn(
                "self-start rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-7 md:p-8",
                "shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)]",
              )}
            >
              <p className="caption text-ivory/46">Kako ulaziš</p>
              <dl className="mt-6 space-y-5">
                <HubMeta
                  label="Prvo"
                  value="Biraš tip proizvoda, ne filter ili beskrajan grid."
                />
                <HubMeta
                  label="Zatim"
                  value="Ulaziš u listing koji je napravljen baš za taj ritam kupovine."
                />
                <HubMeta
                  label="Ton"
                  value="Više collector showroom i automotive brand, manje sale template."
                />
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="relative border-y border-ivory/10 bg-carbon-soft/55">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-16">
          <div className="max-w-[720px]">
            <p className="caption text-ivory/48">Izaberi pravac</p>
            <h2 className="font-serif display mt-4 text-[clamp(32px,4.4vw,58px)] text-ivory">
              Jedan model world, dve različite namere.
            </h2>
            <p className="mt-6 font-serif text-[17px] leading-[1.62] text-ivory/74">
              Metalni model i model za sklapanje ne ulaze u istu glavu. Jedan
              biraš kao gotov objekat, drugi kao proces. Zato je podela
              ugrađena odmah u strukturu sajta, a ne sakrivena duboko u
              filterima.
            </p>
          </div>

          <div className="mt-10 grid gap-6 xl:grid-cols-2">
            {MODEL_CATEGORY_ORDER.map((slug) => (
              <CategoryEntryCard key={slug} slug={slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-18">
          <div className="grid gap-12 xl:grid-cols-2">
            {MODEL_CATEGORY_ORDER.map((slug) => {
              const category = MODEL_CATEGORIES[slug];
              const products = featuredByCategory[slug].slice(0, 2);

              return (
                <div key={slug}>
                  <div className="flex items-end justify-between gap-6">
                    <div className="max-w-[440px]">
                      <p className="caption text-ivory/48">
                        {category.label}
                      </p>
                      <h2 className="font-serif mt-4 text-[32px] leading-[1.1] text-ivory">
                        {category.entryTitle}
                      </h2>
                      <p className="mt-4 font-serif text-[16px] leading-[1.62] text-ivory/72">
                        {category.entryBody}
                      </p>
                    </div>

                    <Link
                      href={category.href}
                      className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/54 transition-colors duration-[120ms] hover:text-ivory md:inline-flex"
                    >
                      {category.ctaLabel}
                    </Link>
                  </div>

                  <div className="mt-8 grid gap-5">
                    {products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  <Link
                    href={category.href}
                    className="mt-6 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory md:hidden"
                  >
                    {category.ctaLabel}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative border-t border-ivory/10 bg-[linear-gradient(180deg,#121419_0%,#0f1013_100%)]">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-[680px]">
              <p className="caption text-ivory/48">Posterium · Model world</p>
              <h2 className="font-serif display mt-4 text-[clamp(34px,5vw,64px)] text-ivory">
                Čist ulaz, jasna podela, bez viška buke.
              </h2>
              <p className="mt-6 font-serif text-[17px] leading-[1.62] text-ivory/76">
                Ovo je zdrava Phase 1 osnova: hub, dve kategorije i listing
                logika koja ne meša različite tipove proizvoda u isti šum.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <ModelLink href="/modeli/metalni" tone="secondary">
                Metalni modeli
              </ModelLink>
              <ModelLink href="/modeli/sklapanje" tone="secondary">
                Modeli za sklapanje
              </ModelLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function HubMeta({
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

function CategoryEntryCard({ slug }: { slug: ModelCategorySlug }) {
  const category = MODEL_CATEGORIES[slug];

  return (
    <Link
      href={category.href}
      className={cn(
        "group relative overflow-hidden rounded-[3px] border border-ivory/10 bg-carbon",
        "p-6 shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)] transition-[transform,border-color,box-shadow] duration-[var(--duration-medium)]",
        "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/18",
        "md:p-8",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          slug === "metalni"
            ? "bg-[radial-gradient(circle_at_18%_12%,rgb(255_255_255_/_0.08),transparent_24%),linear-gradient(160deg,#181d23_0%,#111318_58%,#0e1014_100%)]"
            : "bg-[radial-gradient(circle_at_76%_18%,rgb(255_228_182_/_0.08),transparent_26%),linear-gradient(160deg,#1b1a17_0%,#131416_56%,#0d0f12_100%)]",
        )}
      />

      <div className="relative">
        <div className="mb-8">
          <CategoryDisplay slug={slug} />
        </div>

        <p className="caption text-ivory/46">{category.heroEyebrow}</p>
        <h3 className="mt-4 font-serif text-[32px] leading-[1.1] text-ivory">
          {category.label}
        </h3>
        <p className="mt-4 max-w-[58ch] font-serif text-[16px] leading-[1.62] text-ivory/74">
          {category.entryBody}
        </p>

        <ul className="mt-6 space-y-3">
          {category.entryHighlights.map((item) => (
            <li
              key={item}
              className="flex gap-3 font-serif text-[15px] leading-[1.52] text-ivory/76"
            >
              <span
                aria-hidden="true"
                className="mt-[9px] inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-ivory/68"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <span className="mt-8 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/60 transition-colors duration-[120ms] group-hover:text-ivory">
          {category.ctaLabel}
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

function CategoryDisplay({ slug }: { slug: ModelCategorySlug }) {
  if (slug === "metalni") {
    return (
      <div className="relative aspect-[16/9] overflow-hidden rounded-[3px] border border-ivory/10 bg-[linear-gradient(160deg,#222831_0%,#14181d_52%,#0e1013_100%)]">
        <div
          aria-hidden="true"
          className="absolute left-[11%] right-[10%] top-[56%] h-[13%] -translate-y-1/2 rounded-[999px] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.15),rgb(255_255_255_/_0.03))]"
        />
        <div
          aria-hidden="true"
          className="absolute left-[24%] top-[34%] h-[18%] w-[28%] rounded-[62%_38%_38%_36%] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.02))]"
        />
        <div
          aria-hidden="true"
          className="absolute left-[24%] top-[61%] h-[12%] w-[12%] -translate-y-1/2 rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(10_10_10_/_0.84)_0%,rgb(42_46_52_/_0.9)_56%,rgb(255_255_255_/_0.08)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-[58%] top-[61%] h-[12%] w-[12%] -translate-y-1/2 rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(10_10_10_/_0.84)_0%,rgb(42_46_52_/_0.9)_56%,rgb(255_255_255_/_0.08)_100%)]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-[3px] border border-ivory/10 bg-[linear-gradient(160deg,#2b251f_0%,#171513_52%,#0f1013_100%)]">
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-[2px] border border-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute left-[20%] top-[24%] h-[18%] w-[34%] rounded-[18px] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.03))]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[18%] top-[24%] h-[18%] w-[12%] rounded-[8px] border border-dashed border-white/16 bg-white/[0.03]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[20%] top-[52%] h-[12%] w-[12%] rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(8_9_11_/_0.78)_0%,rgb(42_46_52_/_0.88)_60%,rgb(255_255_255_/_0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[42%] top-[48%] h-[18%] w-[18%] rounded-[10px] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.02))]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[18%] bottom-[22%] h-[24%] w-[14%] rounded-[12px_12px_4px_4px] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.11),rgb(255_255_255_/_0.02))]"
      />
    </div>
  );
}

function ModelLink({
  href,
  children,
  tone,
}: {
  href: string;
  children: React.ReactNode;
  tone: "primary" | "secondary";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-full px-5",
        "caption text-[12px] tracking-[0.22em]",
        "transition-[transform,background-color,color,border-color] duration-[var(--duration-short)]",
        "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
        tone === "primary" &&
          "bg-ivory text-carbon hover:bg-[#e7dcc0]",
        tone === "secondary" &&
          "border border-ivory/14 bg-ivory/0 text-ivory hover:border-ivory/24 hover:bg-ivory/[0.04]",
      )}
    >
      {children}
      <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
        →
      </span>
    </Link>
  );
}
