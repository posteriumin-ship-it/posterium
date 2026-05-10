import Link from "next/link";
import {
  LEGAL_POLICY_NOTICE,
  type LegalPolicyContent,
} from "@/content/legal-policies";

export function LegalPolicyPage({ policy }: { policy: LegalPolicyContent }) {
  return (
    <main className="min-h-screen bg-paper-warm text-ink-soft">
      <section className="border-b border-ink-soft/8 bg-[linear-gradient(180deg,#fff5ea_0%,#f4ecdf_100%)]">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <p className="caption text-accent">{policy.eyebrow}</p>
          <h1 className="display mt-4 max-w-[820px] font-serif text-[clamp(40px,8vw,76px)] text-ink-soft">
            {policy.title}
          </h1>
          <p className="mt-5 max-w-[680px] font-serif text-[18px] leading-[1.62] text-ink-soft/76">
            {policy.description}
          </p>
          <div className="mt-8 max-w-[760px] rounded-[4px] border border-accent/24 bg-accent/8 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {LEGAL_POLICY_NOTICE}
            </p>
            <p className="mt-3 font-serif text-[15px] leading-[1.56] text-ink-soft/72">
              These pages summarize Posterium&apos;s current custom poster
              flow, digital delivery, regional print limits and manual payment
              handling.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--container-page)] px-6 py-12 md:px-10 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,760px)] lg:gap-12">
          <aside className="lg:sticky lg:top-24 self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/44">
              Status
            </p>
            <p className="mt-3 font-serif text-[17px] leading-[1.45] text-ink-soft">
              {policy.updatedLabel}
            </p>
            <Link
              href="/posteri/help"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-ink-soft/12 px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/62 transition-colors hover:border-ink-soft/22 hover:text-ink-soft"
            >
              Contact / help
              <span aria-hidden="true" className="ml-2">
                -&gt;
              </span>
            </Link>
          </aside>

          <div className="space-y-6">
            {policy.sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[4px] border border-ink-soft/10 bg-paper-cool p-5 md:p-6"
              >
                <h2 className="font-serif text-[28px] leading-[1.12] text-ink-soft md:text-[34px]">
                  {section.title}
                </h2>
                <div className="mt-5 space-y-4">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="font-serif text-[16px] leading-[1.62] text-ink-soft/76 md:text-[17px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
