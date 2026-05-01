import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CATEGORIES, type CategoryCard } from "@/data/modelsLandingData";

export function ModelCategories() {
  return (
    <section className="relative bg-carbon">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <SectionHeader title="Kategorije" subtitle="Pronađi stil koji voliš." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <CategoryCardItem key={cat.title} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCardItem({ cat }: { cat: CategoryCard }) {
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[20px] border border-border/60",
        "shadow-[0_16px_40px_-20px_rgb(0_0_0_/_0.6)]",
      )}
      style={{
        background: `linear-gradient(160deg, ${cat.accentFrom} 0%, ${cat.accentTo} 100%)`,
      }}
    >
      <div className="absolute right-3 top-3">
        <span className="caption inline-flex h-6 w-6 items-center justify-center rounded-full bg-ivory/8 text-[10px] tracking-[0.1em] text-ivory/60">
          {cat.count}
        </span>
      </div>

      <div className="flex h-32 items-center justify-center border-b border-ivory/8">
        <span className="text-5xl">{cat.emoji}</span>
      </div>

      <div className="p-5">
        <h3 className="font-serif text-[17px] leading-tight text-ivory">
          {cat.title}
        </h3>
        <p className="mt-2 font-serif text-[13px] leading-[1.55] text-muted">
          Najpopularniji modeli iz ove kategorije
        </p>
        <Link
          href={cat.href}
          className={cn(
            "mt-4 inline-flex items-center justify-center rounded-full border border-ivory/16 px-4 py-2",
            "caption text-[10px] tracking-[0.18em] text-ivory/70",
            "transition-[border-color,color] duration-[120ms] hover:border-accent/50 hover:text-accent",
          )}
        >
          Pogledaj
        </Link>
      </div>
    </div>
  );
}
