import Link from "next/link";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";
import { PosterFrame } from "../poster/PosterFrame";

export function PosterFinalCtaSection() {
  return (
    <section
      id="poster-home-cta-section"
      aria-labelledby="poster-final-cta"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#171a1f_0%,#0f1013_100%)] text-paper-warm md:scroll-mt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_24%,rgb(231_111_81_/_0.2),transparent_24%),radial-gradient(circle_at_86%_14%,rgb(244_162_97_/_0.12),transparent_20%)]"
      />
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.78fr)] lg:items-center">
          <div className="max-w-[680px]">
            <p className="caption text-accent-soft">Završni korak</p>
            <h2
              id="poster-final-cta"
              className="poster-home-display-caps mt-4 max-w-full font-display text-[30px] uppercase min-[390px]:text-[32px] min-[430px]:text-[34px] md:text-[clamp(42px,5vw,82px)]"
            >
              Ako auto već vidiš na zidu,
              <br />
              ne ostavljaj ga u skici.
            </h2>
            <p className="mt-5 max-w-[44rem] font-serif text-[16px] leading-[1.6] text-paper-warm/74 md:text-[18px]">
              Sledeći korak je jednostavan: stil, fotografija ili tačan model
              auta, podaci za isporuku i način plaćanja. Porudžbina ostaje
              jasna od prvog klika do pregleda dizajna.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10 md:gap-4">
              <TrackedLink
                href={POSTER_ORDER_ROUTE}
                eventName="poster_cta_click"
                surface="poster-home-final:start"
                className={cn(
                  "inline-flex min-h-12 items-center justify-center rounded-full px-6",
                  "bg-accent text-paper-warm",
                  "caption text-[12px] tracking-[0.22em]",
                  "transition-[transform,background-color] duration-[var(--duration-short)]",
                  "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-accent-soft",
                )}
              >
                Započni porudžbinu
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  →
                </span>
              </TrackedLink>
              <Link
                href="/posteri/help"
                className={cn(
                  "inline-flex min-h-12 items-center justify-center rounded-full px-6",
                  "border border-paper-warm/14 bg-paper-warm/0 text-paper-warm",
                  "caption text-[12px] tracking-[0.22em]",
                  "transition-[transform,border-color,background-color] duration-[var(--duration-short)]",
                  "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-paper-warm/24 hover:bg-paper-warm/6",
                )}
              >
                Otvori help centar
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-[min(92%,300px)] md:w-[min(100%,360px)]">
            <div className="absolute -inset-3 rounded-[40px] bg-[radial-gradient(circle_at_50%_35%,rgb(231_111_81_/_0.2),transparent_58%)] md:-inset-6" />
            <PosterFrame
              phase="final"
              className="relative w-full rounded-[16px] rotate-[4deg] shadow-[0_40px_80px_-42px_rgb(0_0_0_/_0.86)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
