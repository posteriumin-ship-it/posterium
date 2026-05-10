import Link from "next/link";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";

/**
 * Chapter 7 — Call to act.
 */
export function Chapter7CTA() {
  return (
    <section
      aria-labelledby="posterium-cta"
      className="relative w-full bg-paper-warm text-ink-soft"
    >
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="caption text-accent">Korak 06</p>
          <h2
            id="posterium-cta"
            className="font-serif display mt-4 text-[clamp(36px,5vw,68px)]"
          >
            Spreman za svoj poster po meri.
          </h2>
          <p className="mt-6 font-serif text-[17px] leading-[1.55] text-ink-soft/75">
            Počni izborom dizajna koji najbolje predstavlja tvoj automobil.
            Posle toga dolaze fotografija, pregled dizajna i završna štampa.
            Ako prvo želiš da proveriš kadar, vodič za fotografije je pravi
            sledeći korak.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[820px] grid-cols-1 gap-6 md:mt-14 md:grid-cols-2 md:gap-8">
          <CtaCard
            primary
            eyebrow="Napravi poster"
            title="Počni izborom dizajna."
            body="Pogledaj šta treba da pripremiš, kako izgleda izbor dizajna i kada dobijaš pregled pre završne štampe."
            meta="Start · stil, fotografija, pregled"
            cta="Napravi poster"
            href={POSTER_ORDER_ROUTE}
          />
          <CtaCard
            eyebrow="Vodič za fotografije"
            title="Proveri fotografiju."
            body="Ako želiš više sigurnosti pre starta, vodič ti pokazuje kakav kadar, svetlo i ugao najviše pomažu."
            meta="Vodič · kadar i svetlo"
            cta="Otvori vodič"
            href="/posteri/photo-guide"
          />
        </div>

        <p className="font-mono mt-16 text-center text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
          Posterium · izbor dizajna · pregled dizajna · završna štampa
        </p>
      </div>
    </section>
  );
}

function CtaCard({
  eyebrow,
  title,
  body,
  meta,
  cta,
  href,
  primary = false,
}: {
  eyebrow: string;
  title: string;
  body: string;
  meta: string;
  cta: string;
  href: string;
  primary?: boolean;
}) {
  const content = (
    <>
      <p
        className={cn(
          "caption",
          primary ? "text-accent" : "text-ink-soft/60",
        )}
      >
        {eyebrow}
      </p>
      <h3 className="font-serif mt-4 text-[28px] leading-[1.1] text-ink-soft">
        {title}
      </h3>
      <p className="mt-4 font-serif text-[15px] leading-[1.55] text-ink-soft/75">
        {body}
      </p>
      <div className="mt-8 flex items-center justify-between gap-4">
        <span
          className={cn(
            "font-sans text-[14px] font-medium",
            primary ? "text-accent" : "text-ink-soft",
          )}
        >
          {cta}
          <span
            aria-hidden="true"
            className="ml-2 inline-block transition-transform duration-[var(--duration-short)] group-hover:translate-x-1"
          >
            →
          </span>
        </span>
        <span className="font-mono text-right text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
          {meta}
        </span>
      </div>
    </>
  );
  const className = cn(
    "group relative flex h-full flex-col rounded-[3px] bg-paper-cool",
    "p-8 md:p-10",
    "transition-[transform,box-shadow,border-color] duration-[var(--duration-medium)]",
    "[transition-timing-function:var(--ease-expo)]",
    "hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-40px_rgb(38_70_83_/_0.45)]",
    primary
      ? "ring-1 ring-inset ring-accent/70"
      : "ring-1 ring-inset ring-ink-soft/10 hover:ring-ink-soft/20",
  );

  if (href === POSTER_ORDER_ROUTE) {
    return (
      <TrackedLink
        href={href}
        eventName="poster_cta_click"
        surface="poster-chapter-cta:start"
        className={className}
      >
        {content}
      </TrackedLink>
    );
  }

  return (
    <Link
      href={href}
      className={className}
    >
      {content}
    </Link>
  );
}
