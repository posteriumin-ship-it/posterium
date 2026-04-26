"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils/cn";
import { ProcessPosterStage } from "./ProcessPosterStage";
import type { PosterPhase } from "./poster/types";

export interface PinnedChaptersProps {
  /**
   * The chapter panels to pin against — each child must be a ChapterPanel
   * (or any element exposing `data-phase` on its root). Order on screen
   * is preserved; the observer reads `data-phase` from each child.
   */
  children: ReactNode;
  /**
   * Optional initial phase before any chapter is intersected.
   * Defaults to "raw" (the first pinned chapter).
   */
  initialPhase?: PosterPhase;
}

/**
 * Client orchestrator for Chapters 1–4.
 *
 * Layout:
 * - Desktop: two-column grid. The left column contains a `position: sticky`
 *   poster stage that stays centered in the viewport for the duration of
 *   the pinned section. The right column holds the chapter panels that
 *   scroll past it.
 * - Mobile: a single column. Each chapter carries its own compact poster
 *   view so the user keeps seeing the object while reading, without
 *   introducing a separate sticky system for phones.
 *
 * Phase tracking is CSS-free: an IntersectionObserver watches each child's
 * root (which must carry `data-phase`) and picks the one closest to the
 * vertical center of the viewport. That phase is forwarded to PosterFrame.
 */
export function PinnedChapters({
  children,
  initialPhase = "raw",
}: PinnedChaptersProps) {
  const [phase, setPhase] = useState<PosterPhase>(initialPhase);
  const panelsRef = useRef<HTMLDivElement | null>(null);

  // Collect children once so we know how many anchors to expect.
  const childArray = useMemo(() => {
    return Children.toArray(children).filter(isValidElement);
  }, [children]);

  useEffect(() => {
    const root = panelsRef.current;
    if (!root) return;

    const panels = Array.from(
      root.querySelectorAll<HTMLElement>("[data-phase]"),
    );
    if (panels.length === 0) return;

    // We don't rely on the native "mostly-visible" test alone — at large
    // viewports two panels can both be ~70% visible. Instead, on every
    // intersection event we recompute which panel's center is closest to
    // the viewport center, and that wins.
    let rafId = 0;

    const pickActive = () => {
      const vh = window.innerHeight;
      const viewportCenter = vh / 2;

      let best: { el: HTMLElement; dist: number } | null = null;
      for (const el of panels) {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - viewportCenter);
        if (!best || dist < best.dist) best = { el, dist };
      }

      const nextPhase = best?.el.dataset.phase as PosterPhase | undefined;
      if (nextPhase) {
        setPhase((prev) => (prev === nextPhase ? prev : nextPhase));
      }
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        pickActive();
      });
    };

    const observer = new IntersectionObserver(schedule, {
      // Trigger updates as panels slide through the viewport. Using a
      // wide threshold grid keeps the phase swap responsive without
      // firing on every pixel.
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });
    for (const p of panels) observer.observe(p);

    // First paint: pick whatever is already in view.
    pickActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [childArray.length]);

  return (
    <section
      aria-label="Kako nastaje poster"
      className="relative w-full overflow-hidden bg-paper-cool text-ink-soft"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_78%_0%,rgb(231_111_81_/_0.14),transparent_38%)]"
      />
      {/* DESKTOP GRID — sticky left, panels right. */}
      <div className="relative md:grid md:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
        {/* Left column: sticky stage. */}
        <div className="hidden md:block">
          <div
            className={cn(
              "sticky top-[86px] flex h-[calc(100vh-86px)] items-start justify-center pt-2",
              "pl-10 pr-6",
            )}
          >
            <div className="relative h-[min(50vh,500px)] w-full max-w-[540px]">
              <ProcessPosterStage phase={phase} />
            </div>
          </div>
        </div>

        {/* Right column: chapter panels. Each owns its own 100vh block. */}
        <div ref={panelsRef} className="relative px-6 pb-8 md:px-10">
          {children}
        </div>
      </div>
    </section>
  );
}
