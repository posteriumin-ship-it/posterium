import Link from "next/link";

interface HelpFaqItem {
  question: string;
  answer: readonly string[];
}

interface HelpFaqGroup {
  title: string;
  items: readonly HelpFaqItem[];
}

export interface PosterHelpPageProps {
  hero: {
    title: string;
    paragraphs: readonly string[];
    boldLine: string;
    cta: { label: string; href: string };
  };
  groups: readonly HelpFaqGroup[];
  contact: {
    title: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    email: string;
    emailHref: string;
  };
}

export function PosterHelpPage({ hero, groups, contact }: PosterHelpPageProps) {
  return (
    <main className="bg-paper-warm text-ink-soft">
      <div className="mx-auto max-w-[860px] px-6 py-16 md:px-10 md:py-20">

        {/* Hero blok */}
        <div className="rounded-2xl bg-[#edf1f3] px-8 py-10 md:px-12 md:py-14">
          <h1 className="font-serif display text-[clamp(36px,5.5vw,52px)] text-ink-soft">
            {hero.title}
          </h1>
          <div className="mt-5 space-y-3">
            {hero.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-sans text-[16px] leading-[1.65] text-ink-soft/80"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-5 font-sans font-semibold text-[16px] leading-[1.5] text-ink-soft">
            {hero.boldLine}
          </p>
          <div className="mt-8">
            <Link
              href={hero.cta.href}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-ink-soft px-6 caption text-[12px] tracking-[0.22em] text-paper-warm transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-ink-deep"
            >
              {hero.cta.label}
              <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* FAQ grupe */}
        <div className="mt-16 space-y-14">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="font-serif text-[clamp(28px,4.5vw,40px)] leading-[1.1] text-ink-soft">
                {group.title}
              </h2>
              <div className="mt-6 border-t border-ink-soft/10">
                {group.items.map((item) => (
                  <FaqAccordionItem key={item.question} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Kontakt sekcija */}
        <div className="mt-16 border-t border-ink-soft/10 pt-14">
          <h2 className="font-serif text-[clamp(28px,4.5vw,40px)] leading-[1.1] text-ink-soft">
            {contact.title}
          </h2>
          <p className="mt-5 font-sans text-[16px] leading-[1.65] text-ink-soft/80">
            {contact.body}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href={contact.ctaHref}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-ink-soft px-6 caption text-[12px] tracking-[0.22em] text-paper-warm transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-ink-deep"
            >
              {contact.ctaLabel}
              <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                →
              </span>
            </Link>
            <a
              href={contact.emailHref}
              className="inline-flex min-h-11 items-center font-sans text-[15px] text-ink-soft/70 underline underline-offset-4 transition-colors duration-[120ms] hover:text-ink-soft"
            >
              {contact.email}
            </a>
          </div>
        </div>

      </div>
    </main>
  );
}

function FaqAccordionItem({ item }: { item: HelpFaqItem }) {
  return (
    <details className="group border-b border-ink-soft/10">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 md:py-5">
        <span className="font-sans text-[15px] leading-[1.4] text-ink-soft">
          {item.question}
        </span>
        <ChevronIcon />
      </summary>
      <div className="space-y-3 pb-5 pt-1">
        {item.answer.map((paragraph) => (
          <p
            key={paragraph}
            className="font-sans text-[15px] leading-[1.65] text-ink-soft/76"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </details>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 text-ink-soft/40 transition-transform duration-200 group-open:-rotate-180"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
