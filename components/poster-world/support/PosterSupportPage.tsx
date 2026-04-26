import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface SupportAction {
  label: string;
  href: string;
  external?: boolean;
}

interface SupportOverviewItem {
  label: string;
  value: string;
}

interface SupportHighlight {
  eyebrow: string;
  title: string;
  body: string;
}

interface SupportSection {
  eyebrow: string;
  title: string;
  body: string[];
  bullets?: string[];
  note?: string;
}

export interface PosterSupportPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  summary: string;
  overviewTitle: string;
  overviewItems: SupportOverviewItem[];
  primaryAction: SupportAction;
  secondaryAction?: SupportAction;
  highlights: SupportHighlight[];
  sections: SupportSection[];
  footerNote?: string;
}

export function PosterSupportPage({
  eyebrow,
  title,
  intro,
  summary,
  overviewTitle,
  overviewItems,
  primaryAction,
  secondaryAction,
  highlights,
  sections,
  footerNote,
}: PosterSupportPageProps) {
  return (
    <main className="w-full bg-paper-warm text-ink-soft">
      <section className="relative">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_360px] lg:gap-12">
            <div className="max-w-[760px]">
              <p className="caption text-accent">{eyebrow}</p>
              <h1 className="font-serif display mt-5 text-[clamp(40px,6vw,82px)] text-ink-soft">
                {title}
              </h1>
              <p className="mt-8 max-w-[64ch] font-serif text-[18px] leading-[1.6] text-ink-soft/80">
                {intro}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <SupportActionLink
                  action={primaryAction}
                  variant="primary"
                />
                {secondaryAction && (
                  <SupportActionLink
                    action={secondaryAction}
                    variant="secondary"
                  />
                )}
              </div>
            </div>

            <aside
              className={cn(
                "self-start rounded-[3px] bg-paper-cool p-7 md:p-8",
                "ring-1 ring-inset ring-ink-soft/8",
                "shadow-[0_12px_32px_-24px_rgb(38_70_83_/_0.22)]",
              )}
            >
              <p className="caption text-accent">{overviewTitle}</p>
              <p className="mt-5 font-serif text-[16px] leading-[1.6] text-ink-soft/78">
                {summary}
              </p>

              <dl className="mt-8 space-y-5">
                {overviewItems.map((item) => (
                  <div key={item.label} className="border-t border-ink-soft/8 pt-5 first:border-t-0 first:pt-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
                      {item.label}
                    </dt>
                    <dd className="mt-2 font-serif text-[17px] leading-[1.45] text-ink-soft">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="relative bg-paper-cool">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-18">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {highlights.map((highlight) => (
              <article
                key={`${highlight.eyebrow}-${highlight.title}`}
                className={cn(
                  "rounded-[3px] bg-paper-warm p-7 md:p-8",
                  "ring-1 ring-inset ring-ink-soft/8",
                  "shadow-[0_12px_32px_-24px_rgb(38_70_83_/_0.18)]",
                )}
              >
                <p className="caption text-accent">{highlight.eyebrow}</p>
                <h2 className="mt-4 font-serif text-[28px] leading-[1.15] text-ink-soft">
                  {highlight.title}
                </h2>
                <p className="mt-4 font-serif text-[15px] leading-[1.6] text-ink-soft/74">
                  {highlight.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            {sections.map((section) => (
              <article
                key={`${section.eyebrow}-${section.title}`}
                className={cn(
                  "rounded-[3px] bg-paper-warm p-8 md:p-10",
                  "ring-1 ring-inset ring-ink-soft/8",
                  "shadow-[0_12px_32px_-24px_rgb(38_70_83_/_0.16)]",
                )}
              >
                <p className="caption text-accent">{section.eyebrow}</p>
                <h2 className="font-serif display mt-4 text-[clamp(28px,4vw,44px)] text-ink-soft">
                  {section.title}
                </h2>

                <div className="mt-6 space-y-4 font-serif text-[16px] leading-[1.65] text-ink-soft/78">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 font-serif text-[16px] leading-[1.55] text-ink-soft/82"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[10px] inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  <p className="font-mono mt-8 text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
                    {section.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-ink-soft text-paper-warm">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-[680px]">
              <p className="caption text-accent-soft">Posterium · Support</p>
              <h2 className="font-serif display mt-4 text-[clamp(34px,5vw,62px)] text-paper-warm">
                Sledeći korak ostaje jasan.
              </h2>
              <p className="mt-6 font-serif text-[17px] leading-[1.6] text-paper-warm/78">
                Stranica treba da skine neizvesnost, ne da doda još jedan sloj
                buke. Zato svaki put vodi ili nazad na start, ili ka sledećem
                korisnom koraku.
              </p>
              {footerNote && (
                <p className="font-mono mt-8 text-[11px] uppercase tracking-[0.14em] text-paper-warm/48">
                  {footerNote}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <SupportActionLink
                action={primaryAction}
                variant="darkPrimary"
              />
              {secondaryAction && (
                <SupportActionLink
                  action={secondaryAction}
                  variant="darkSecondary"
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function SupportActionLink({
  action,
  variant,
}: {
  action: SupportAction;
  variant: "primary" | "secondary" | "darkPrimary" | "darkSecondary";
}) {
  const className = cn(
    "inline-flex min-h-12 items-center justify-center rounded-full px-5",
    "caption text-[12px] tracking-[0.22em]",
    "transition-[transform,background-color,color,border-color] duration-[var(--duration-short)]",
    "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
    variant === "primary" &&
      "bg-ink-soft text-paper-warm hover:bg-ink-deep",
    variant === "secondary" &&
      "border border-ink-soft/12 bg-paper-warm text-ink-soft hover:border-ink-soft/24",
    variant === "darkPrimary" &&
      "bg-paper-warm text-ink-soft hover:bg-paper-cool",
    variant === "darkSecondary" &&
      "border border-paper-warm/16 bg-paper-warm/0 text-paper-warm hover:border-paper-warm/28 hover:bg-paper-warm/6",
  );

  if (action.external) {
    return (
      <a href={action.href} className={className}>
        {action.label}
        <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
          ↗
        </span>
      </a>
    );
  }

  return (
    <Link href={action.href} className={className}>
      {action.label}
      <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
        →
      </span>
    </Link>
  );
}
