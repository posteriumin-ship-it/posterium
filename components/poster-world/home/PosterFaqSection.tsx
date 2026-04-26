import Link from "next/link";
import { FAQ_ITEMS } from "./content";

export function PosterFaqSection() {
  return (
    <section
      id="poster-home-faq-section"
      aria-labelledby="poster-faq"
      className="relative scroll-mt-24 bg-paper-warm text-ink-soft md:scroll-mt-28"
    >
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-20 md:px-10 md:py-24 lg:py-28">
        <div className="grid gap-y-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,0.98fr)] lg:gap-x-[clamp(56px,7vw,120px)] lg:items-start">
          <div className="max-w-[560px]">
            <p className="caption text-accent">FAQ</p>
            <h2
              id="poster-faq"
              className="poster-home-display-caps mt-4 font-display text-[clamp(34px,10vw,60px)] uppercase md:text-[clamp(38px,5vw,70px)]"
            >
              Pitanja koja
              <br />
              najčešće stoje
              <br />
              pre starta.
            </h2>
            <p className="mt-6 max-w-[34rem] font-serif text-[16px] leading-[1.62] text-ink-soft/74 md:text-[17px]">
              Ovaj FAQ ostaje kratak i operativan. Sve duže teme i dalje žive
              u help centru, ali glavne blokade skidamo odmah na stranici.
            </p>

            <div className="mt-8 md:mt-10">
              <Link
                href="/posteri/help"
                className="group inline-flex min-h-12 items-center justify-center rounded-full border border-ink-soft/12 bg-paper-cool/84 px-6 text-ink-soft shadow-[0_10px_28px_-24px_rgb(38_70_83_/_0.18)] transition-[transform,border-color,background-color,box-shadow] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ink-soft/22 hover:bg-paper-cool hover:shadow-[0_18px_34px_-24px_rgb(38_70_83_/_0.24)]"
              >
                <span className="caption text-[12px] tracking-[0.22em]">
                  Otvori help centar
                </span>
                <span
                  aria-hidden="true"
                  className="ml-2 text-[13px] leading-none transition-transform duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="grid w-full min-w-0 gap-4 md:gap-5 lg:ml-auto lg:max-w-[760px] lg:pt-4 xl:pt-6">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group w-full min-w-0 rounded-[26px] border border-ink-soft/8 bg-paper-cool px-5 py-5 shadow-[0_18px_40px_-36px_rgb(38_70_83_/_0.25)] md:px-6 md:py-6"
              >
                <summary className="w-full cursor-pointer list-none">
                  <div className="flex w-full min-w-0 items-start justify-between gap-6">
                    <div className="min-w-0 flex-1">
                      <p className="caption text-accent">{item.note}</p>
                      <h3 className="mt-4 font-serif text-[22px] leading-[1.12] text-ink-soft md:text-[26px]">
                        {item.question}
                      </h3>
                    </div>
                    <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-soft/10 text-[20px] leading-none text-ink-soft/62 transition-transform duration-[280ms] group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-6 w-full max-w-[60ch] min-w-0 font-serif text-[15px] leading-[1.68] text-ink-soft/76 md:text-[16px]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
