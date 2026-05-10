import Link from "next/link";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";

const STRIP_ITEMS = [
  {
    label: "Osnova",
    value: "Dobra fotografija ili tačan model auta dovoljni su za početak.",
  },
  {
    label: "Izbor dizajna",
    value: "Biraš stil postera koji najbolje predstavlja tvoj automobil i utisak koji želiš na zidu.",
  },
  {
    label: "Pregled dizajna",
    value: "Pregled dizajna i manje dorade dolaze pre završne štampe i isporuke.",
  },
] as const;

export function QuickStartStrip() {
  return (
    <section className="relative border-y border-ink-soft/8 bg-paper-cool text-ink-soft">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-12 md:px-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_auto] lg:items-end">
          <div className="max-w-[760px]">
            <p className="caption text-accent">Pre nego što kreneš</p>
            <h2 className="font-serif display mt-4 text-[clamp(30px,4vw,50px)] text-ink-soft">
              Fotografija, izbor dizajna i pregled dizajna.
            </h2>
            <p className="mt-5 font-serif text-[17px] leading-[1.6] text-ink-soft/78">
              Dovoljna je jedna dobra fotografija ili tačan model auta. Posle
              toga biraš dizajn, dobijaš pregled i tek onda poster ide u
              završnu štampu.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <TrackedLink
              href={POSTER_ORDER_ROUTE}
              eventName="poster_cta_click"
              surface="poster-quick-start:start"
              className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-full px-5",
                "bg-ink-soft text-paper-warm",
                "caption text-[12px] tracking-[0.22em]",
                "transition-[transform,background-color] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-ink-deep",
              )}
            >
              Napravi poster
              <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                →
              </span>
            </TrackedLink>

            <Link
              href="/posteri/photo-guide"
              className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-full px-5",
                "border border-ink-soft/12 bg-paper-warm text-ink-soft",
                "caption text-[12px] tracking-[0.22em]",
                "transition-[transform,border-color] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ink-soft/24",
              )}
            >
              Vodič za fotografije
              <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STRIP_ITEMS.map((item) => (
            <article
              key={item.label}
              className={cn(
                "rounded-[3px] bg-paper-warm p-5 md:p-6",
                "ring-1 ring-inset ring-ink-soft/8",
                "shadow-[0_10px_24px_-22px_rgb(38_70_83_/_0.22)]",
              )}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
                {item.label}
              </p>
              <p className="mt-3 font-serif text-[15px] leading-[1.55] text-ink-soft/76">
                {item.value}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
