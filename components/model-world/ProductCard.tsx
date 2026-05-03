import Link from "next/link";
import { getModelHref, type KitDifficulty, type ModelProduct } from "@/content/models";
import { cn } from "@/lib/utils/cn";
import { ModelAvailabilityBadge } from "./ModelAvailabilityBadge";
import { ModelStage } from "./ModelStage";

export function ProductCard({ product }: { product: ModelProduct }) {
  return (
    <Link
      href={getModelHref(product)}
      className={cn(
        "group block h-full rounded-[3px] focus-visible:outline focus-visible:outline-2",
        "focus-visible:outline-offset-4 focus-visible:outline-steel",
      )}
    >
      <article
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-[3px] border border-line bg-graphite-soft",
          "shadow-[0_4px_20px_-8px_rgb(0_0_0_/_0.35)]",
          "transition-[border-color,box-shadow,transform] duration-[180ms]",
          "hover:-translate-y-0.5 hover:border-line-mid hover:shadow-[0_16px_48px_-16px_rgb(0_0_0_/_0.6)]",
        )}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <ModelStage
            product={product}
            className="h-full rounded-none border-0"
            scaleClassName="bottom-2.5 right-2.5 rounded-[2px] border border-line bg-graphite/75 px-[7px] py-[3px] text-[9px] text-chalk-mid backdrop-blur-sm"
          />

          {product.category === "sklapanje" && (
            <span
              className={cn(
                "absolute left-2.5 top-2.5 rounded-[2px] border border-line bg-graphite/75 px-[7px] py-[3px]",
                "font-mono text-[8px] uppercase tracking-[0.16em] backdrop-blur-sm",
                getDifficultyClass(product.difficulty),
              )}
            >
              {formatDifficultyLabel(product.difficulty)}
            </span>
          )}

          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-graphite/45 opacity-0 transition-opacity duration-[180ms] group-hover:opacity-100"
          >
            <span className="translate-y-1 rounded-[2px] border border-chalk/20 bg-graphite/60 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-chalk transition-transform duration-[300ms] [transition-timing-function:var(--ease-expo)] group-hover:translate-y-0">
              Otvori →
            </span>
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2 px-4 pb-4 pt-3.5">
          <div className="flex flex-col gap-2 min-[640px]:flex-row min-[640px]:items-start min-[640px]:justify-between">
            <h3 className="min-w-0 flex-1 break-words font-serif text-[15px] leading-[1.18] tracking-normal text-chalk sm:text-[16px]">
              {product.name}
            </h3>
            <ModelAvailabilityBadge availability={product.availability} />
          </div>

          <p className="break-words font-mono text-[9px] uppercase leading-relaxed tracking-[0.13em] text-chalk-dim">
            {getMetaLine(product)}
          </p>
        </div>
      </article>
    </Link>
  );
}

function getMetaLine(product: ModelProduct) {
  if (product.category === "metalni") {
    return `${product.brand} · ${product.line}`;
  }

  return `${product.manufacturer} · ${product.parts} delova · ${product.scale}`;
}

function formatDifficultyLabel(difficulty: KitDifficulty) {
  if (difficulty === "Pocetni") return "Početni";
  return difficulty;
}

function getDifficultyClass(difficulty: KitDifficulty) {
  switch (difficulty) {
    case "Pocetni":
      return "text-avail";
    case "Napredni":
      return "text-inquiry-amber";
    case "Srednji":
      return "text-chalk-mid";
  }
}
