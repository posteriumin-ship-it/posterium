/**
 * Global grain overlay — the thing that turns "web" into "print".
 * Blueprint 1.6.
 *
 * Renders as an inline SVG filter: no extra HTTP request, no layout shift,
 * no hydration mismatch. Sits fixed above page content, below interactive
 * chrome. pointer-events: none so it never blocks clicks.
 */
export function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
      style={{
        mixBlendMode: "multiply",
        opacity: 0.04,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        preserveAspectRatio="none"
      >
        <filter id="posterium-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#posterium-grain)" />
      </svg>
    </div>
  );
}
