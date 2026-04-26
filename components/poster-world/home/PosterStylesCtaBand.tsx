import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { STYLES_SHOWCASE_CTA } from "./content";

export function PosterStylesCtaBand() {
  return (
    <div className="relative bg-paper-warm text-ink-soft">
      <div className="mx-auto max-w-[var(--container-page)] px-6 pb-14 pt-8 md:px-10 md:pb-16 md:pt-10">
        <div className="mx-auto max-w-[880px] border-t border-ink-soft/10 pt-8 text-center md:pt-10">
          <p className="caption text-accent">{STYLES_SHOWCASE_CTA.eyebrow}</p>
          <h2 className="poster-home-display-serif mx-auto mt-4 max-w-[760px] font-serif text-[clamp(32px,7vw,52px)] text-ink-soft md:text-[clamp(38px,4.2vw,58px)]">
            {STYLES_SHOWCASE_CTA.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] font-serif text-[16px] leading-[1.62] text-ink-soft/72 md:text-[17px]">
            {STYLES_SHOWCASE_CTA.body}
          </p>

          <div className="mt-7 flex justify-center">
            <Link
              href={STYLES_SHOWCASE_CTA.action.href}
              className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-full px-6",
                "bg-accent text-paper-warm",
                "caption text-[12px] tracking-[0.22em]",
                "transition-[transform,background-color] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-accent-soft",
              )}
            >
              {STYLES_SHOWCASE_CTA.action.label}
              <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
