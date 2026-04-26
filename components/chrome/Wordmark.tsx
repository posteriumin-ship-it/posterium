import { cn } from "@/lib/utils/cn";

interface WordmarkProps {
  className?: string;
  /**
   * Tonal variants:
   * - "warm"  : dark ink on paper backgrounds (default).
   * - "ivory" : pale ivory on carbon backgrounds.
   * - "split" : the wordmark is bisected at 50% — the left half renders
   *             in ink-soft, the right half in ivory. Uses background-clip:
   *             text with a hard-stop gradient. Designed for split surfaces
   *             (the Gate), where the mark must belong to both worlds at
   *             once without relying on blend modes or JS state.
   */
  variant?: "warm" | "ivory" | "split";
}

/**
 * Posterium wordmark — primary brand identifier.
 * Pure typography (Fraunces display) for now; swap to SVG once the final
 * logotype lands in /public/brand/posterium.svg.
 */
export function Wordmark({ className, variant = "warm" }: WordmarkProps) {
  if (variant === "split") {
    return (
      <span
        className={cn(
          "font-serif select-none tracking-tight",
          "bg-clip-text text-transparent",
          className,
        )}
        style={{
          // Hard-stop gradient at 50% → the two brand colors meet exactly
          // at the center of the mark's bounding box. When the mark is
          // horizontally centered on screen, that meeting point aligns
          // with the Gate's seam, so the wordmark straddles both worlds.
          backgroundImage:
            "linear-gradient(to right, #264653 0%, #264653 50%, #dccfae 50%, #dccfae 100%)",
        }}
        aria-label="Posterium"
      >
        <span className="font-normal">Posterium</span>
      </span>
    );
  }

  const tone = variant === "warm" ? "text-ink-soft" : "text-ivory";
  return (
    <span
      className={cn("font-serif select-none tracking-tight", tone, className)}
      aria-label="Posterium"
    >
      <span className="font-normal">Posterium</span>
    </span>
  );
}
