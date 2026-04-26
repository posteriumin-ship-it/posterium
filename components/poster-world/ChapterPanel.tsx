import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { ProcessPosterStage } from "./ProcessPosterStage";
import type { PosterPhase } from "./poster/types";

export interface ChapterPanelProps {
  /** Small tracked label above the title — e.g. "Chapter 01". */
  eyebrow: string;
  /** Serif display headline. Keep it short; 2–6 words. */
  title: string;
  /** One or two paragraphs of body copy. Pass plain strings. */
  body: ReactNode;
  /** Optional meta line below the body, rendered in mono. */
  meta?: string;
  /**
   * Phase this panel represents. The IntersectionObserver in
   * PinnedChapters reads this from `data-phase` to drive the poster.
   */
  phase: PosterPhase;
  /** Optional mobile-only poster rendering for compact chapter rhythm. */
  mobilePosterPhase?: PosterPhase;
  /** Override alignment — defaults to left. */
  align?: "left" | "right";
  className?: string;
}

/**
 * Reusable text panel for a pinned chapter.
 *
 * Layout contract:
 * - Takes 100vh so the poster has a clear single-chapter anchor.
 * - Renders `data-phase` on the root, which PinnedChapters observes.
 * - Internal width maxes at ~420px so the paragraph stays tight and calm,
 *   closer to a product story column than a generic landing-page block.
 */
export function ChapterPanel({
  eyebrow,
  title,
  body,
  meta,
  phase,
  mobilePosterPhase,
  align = "left",
  className,
}: ChapterPanelProps) {
  return (
    <section
      data-phase={phase}
      className={cn(
        "relative w-full py-6",
        "md:flex md:min-h-[44vh] md:items-start md:py-6",
        align === "right" ? "md:justify-end" : "md:justify-start",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-[470px] rounded-[28px] border border-ink-soft/8 bg-paper-warm p-5 shadow-[0_22px_50px_-40px_rgb(38_70_83_/_0.18)] md:mx-0 md:p-6",
          align === "right" && "md:mr-0",
        )}
      >
        {mobilePosterPhase && (
          <div className="mb-6 flex justify-center md:hidden">
            <ProcessPosterStage
              phase={mobilePosterPhase}
              compact
              className="w-[min(82vw,320px)]"
            />
          </div>
        )}

        <p className="caption text-accent">{eyebrow}</p>
        <h2
          className={cn(
            "display mt-4 font-serif",
            "text-[clamp(30px,8vw,44px)] text-ink-soft md:text-[clamp(32px,4vw,52px)]",
          )}
        >
          {title}
        </h2>
        <div className="mt-4 space-y-4 font-serif text-[15px] leading-[1.58] text-ink-soft/76 md:text-[16px]">
          {body}
        </div>
        {meta && (
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/48">
            {meta}
          </p>
        )}
      </div>
    </section>
  );
}
