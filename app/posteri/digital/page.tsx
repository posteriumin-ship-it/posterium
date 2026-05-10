import type { Metadata } from "next";
import Link from "next/link";
import { TrackedLink } from "@/components/analytics/TrackedLink";

export const metadata: Metadata = {
  title: "Digital custom car poster",
  description:
    "Order a digital custom car poster from anywhere in the world. Receive print-ready files after manual review, preview and approval.",
};

export default function DigitalPosterPage() {
  return (
    <main className="min-h-screen bg-paper-warm text-ink-soft">
      <section className="border-b border-ink-soft/8 bg-[linear-gradient(180deg,#fff5ea_0%,#f4ecdf_100%)]">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-20 md:px-10 md:py-24">
          <p className="caption text-accent">Digital worldwide</p>
          <h1 className="display mt-4 max-w-[760px] font-serif text-[clamp(40px,8vw,76px)] text-ink-soft">
            Custom car poster files, delivered anywhere.
          </h1>
          <p className="mt-5 max-w-[620px] font-serif text-[18px] leading-[1.62] text-ink-soft/76">
            Send your car details and photo references. We review the brief,
            prepare a preview, then deliver print-ready digital files after
            manual approval and payment instructions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/posteri/napravi?offer=digital"
              eventName="poster_cta_click"
              surface="poster-digital:start"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-warm transition-transform duration-[180ms] hover:-translate-y-0.5"
            >
              Start digital request
              <span aria-hidden="true" className="ml-2">→</span>
            </TrackedLink>
            <Link
              href="/posteri/photo-guide"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink-soft/14 px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-[180ms] hover:border-ink-soft/24"
            >
              Photo guide
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
