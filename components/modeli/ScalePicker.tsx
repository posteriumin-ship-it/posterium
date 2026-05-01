import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SCALE_CARDS, SURFACE_TONES, type ScaleCard } from "@/data/modelsLandingData";

export function ScalePicker() {
  return (
    <section className="relative bg-carbon">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <SectionHeader
          title="Izaberi razmeru"
          subtitle="U svakoj razmeri prikazujemo par modela — slike se smenjuju automatski."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {SCALE_CARDS.map((card) => (
            <ScaleCardItem key={card.scale} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ScaleCardItem({ card }: { card: ScaleCard }) {
  return (
    <Link
      href={card.href}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[20px] border border-border/70",
        "bg-carbon-soft shadow-[0_20px_50px_-28px_rgb(0_0_0_/_0.65)]",
        "transition-[border-color,transform] duration-[480ms] [transition-timing-function:var(--ease-expo)]",
        "hover:-translate-y-0.5 hover:border-border",
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden",
          SURFACE_TONES[card.visualTone],
        )}
      >
        <ScaleStageVisual scale={card.scale} />
      </div>

      <div className="p-6">
        <span className="caption inline-block rounded-full bg-accent/14 px-3 py-1 text-[10px] tracking-[0.18em] text-accent">
          {card.badge}
        </span>
        <h3 className="mt-3 font-serif text-[22px] leading-tight text-ivory">
          Razmera {card.scale}
        </h3>
        <p className="mt-2 font-serif text-[14px] leading-[1.6] text-muted">
          {card.description}
        </p>
      </div>
    </Link>
  );
}

function ScaleStageVisual({ scale }: { scale: string }) {
  const sizes: Record<string, { body: string; roof: string; wheel: string; wheelR: string }> = {
    "1:18": { body: "left-[10%] right-[10%] h-[14%]", roof: "left-[22%] right-[28%] h-[22%]", wheel: "left-[20%] h-[17%] w-[17%]", wheelR: "left-[58%] h-[17%] w-[17%]" },
    "1:43": { body: "left-[14%] right-[14%] h-[12%]", roof: "left-[26%] right-[32%] h-[20%]", wheel: "left-[24%] h-[14%] w-[14%]", wheelR: "left-[60%] h-[14%] w-[14%]" },
    "1:64": { body: "left-[20%] right-[20%] h-[10%]", roof: "left-[28%] right-[36%] h-[18%]", wheel: "left-[28%] h-[12%] w-[12%]", wheelR: "left-[60%] h-[12%] w-[12%]" },
  };
  const s = sizes[scale] ?? sizes["1:43"];

  return (
    <>
      <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[22%] h-px bg-white/6" />
      <div aria-hidden="true" className="absolute left-[12%] right-[12%] bottom-[22%] h-px bg-white/6" />
      <div aria-hidden="true" className={cn("absolute top-[46%] -translate-y-1/2 rounded-[999px] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.15),rgb(255_255_255_/_0.02))]", s.body)} />
      <div aria-hidden="true" className={cn("absolute top-[28%] rounded-[56%_44%_40%_38%] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.02))]", s.roof)} />
      <div aria-hidden="true" className={cn("absolute top-[58%] -translate-y-1/2 rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(8_10_12_/_0.88)_0%,rgb(40_44_50_/_0.94)_55%,rgb(200_200_200_/_0.1)_56%,rgb(255_255_255_/_0.05)_100%)]", s.wheel)} />
      <div aria-hidden="true" className={cn("absolute top-[58%] -translate-y-1/2 rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(8_10_12_/_0.88)_0%,rgb(40_44_50_/_0.94)_55%,rgb(200_200_200_/_0.1)_56%,rgb(255_255_255_/_0.05)_100%)]", s.wheelR)} />
      <span className="absolute bottom-3 right-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/50">
        {scale}
      </span>
    </>
  );
}
