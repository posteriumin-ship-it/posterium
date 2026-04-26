"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Wordmark } from "@/components/chrome/Wordmark";
import { cn } from "@/lib/utils/cn";
import { GateHalf } from "./GateHalf";

type Side = "left" | "right";

const POSTER_IMAGES: readonly string[] = [
  // "/gate/poster-1.jpg",
  // "/gate/poster-2.jpg",
  // "/gate/poster-3.jpg",
];

const MODEL_IMAGES: readonly string[] = [
  // "/gate/model-1.jpg",
  // "/gate/model-2.jpg",
  // "/gate/model-3.jpg",
];

export function Gate() {
  const router = useRouter();
  const [hovered, setHovered] = useState<Side | null>(null);
  const [activated, setActivated] = useState<Side | null>(null);

  useEffect(() => {
    router.prefetch("/posteri");
    router.prefetch("/modeli");
    router.prefetch("/pomoc");
    router.prefetch("/kontakt");
  }, [router]);

  const handleActivate = useCallback(
    (side: Side) => {
      if (activated) return;
      setActivated(side);

      try {
        sessionStorage.setItem("gateVisited", "1");
      } catch {
        /* storage disabled — harmless. */
      }

      window.setTimeout(
        () => router.push(side === "left" ? "/posteri" : "/modeli"),
        520,
      );
    },
    [activated, router],
  );

  const chromeFaded = activated !== null;
  const centralHoverColor =
    hovered === "left" ? "text-ink-deep" : hovered === "right" ? "text-ivory" : "";

  return (
    <main
      className="fixed inset-0 overflow-hidden"
      role="navigation"
      aria-label="Posterium gate"
    >
      <div className="flex h-full w-full flex-col md:flex-row">
        <GateHalf
          side="left"
          title="Posteri."
          subline="Auto na zidu."
          images={POSTER_IMAGES}
          surfaceClass="bg-paper-warm"
          textClass="text-ink-soft"
          isHovered={hovered === "left"}
          isOtherHovered={hovered === "right"}
          isActivated={activated === "left"}
          isOtherActivated={activated === "right"}
          onHover={() => setHovered("left")}
          onUnhover={() => setHovered(null)}
          onActivate={() => handleActivate("left")}
        />
        <GateHalf
          side="right"
          title="Modeli."
          subline="Collector showroom za metalne i kit modele."
          images={MODEL_IMAGES}
          surfaceClass="bg-carbon"
          textClass="text-ivory"
          isHovered={hovered === "right"}
          isOtherHovered={hovered === "left"}
          isActivated={activated === "right"}
          isOtherActivated={activated === "left"}
          onHover={() => setHovered("right")}
          onUnhover={() => setHovered(null)}
          onActivate={() => handleActivate("right")}
        />
      </div>

      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-20",
          "flex justify-center pt-9 md:pt-12",
          "transition-opacity duration-[520ms] [transition-timing-function:var(--ease-expo)]",
          chromeFaded ? "opacity-0" : "opacity-100",
        )}
      >
        <Wordmark
          variant="warm"
          className="md:hidden text-[20px] tracking-[0.22em] uppercase"
        />
        <Wordmark
          variant="split"
          className={cn(
            "hidden md:inline-flex text-[22px] tracking-[0.22em] uppercase",
            "transition-colors duration-[300ms] [transition-timing-function:var(--ease-expo)]",
            centralHoverColor,
          )}
        />
      </div>

      <div className="absolute right-4 top-4 z-20 flex gap-2 md:right-6 md:top-6">
        <Link
          href="/pomoc"
          className="inline-flex min-h-9 items-center rounded-full border border-white/14 bg-black/10 px-4 text-[11px] uppercase tracking-[0.22em] text-white/82 backdrop-blur-sm transition-colors duration-[120ms] hover:bg-black/18"
        >
          Pomoć
        </Link>
        <Link
          href="/kontakt"
          className="inline-flex min-h-9 items-center rounded-full border border-white/14 bg-black/10 px-4 text-[11px] uppercase tracking-[0.22em] text-white/82 backdrop-blur-sm transition-colors duration-[120ms] hover:bg-black/18"
        >
          Kontakt
        </Link>
      </div>

      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center px-6",
          "transition-opacity duration-[520ms] [transition-timing-function:var(--ease-expo)]",
          chromeFaded ? "opacity-0" : "opacity-100",
        )}
      >
        <span
          aria-hidden="true"
          className="caption text-center text-[11px] tracking-[0.28em] text-ivory/82 md:hidden"
        >
          Posteri · Modeli
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "caption hidden text-[11px] tracking-[0.28em] opacity-90 md:inline-block",
            "bg-clip-text text-transparent",
            "transition-colors duration-[300ms] [transition-timing-function:var(--ease-expo)]",
            centralHoverColor,
          )}
          style={{
            backgroundImage:
              "linear-gradient(to right, #264653 0%, #264653 50%, #dccfae 50%, #dccfae 100%)",
          }}
        >
          Posteri · Modeli
        </span>
      </div>
    </main>
  );
}
