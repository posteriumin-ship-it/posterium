import Image from "next/image";
import Link from "next/link";
import {
  POSTER_DESIGN_CHOICES,
  type PosterDesignChoice,
} from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";
import { PosterDesignsScrollButton } from "./PosterDesignsScrollButton";

export function PosterDesignStartPage() {
  return (
    <main className="bg-paper-warm text-ink-soft">
      <section className="relative overflow-hidden border-b border-ink-soft/8">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#fff5ea_0%,#fbf2e8_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,rgb(231_111_81_/_0.14),transparent_20%),radial-gradient(circle_at_84%_14%,rgb(38_70_83_/_0.1),transparent_22%)]"
        />

        <div className="relative mx-auto max-w-[980px] px-6 pb-10 pt-24 text-center md:px-10 md:pb-12 md:pt-28">
          <p className="caption text-accent">Korak 01 · izbor dizajna</p>
          <h1 className="display poster-home-display-serif mt-5 font-serif text-[clamp(38px,7vw,68px)] text-ink-soft">
            Izaberi dizajn za svoj poster
          </h1>
          <p className="mx-auto mt-5 max-w-[44rem] font-serif text-[17px] leading-[1.62] text-ink-soft/78 md:text-[19px]">
            Odaberi stil koji najbolje odgovara tvom automobilu. Ako nijedan
            nije ono što želiš, možeš poslati svoju posebnu ideju.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PosterDesignsScrollButton
              targetId="poster-designs"
              className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-full px-6",
                "bg-accent text-paper-warm",
                "caption text-[12px] tracking-[0.22em]",
                "transition-[transform,background-color,box-shadow] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#d86145] hover:shadow-[0_18px_36px_-24px_rgb(231_111_81_/_0.46)]",
              )}
            >
              Pogledaj dizajne
              <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                ↓
              </span>
            </PosterDesignsScrollButton>

            <span className="inline-flex min-h-12 items-center rounded-full border border-ink-soft/10 bg-paper-warm/78 px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft/50 shadow-[0_12px_28px_-24px_rgb(38_70_83_/_0.22)]">
              7 stilova + 1 custom opcija
            </span>
          </div>
        </div>
      </section>

      <section
        id="poster-designs"
        aria-labelledby="poster-design-grid-title"
        className="relative scroll-mt-24 bg-paper-warm md:scroll-mt-28"
      >
        <div className="mx-auto max-w-[1360px] px-6 py-12 md:px-10 md:py-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[640px]">
              <p className="caption text-accent">Izaberi stil</p>
              <h2
                id="poster-design-grid-title"
                className="mt-3 font-serif text-[clamp(30px,4vw,46px)] leading-[1.06] text-ink-soft"
              >
                Izaberi stil i nastavi na njegovu stranicu.
              </h2>
            </div>

            <p className="max-w-[34rem] font-serif text-[15px] leading-[1.6] text-ink-soft/70 md:text-[16px]">
              Izaberi stil koji ti najviše odgovara i otvori njegovu lokalnu
              product stranicu. Ako želiš poseban pravac, custom kartica vodi
              na formu za poster po želji.
            </p>
          </div>

          <div className="mt-8 grid justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {POSTER_DESIGN_CHOICES.map((choice) => (
              <DesignChoiceCard key={choice.slug} choice={choice} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function DesignChoiceCard({
  choice,
}: {
  choice: PosterDesignChoice;
}) {
  const isCustom = choice.variant === "custom";

  return (
    <Link
      href={choice.href}
      className={cn(
        "group flex h-full w-full max-w-[360px] flex-col overflow-hidden rounded-[24px] border",
        "transition-[transform,border-color,box-shadow,background-color] duration-[var(--duration-short)]",
        "[transition-timing-function:var(--ease-expo)] hover:-translate-y-1",
        isCustom
          ? "border-accent/34 bg-[linear-gradient(180deg,#fff8f1_0%,#f7ede3_100%)] shadow-[0_20px_42px_-28px_rgb(231_111_81_/_0.22)] hover:border-accent/58 hover:shadow-[0_28px_50px_-30px_rgb(231_111_81_/_0.32)]"
          : "border-ink-soft/10 bg-[linear-gradient(180deg,#fffaf5_0%,#f5eee4_100%)] shadow-[0_20px_42px_-32px_rgb(38_70_83_/_0.2)] hover:border-ink-soft/18 hover:shadow-[0_28px_50px_-30px_rgb(38_70_83_/_0.28)]",
      )}
      aria-label={`${choice.buttonLabel}: ${choice.title}`}
    >
      <div className="flex h-full flex-col p-4 md:p-5">
        <div
          className={cn(
            "relative aspect-[4/5] overflow-hidden rounded-[18px] border",
            isCustom
              ? "border-accent/20 bg-[linear-gradient(180deg,#fff7ef_0%,#f3e6d8_100%)]"
              : "border-ink-soft/10 bg-[linear-gradient(180deg,#f8f0e6_0%,#f3ebe0_100%)]",
          )}
        >
          {choice.image ? (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgb(255_255_255_/_0.56),transparent_36%),radial-gradient(circle_at_50%_85%,rgb(38_70_83_/_0.06),transparent_30%)]"
              />
              <Image
                src={choice.image.src}
                alt={choice.image.alt}
                fill
                sizes="(min-width: 1536px) 280px, (min-width: 1280px) 28vw, (min-width: 640px) 42vw, 92vw"
                className="object-contain p-4 transition-transform duration-[520ms] [transition-timing-function:var(--ease-expo)] group-hover:scale-[1.03]"
              />
            </>
          ) : (
            <CustomIdeaVisual />
          )}
        </div>

        <div className="mt-5 flex flex-1 flex-col">
          <p
            className={cn(
              "font-mono text-[11px] uppercase tracking-[0.16em]",
              isCustom ? "text-accent" : "text-ink-soft/46",
            )}
          >
            {isCustom ? "Poster po želji" : "Posterium stil"}
          </p>

          <h3 className="mt-3 font-serif text-[28px] leading-[1.08] text-ink-soft">
            {choice.title}
          </h3>

          <p className="mt-3 flex-1 font-serif text-[15px] leading-[1.62] text-ink-soft/74">
            {choice.description}
          </p>

          <span
            className={cn(
              "mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-5",
              "caption text-[12px] tracking-[0.22em]",
              "transition-[transform,background-color,border-color,color,box-shadow] duration-[var(--duration-short)]",
              "[transition-timing-function:var(--ease-expo)]",
              isCustom
                ? "border border-accent/30 bg-accent/10 text-accent group-hover:bg-accent group-hover:text-paper-warm group-hover:shadow-[0_16px_30px_-20px_rgb(231_111_81_/_0.44)]"
                : "bg-ink-soft text-paper-warm group-hover:bg-accent group-hover:shadow-[0_16px_30px_-20px_rgb(231_111_81_/_0.42)]",
            )}
          >
            {choice.buttonLabel}
            <span
              aria-hidden="true"
              className="ml-2 inline-block transition-transform duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

function CustomIdeaVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgb(231_111_81_/_0.22),transparent_22%),radial-gradient(circle_at_82%_20%,rgb(38_70_83_/_0.12),transparent_24%),linear-gradient(to_right,rgb(38_70_83_/_0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(38_70_83_/_0.05)_1px,transparent_1px)] bg-[size:auto,auto,26px_26px,26px_26px]"
      />

      <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft/56">
          Tvoja ideja
        </span>
        <span className="rounded-full border border-accent/26 bg-accent/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
          Custom
        </span>
      </div>

      <div className="absolute left-5 right-5 top-[24%] rounded-[18px] border border-ink-soft/10 bg-paper-warm/70 p-4 shadow-[0_16px_28px_-22px_rgb(38_70_83_/_0.18)] backdrop-blur-sm">
        <div className="h-2 w-20 rounded-full bg-accent/32" />
        <div className="mt-4 space-y-2">
          <div className="h-1.5 w-full rounded-full bg-ink-soft/12" />
          <div className="h-1.5 w-[88%] rounded-full bg-ink-soft/10" />
          <div className="h-1.5 w-[72%] rounded-full bg-ink-soft/10" />
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-5 grid grid-cols-2 gap-3">
        <div className="rounded-[14px] border border-ink-soft/10 bg-paper-warm/80 p-3">
          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-soft/50">
            Reference
          </div>
          <div className="mt-3 h-10 rounded-[10px] border border-ink-soft/10 bg-paper-cool" />
        </div>
        <div className="rounded-[14px] border border-accent/18 bg-accent/8 p-3">
          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-soft/50">
            Pravac
          </div>
          <div className="mt-3 h-10 rounded-[10px] border border-accent/20 bg-paper-warm/70" />
        </div>
      </div>
    </div>
  );
}
