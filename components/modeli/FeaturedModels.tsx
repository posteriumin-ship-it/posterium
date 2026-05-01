import { cn } from "@/lib/utils/cn";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { AccentButton, GhostButton } from "@/components/shared/CtaButton";
import { FEATURED_ITEMS, SURFACE_TONES, type FeaturedItem } from "@/data/modelsLandingData";

export function FeaturedModels() {
  return (
    <section className="relative border-t border-border/50 bg-carbon-soft">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <SectionHeader
          title="Izdvojeni modeli"
          subtitle="Najtraženiji komadi ovog trenutka"
        />

        <div className="mt-10 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
          {FEATURED_ITEMS.map((item, i) => (
            <FeaturedCard key={i} item={item} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <AccentButton href="/modeli/metalni">Metalni modeli</AccentButton>
          <GhostButton href="/modeli/sklapanje">Modeli na sklapanje</GhostButton>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ item }: { item: FeaturedItem }) {
  return (
    <article
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[18px] border border-border/60",
        "bg-surface shadow-[0_16px_40px_-20px_rgb(0_0_0_/_0.65)]",
      )}
    >
      {item.preorder && (
        <div className="absolute left-3 top-3 z-10">
          <span className="caption inline-block rounded-full bg-surface px-2.5 py-1 text-[9px] tracking-[0.16em] text-ivory/70 ring-1 ring-border/60">
            Poruči unapred
          </span>
        </div>
      )}

      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden",
          SURFACE_TONES[item.visualTone],
        )}
      >
        <MiniMetalStage />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          {item.meta}
        </p>
        <h3 className="mt-2 font-serif text-[14px] leading-snug text-ivory sm:text-[15px]">
          {item.name}
        </h3>
        <p className="mt-auto pt-4 font-serif text-[15px] text-ivory/90">
          {item.price}
        </p>
      </div>
    </article>
  );
}

function MiniMetalStage() {
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgb(255_255_255_/_0.05),transparent_35%)]" />
      <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-[50%] h-[11%] -translate-y-1/2 rounded-[999px] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.14),rgb(255_255_255_/_0.02))]" />
      <div aria-hidden="true" className="absolute left-[24%] right-[30%] top-[33%] h-[18%] rounded-[56%_44%_38%_36%] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.11),rgb(255_255_255_/_0.02))]" />
      <div aria-hidden="true" className="absolute left-[23%] top-[58%] h-[13%] w-[13%] -translate-y-1/2 rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(8_10_12_/_0.88)_0%,rgb(40_44_50_/_0.94)_55%,rgb(200_200_200_/_0.1)_56%,rgb(255_255_255_/_0.05)_100%)]" />
      <div aria-hidden="true" className="absolute left-[60%] top-[58%] h-[13%] w-[13%] -translate-y-1/2 rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(8_10_12_/_0.88)_0%,rgb(40_44_50_/_0.94)_55%,rgb(200_200_200_/_0.1)_56%,rgb(255_255_255_/_0.05)_100%)]" />
    </>
  );
}
