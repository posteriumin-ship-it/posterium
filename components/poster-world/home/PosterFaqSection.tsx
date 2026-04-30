"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { FAQ_ITEMS } from "./content";

export function PosterFaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = FAQ_ITEMS[activeIndex];

  return (
    <section
      id="poster-home-faq-section"
      aria-labelledby="poster-faq"
      className="relative scroll-mt-24 bg-paper-warm text-ink-soft md:scroll-mt-28"
    >
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-20 md:px-10 md:py-24 lg:py-28">

        {/* Section header */}
        <div className="mb-10 md:mb-12">
          <p className="caption text-accent">FAQ</p>
          <h2
            id="poster-faq"
            className="mt-4 font-serif text-[clamp(30px,5.5vw,54px)] leading-[1.1] text-ink-soft"
          >
            Pitanja koja najčešće stoje
            <br className="hidden sm:block" /> pre starta.
          </h2>
          <p className="mt-5 max-w-[46ch] font-serif text-[16px] leading-[1.62] text-ink-soft/72 md:text-[17px]">
            Kratak i operativan pregled. Sve duže teme žive u help centru,
            ali glavne blokade skidamo odmah ovde.
          </p>
        </div>

        {/* Interactive two-column layout */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-10">

          {/* Left: question list */}
          <div>
            <ul className="space-y-2" role="listbox" aria-label="FAQ pitanja">
              {FAQ_ITEMS.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <li key={item.question} role="option" aria-selected={isActive}>
                    <button
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 rounded-[4px] border px-5 py-4 text-left",
                        "transition-[background-color,border-color,color,box-shadow,transform] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)]",
                        "hover:-translate-y-[1px]",
                        isActive
                          ? "border-transparent bg-ink-soft text-paper-warm shadow-[0_18px_44px_-20px_rgb(38_70_83_/_0.38)]"
                          : "border-ink-soft/10 bg-paper-cool text-ink-soft hover:border-ink-soft/18 hover:bg-paper-cool",
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        {item.note && (
                          <p
                            className={cn(
                              "caption mb-[6px] text-[11px] tracking-[0.18em]",
                              isActive ? "text-paper-warm/50" : "text-accent",
                            )}
                          >
                            {item.note}
                          </p>
                        )}
                        <span className="font-serif text-[18px] leading-[1.2] md:text-[20px]">
                          {item.question}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[15px] leading-none",
                          isActive
                            ? "border-paper-warm/18 text-paper-warm/58"
                            : "border-ink-soft/12 text-ink-soft/46",
                        )}
                      >
                        {isActive ? "–" : "+"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <Link
                href="/posteri/help"
                className="group inline-flex min-h-11 items-center justify-center rounded-full border border-ink-soft/12 bg-paper-cool/84 px-6 text-ink-soft shadow-[0_8px_24px_-18px_rgb(38_70_83_/_0.16)] transition-[transform,border-color,background-color,box-shadow] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ink-soft/22 hover:bg-paper-cool hover:shadow-[0_14px_30px_-18px_rgb(38_70_83_/_0.22)]"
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

          {/* Right: answer panel */}
          <div className="lg:sticky lg:top-28">
            <div className="rounded-[4px] border border-ink-soft/8 bg-paper-cool p-8 shadow-[0_24px_60px_-28px_rgb(38_70_83_/_0.2)] md:p-10">
              <p className="caption text-accent">{active.note}</p>
              <h3 className="mt-4 font-serif text-[clamp(22px,3.5vw,36px)] leading-[1.12] text-ink-soft">
                {active.question}
              </h3>
              <div className="mt-5 h-px bg-ink-soft/8" />
              <p className="mt-6 font-serif text-[16px] leading-[1.72] text-ink-soft/76 md:text-[17px]">
                {active.answer}
              </p>

              {/* Question counter */}
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft/36">
                {activeIndex + 1} / {FAQ_ITEMS.length}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
