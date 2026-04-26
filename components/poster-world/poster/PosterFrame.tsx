import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { PHASE_ORDER, type PosterPhase } from "./types";

export interface PosterFrameProps {
  phase: PosterPhase;
  /** Optional extra classes for the outer frame (e.g. sizing overrides). */
  className?: string;
}

/**
 * Layer manifest — one entry per production PNG under
 * /public/poster/layers/. `phase` is the *first* phase at which
 * the layer should be visible.
 *
 * All seven layers share the same 4724×7086 (2:3) canvas. Layer 01
 * is the solid background; 02..07 are RGBA cuts of a single element
 * each (title / car / F40 / specs / description / top-label) with
 * transparent space everywhere else. Stacked with absolute inset-0
 * they land pixel-on-pixel, and the composite at phase="final"
 * reproduces 08-full-poster.png (reference only, never rendered).
 */
const LAYERS: ReadonlyArray<{ src: string; phase: PosterPhase }> = [
  { src: "/poster/layers/01-background.png", phase: "raw" },
  { src: "/poster/layers/02-bg-title.png", phase: "typed" },
  { src: "/poster/layers/03-car.png", phase: "hero" },
  { src: "/poster/layers/04-f40.png", phase: "mark" },
  { src: "/poster/layers/05-specs.png", phase: "specs" },
  { src: "/poster/layers/06-description.png", phase: "editorial" },
  { src: "/poster/layers/07-top-label.png", phase: "final" },
] as const;

const phaseIndex = (p: PosterPhase): number => PHASE_ORDER.indexOf(p);

/**
 * PosterFrame — phase-based build of the real production poster.
 *
 * The frame is a fixed 2:3 stage. Inside it we stack all seven
 * layers as absolutely-positioned images. At any given phase each
 * layer is either:
 *   - visible (phase index ≥ the layer's reveal phase), or
 *   - waiting in the wings at opacity 0 + a tiny blur.
 *
 * Because every layer is a full-canvas RGB render (not a cutout),
 * simply fading the next one in on top of the previous stack is
 * enough — the new element "appears" without anything moving.
 * That is exactly what this build needs: additive reveal, zero
 * repositioning, composition preserved.
 *
 * Motion budget:
 *   - opacity: 0 → 1, eased with --ease-expo, ~820ms
 *   - blur:    2px → 0, same timing (gives the ink-settling feel)
 *   - no translate, no scale, no rotate on any layer
 */
export function PosterFrame({ phase, className }: PosterFrameProps) {
  const idx = phaseIndex(phase);

  return (
    <div
      aria-hidden="true"
      data-phase={phase}
      className={cn(
        // Frame: same 2:3 editorial stage the skeleton used, same
        // print-card shadow. Overflow-hidden so the rounded corners
        // clip the underlying images.
        "relative aspect-[2/3] w-[min(62%,420px)] overflow-hidden",
        "rounded-[2px] shadow-[0_30px_60px_-30px_rgb(38_70_83_/_0.35)]",
        // Neutral backdrop so the very first paint (before 01 loads)
        // matches the poster's paper tone instead of flashing white.
        "bg-paper-cool",
        className,
      )}
    >
      {LAYERS.map((layer) => {
        const layerIdx = phaseIndex(layer.phase);
        const visible = idx >= layerIdx;
        // The first layer (background) is the base — eager + priority
        // so there is no gap between route paint and first image.
        const isBase = layerIdx === 0;

        return (
          <Image
            key={layer.src}
            src={layer.src}
            alt=""
            fill
            // The poster never renders wider than 420px on desktop,
            // and ~78vw on mobile. These hints let next/image serve a
            // right-sized WebP instead of the raw 4724px source.
            sizes="(min-width: 768px) 420px, 78vw"
            priority={isBase}
            draggable={false}
            className={cn(
              "pointer-events-none select-none object-cover",
              // Same easing + duration as the rest of Poster World so
              // the poster feels like a coherent piece of motion.
              "transition-[opacity,filter] duration-[820ms]",
              "[transition-timing-function:var(--ease-expo)]",
              visible
                ? "opacity-100 [filter:blur(0)]"
                : "opacity-0 [filter:blur(2px)]",
            )}
          />
        );
      })}
    </div>
  );
}
