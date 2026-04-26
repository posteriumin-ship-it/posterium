import Link from "next/link";
import { getModelHref, type ModelProduct } from "@/content/models";
import { cn } from "@/lib/utils/cn";
import { ModelAvailabilityBadge } from "./ModelAvailabilityBadge";
import { ModelStage } from "./ModelStage";

export function ProductCard({ product }: { product: ModelProduct }) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-[3px] border border-ivory/10 bg-carbon-soft/88",
        "p-5 shadow-[0_20px_50px_-36px_rgb(0_0_0_/_0.75)]",
        "sm:p-6",
      )}
    >
      <Link href={getModelHref(product)} className="block">
        <ModelStage product={product} />
      </Link>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="caption text-ivory/44">
            {product.category === "metalni"
              ? "Kolekcionarski metalni model"
              : "Model za sklapanje"}
          </p>
          <h3 className="mt-3 font-serif text-[28px] leading-[1.08] text-ivory sm:text-[30px]">
            <Link href={getModelHref(product)} className="transition-colors duration-[120ms] hover:text-ivory/84">
              {product.name}
            </Link>
          </h3>
        </div>

        <ModelAvailabilityBadge availability={product.availability} />
      </div>

      {product.category === "metalni" ? (
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/48">
          {product.brand} · {product.line} · {product.scale}
        </p>
      ) : (
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/48">
          {product.manufacturer} · {product.scale} · {product.difficulty}
        </p>
      )}

      <p className="mt-4 font-serif text-[15px] leading-[1.62] text-ivory/74">
        {product.story}
      </p>

      <dl className="mt-6 grid gap-4 border-t border-ivory/10 pt-5 sm:grid-cols-2">
        {product.category === "metalni" ? (
          <>
            <MetaRow label="Materijal" value={product.material} />
            <MetaRow label="Finish" value={product.finishNote} />
            <MetaRow label="Collector note" value={product.collectorState} />
            <MetaRow label="Display" value={product.presentation} />
          </>
        ) : (
          <>
            <MetaRow label="Delovi" value={`${product.parts} komada`} />
            <MetaRow label="Farbanje" value={product.paintProfile} />
            <MetaRow label="Tezina" value={product.difficulty} />
            <MetaRow label="Build focus" value={product.buildFocus} />
          </>
        )}
      </dl>

      <Link
        href={getModelHref(product)}
        className="mt-8 inline-flex items-center font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
      >
        Otvori detalje
        <span aria-hidden="true" className="ml-2">
          →
        </span>
      </Link>
    </article>
  );
}

function MetaRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
        {label}
      </dt>
      <dd className="mt-2 font-serif text-[15px] leading-[1.5] text-ivory/78">
        {value}
      </dd>
    </div>
  );
}

