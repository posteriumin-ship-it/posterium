import type { Metadata } from "next";
import Link from "next/link";
import { TrackedLink } from "@/components/analytics/TrackedLink";

export const metadata: Metadata = {
  title: "Printed custom car posters across Ex-YU",
  description:
    "Request a printed custom car poster across Ex-YU/Balkan. Print + Digital is available for supported local countries after manual review.",
};

export default function PrintedExYuPosterPage() {
  return (
    <main className="min-h-screen bg-paper-warm text-ink-soft">
      <section className="border-b border-ink-soft/8 bg-[linear-gradient(180deg,#fff5ea_0%,#f4ecdf_100%)]">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-20 md:px-10 md:py-24">
          <p className="caption text-accent">Printed across Ex-YU</p>
          <h1 className="display mt-4 max-w-[780px] font-serif text-[clamp(40px,8vw,76px)] text-ink-soft">
            Printed and framed custom car posters for Ex-YU.
          </h1>
          <p className="mt-5 max-w-[640px] font-serif text-[18px] leading-[1.62] text-ink-soft/76">
            Print + Digital is available for Serbia, Bosnia and Herzegovina,
            Croatia, Montenegro, Slovenia and North Macedonia. Kosovo is manual
            review / on request. Worldwide physical shipping is not available
            yet.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/posteri/napravi?offer=print-ex-yu"
              eventName="poster_cta_click"
              surface="poster-printed-ex-yu:start"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-warm transition-transform duration-[180ms] hover:-translate-y-0.5"
            >
              Start print request
              <span aria-hidden="true" className="ml-2">→</span>
            </TrackedLink>
            <Link
              href="/posteri/digital"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink-soft/14 px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-[180ms] hover:border-ink-soft/24"
            >
              Digital worldwide
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
