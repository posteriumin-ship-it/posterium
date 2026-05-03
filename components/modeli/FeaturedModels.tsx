import Link from "next/link";
import { getFeaturedModelsByCategory } from "@/content/models";
import { ProductCard } from "@/components/model-world/ProductCard";

export function FeaturedModels() {
  const featured = [
    ...getFeaturedModelsByCategory("metalni"),
    ...getFeaturedModelsByCategory("sklapanje"),
  ].slice(0, 4);

  return (
    <section className="relative border-b border-line bg-graphite-soft">
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[901px]:px-8 min-[901px]:py-16">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
              Izdvojeni modeli
            </p>
            <h2 className="font-serif text-[28px] leading-[1.08] text-chalk md:text-[36px] lg:text-[40px]">
              Najtraženiji komadi.
            </h2>
          </div>

          <Link
            href="/modeli/metalni"
            className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-chalk-dim transition-colors duration-[180ms] hover:text-chalk sm:inline-flex"
          >
            Svi modeli →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2 min-[760px]:gap-3 min-[1100px]:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
