"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface HomeSectionLink {
  id: string;
  label: string;
}

const HOME_SECTION_LINKS: readonly HomeSectionLink[] = [
  { id: "poster-home-hero-section", label: "Početak" },
  { id: "poster-home-styles-section", label: "Stilovi" },
  { id: "poster-home-process-section", label: "Proces" },
  { id: "poster-home-proof-section", label: "Utisci" },
  { id: "poster-home-faq-section", label: "FAQ" },
  { id: "poster-home-brand-section", label: "O nama" },
];

const ITEM_HEIGHT = 38;
const RAIL_GAP = 12;
const INDICATOR_SIZE = 12;
const MARKER_SIZE = 6;
const RAIL_PADDING = 8;
const ITEM_STEP = ITEM_HEIGHT + RAIL_GAP;
const INDICATOR_OFFSET =
  RAIL_PADDING + ITEM_HEIGHT / 2 - INDICATOR_SIZE / 2;
const MARKER_OFFSET = INDICATOR_SIZE / 2 - MARKER_SIZE / 2;

export function PosterHomeFloatingNav() {
  const [activeSection, setActiveSection] = useState(HOME_SECTION_LINKS[0].id);
  const [indicatorProgress, setIndicatorProgress] = useState(0);
  const [showRail, setShowRail] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [railHovered, setRailHovered] = useState(false);
  const [flashLabel, setFlashLabel] = useState(HOME_SECTION_LINKS[0].id);
  const indicatorProgressRef = useRef(0);
  const targetProgressRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let scrollRafId = 0;
    let indicatorRafId = 0;
    const sections = HOME_SECTION_LINKS.map(({ id }) =>
      document.getElementById(id),
    ).filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const setIndicator = (value: number) => {
      indicatorProgressRef.current = value;
      setIndicatorProgress((current) =>
        Math.abs(current - value) < 0.001 ? current : value,
      );
    };

    const animateIndicator = () => {
      const current = indicatorProgressRef.current;
      const target = targetProgressRef.current;
      const next = current + (target - current) * 0.22;

      if (Math.abs(target - next) < 0.003) {
        setIndicator(target);
        indicatorRafId = 0;
        return;
      }

      setIndicator(next);
      indicatorRafId = window.requestAnimationFrame(animateIndicator);
    };

    const setProgressTarget = (value: number) => {
      targetProgressRef.current = value;

      if (reducedMotion) {
        if (indicatorRafId) {
          window.cancelAnimationFrame(indicatorRafId);
          indicatorRafId = 0;
        }
        setIndicator(value);
        return;
      }

      if (!indicatorRafId) {
        indicatorRafId = window.requestAnimationFrame(animateIndicator);
      }
    };

    const sync = () => {
      const scrollY = window.scrollY;
      const nextShowRail = scrollY > Math.max(320, window.innerHeight * 0.36);
      const nextShowScrollTop = scrollY > Math.max(620, window.innerHeight * 0.72);

      setShowRail((current) =>
        current === nextShowRail ? current : nextShowRail,
      );
      setShowScrollTop((current) =>
        current === nextShowScrollTop ? current : nextShowScrollTop,
      );

      const referenceY = scrollY + window.innerHeight * 0.3;
      const anchors = sections.map((section) => {
        const rect = section.getBoundingClientRect();
        return (
          scrollY +
          rect.top +
          Math.min(rect.height * 0.38, window.innerHeight * 0.24)
        );
      });

      let nextProgress = 0;

      if (anchors.length > 1) {
        if (referenceY <= anchors[0]) {
          nextProgress = 0;
        } else if (referenceY >= anchors[anchors.length - 1]) {
          nextProgress = anchors.length - 1;
        } else {
          for (let index = 0; index < anchors.length - 1; index += 1) {
            const start = anchors[index] ?? 0;
            const end = anchors[index + 1] ?? start;

            if (referenceY >= start && referenceY <= end) {
              const span = Math.max(1, end - start);
              nextProgress = index + (referenceY - start) / span;
              break;
            }
          }
        }
      }

      setProgressTarget(nextProgress);

      const activeIndex = Math.max(
        0,
        Math.min(
          HOME_SECTION_LINKS.length - 1,
          Math.round(nextProgress),
        ),
      );
      const nextActive = HOME_SECTION_LINKS[activeIndex]?.id ?? HOME_SECTION_LINKS[0].id;
      setActiveSection((current) => (current === nextActive ? current : nextActive));
    };

    const schedule = () => {
      if (scrollRafId) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = 0;
        sync();
      });
    };

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      if (indicatorRafId) window.cancelAnimationFrame(indicatorRafId);
    };
  }, [reducedMotion]);

  useEffect(() => {
    setFlashLabel(activeSection);
    const timer = window.setTimeout(() => {
      setFlashLabel((current) => (current === activeSection ? "" : current));
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [activeSection]);

  const indicatorY = indicatorProgress * ITEM_STEP + INDICATOR_OFFSET;
  const behavior = reducedMotion ? "auto" : "smooth";

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior, block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior });
  };

  return (
    <>
      <nav
        aria-label="Sekcije na /posteri home"
        className={cn(
          "pointer-events-none fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block",
          "transition-[opacity,transform] duration-[280ms]",
          "[transition-timing-function:var(--ease-expo)]",
          showRail ? "opacity-100" : "-translate-x-2 opacity-0",
        )}
      >
        <div
          className="pointer-events-auto relative"
          onMouseEnter={() => setRailHovered(true)}
          onMouseLeave={() => setRailHovered(false)}
        >
          <div
            aria-hidden="true"
            className="absolute bottom-[27px] left-[5.5px] top-[27px] w-px bg-ink-soft/16"
          />
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 rounded-full border border-accent/42 bg-accent shadow-[0_0_0_4px_rgb(231_111_81_/_0.12)] will-change-transform"
            style={{
              width: `${INDICATOR_SIZE}px`,
              height: `${INDICATOR_SIZE}px`,
              transform: `translateY(${indicatorY}px)`,
            }}
          />

          <div className="relative flex flex-col gap-3 py-2">
            {HOME_SECTION_LINKS.map((section) => {
              const active = section.id === activeSection;
              const labelVisible = railHovered || flashLabel === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className="group relative flex h-[38px] items-center pl-6 pr-2 text-left"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1/2 -translate-y-1/2 rounded-full border transition-colors duration-[220ms]",
                      active
                        ? "border-accent/70 bg-accent/34"
                        : "border-ink-soft/24 bg-paper-warm group-hover:border-accent/44 group-hover:bg-accent/16",
                    )}
                    style={{
                      left: `${MARKER_OFFSET}px`,
                      width: `${MARKER_SIZE}px`,
                      height: `${MARKER_SIZE}px`,
                    }}
                  />
                  <span
                    className={cn(
                      "caption whitespace-nowrap rounded-full border px-3 py-1.5 text-[10px] tracking-[0.18em] shadow-[0_10px_24px_-22px_rgb(38_70_83_/_0.32)] transition-[opacity,transform,border-color,background-color,color] duration-[220ms]",
                      labelVisible
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-1 opacity-0",
                      active
                        ? "border-ink-soft/10 bg-paper-warm/96 text-ink-soft"
                        : "border-transparent bg-paper-warm/72 text-ink-soft/62",
                    )}
                  >
                    {section.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <button
        type="button"
        aria-label="Vrati na vrh stranice"
        onClick={scrollToTop}
        className={cn(
          "fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink-soft/12 bg-ink-soft text-paper-warm shadow-[0_22px_40px_-22px_rgb(38_70_83_/_0.42)] transition-[opacity,transform,background-color] duration-[220ms] md:hidden",
          "[transition-timing-function:var(--ease-expo)] hover:bg-ink-deep",
          showScrollTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <span aria-hidden="true" className="text-[18px] leading-none">
          ↑
        </span>
      </button>
    </>
  );
}
