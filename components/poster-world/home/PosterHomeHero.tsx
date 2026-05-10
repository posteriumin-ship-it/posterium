import Link from "next/link";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";
import { PosterHeroShowcase } from "./PosterHeroShowcase";

export function PosterHomeHero() {
  return (
    <section
      id="poster-home-hero-section"
      data-poster-home-hero
      aria-labelledby="poster-home-hero"
      className={cn(
        "relative -mt-16 min-h-[100svh] overflow-hidden bg-paper-warm pt-16 text-ink-soft",
        "md:-mt-[72px] md:pt-[72px]",
      )}
    >
      <PosterHeroShowcase />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          "bg-[linear-gradient(to_bottom,rgb(18_32_38_/_0.5)_0%,rgb(18_32_38_/_0.16)_18%,transparent_38%),linear-gradient(90deg,rgb(255_245_234_/_0.98)_0%,rgb(255_245_234_/_0.94)_46%,rgb(255_245_234_/_0.68)_74%,rgb(255_245_234_/_0.22)_100%)]",
          "md:bg-[linear-gradient(to_bottom,rgb(18_32_38_/_0.52)_0%,rgb(18_32_38_/_0.12)_16%,transparent_34%),linear-gradient(90deg,rgb(255_245_234_/_0.92)_0%,rgb(255_245_234_/_0.78)_30%,rgb(255_245_234_/_0.26)_54%,rgb(255_245_234_/_0.02)_76%)]",
        )}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_24%,rgb(231_111_81_/_0.16),transparent_24%),radial-gradient(circle_at_84%_18%,rgb(38_70_83_/_0.1),transparent_26%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-64px)] max-w-[var(--container-page)] items-end px-6 pb-10 pt-24 md:min-h-[calc(100svh-72px)] md:px-10 md:pb-16 md:pt-28 lg:pb-20">
        <div className="max-w-[min(100%,560px)]">
          <p className="caption text-accent">Posterium custom studio</p>
          <h1
            id="poster-home-hero"
            className="display poster-home-display-serif mt-4 font-serif text-[clamp(42px,10vw,66px)] text-ink-soft md:mt-5 md:text-[clamp(56px,5.2vw,82px)]"
          >
            Custom car posters
            <br />
            from your photo.
          </h1>
          <p className="mt-5 max-w-[34rem] font-serif text-[17px] leading-[1.58] text-ink-soft/82 md:mt-6 md:text-[19px]">
            Digital download anywhere in the world. Printed & framed posters
            available across Ex-YU.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-9 md:gap-4">
            <TrackedLink
              href={POSTER_ORDER_ROUTE}
              eventName="poster_cta_click"
              surface="poster-home-hero:start"
              className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-full px-6",
                "bg-accent text-paper-warm",
                "caption text-[12px] tracking-[0.22em]",
                "transition-[transform,background-color] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-accent-soft",
              )}
            >
              Start your poster
              <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                →
              </span>
            </TrackedLink>

            <Link
              href="#poster-home-process-section"
              className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-full px-6",
                "border border-ink-soft/14 bg-paper-warm/58 text-ink-soft",
                "caption text-[12px] tracking-[0.22em]",
                "transition-[transform,border-color,background-color] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ink-soft/20 hover:bg-paper-warm",
              )}
            >
              How it works
              <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                →
              </span>
            </Link>
          </div>

          <div
            aria-label="Kako funkcioniše Posterium"
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 md:mt-10"
          >
            {[
              { step: "01", label: "Upload your photo" },
              { step: "02", label: "Free preview" },
              { step: "03", label: "Digital or print" },
            ].map(({ step, label }, index, arr) => (
              <span key={step} className="flex items-center gap-x-3">
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent/72">
                    {step}
                  </span>
                  <span className="font-serif text-[13px] text-ink-soft/58 md:text-[14px]">
                    {label}
                  </span>
                </span>
                {index < arr.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-[11px] text-ink-soft/28"
                  >
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
