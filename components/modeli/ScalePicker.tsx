import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { SCALE_CARDS, SURFACE_TONES, type ScaleCard } from "@/data/modelsLandingData";

export function ScalePicker() {
  return (
    <section className="relative border-t border-line bg-graphite">
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[901px]:px-8 min-[901px]:py-16">
        <div className="max-w-[620px]">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
            Skala
          </p>
          <h2 className="font-serif text-[28px] leading-[1.08] text-chalk md:text-[36px] lg:text-[40px]">
            Razmera menja prisustvo modela.
          </h2>
          <p className="mt-4 font-serif text-[15px] leading-[1.65] text-chalk-mid">
            Veliki formati nose vitrinu, manji formati grade seriju. Zato skala
            ostaje prvi signal na svakom modelu.
          </p>
        </div>

        <div className="mt-9 grid gap-3.5 sm:grid-cols-3">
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
        "group relative flex flex-col overflow-hidden rounded-[3px] border border-line bg-graphite-soft",
        "shadow-[0_4px_20px_-8px_rgb(0_0_0_/_0.35)]",
        "transition-[border-color,box-shadow,transform] duration-[300ms] [transition-timing-function:var(--ease-expo)]",
        "hover:-translate-y-0.5 hover:border-line-mid hover:shadow-[0_16px_48px_-16px_rgb(0_0_0_/_0.6)]",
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

      <div className="p-5">
        <span className="inline-block rounded-[2px] border border-steel/25 bg-steel-dim px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-steel">
          {card.badge}
        </span>
        <h3 className="mt-3 font-serif text-[22px] leading-tight text-chalk">
          Razmera {card.scale}
        </h3>
        <p className="mt-2 font-serif text-[14px] leading-[1.6] text-chalk-mid">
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
      <span className="absolute bottom-3 right-3 rounded-[2px] border border-line bg-graphite/75 px-[7px] py-[3px] font-mono text-[9px] uppercase tracking-[0.16em] text-chalk-mid backdrop-blur-sm">
        {scale}
      </span>
    </>
  );
}
