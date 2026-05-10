"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils/cn";

type PromoDeal = {
  id: string;
  emoji: string;
  title: ReactNode;
  sub: ReactNode;
};

type PromoSectionProps = {
  deals?: readonly PromoDeal[];
  label?: string;
  className?: string;
  autoRotateMs?: number;
};

type PromoParticle = {
  id: number;
  glyph: string;
  tx: string;
  ty: string;
  rot: string;
  left: string;
  delay: string;
};

const DEFAULT_PROMO_DEALS: readonly PromoDeal[] = [
  {
    id: "digital-worldwide",
    emoji: "✓",
    title: (
      <>
        DIGITALNO <span className="text-accent">WORLDWIDE</span>
      </>
    ),
    sub: "Digitalni poster fajl isporučujemo posle pregleda zahteva, preview-a, odobrenja i potvrđenog ručnog plaćanja.",
  },
  {
    id: "print-ex-yu",
    emoji: "✓",
    title: (
      <>
        PRINT + DIGITAL <span className="text-accent">EX-YU/BALKAN</span>
      </>
    ),
    sub: "Štampani posteri su dostupni samo za podržane Ex-YU/Balkan zemlje posle ručnog pregleda.",
  },
  {
    id: "manual-payment",
    emoji: "✓",
    title: (
      <>
        PLAĆANJE <span className="text-accent">POSLE PREVIEW-A</span>
      </>
    ),
    sub: "Nema plaćanja pri slanju zahteva. Instrukcije, link, fakturu ili dogovor šaljemo posle pregleda i preview-a.",
  },
] as const;

const PARTICLE_GLYPHS = ["✦", "✦", "◆", "✦", "◆", "✦"] as const;

export function PromoSection({
  deals = DEFAULT_PROMO_DEALS,
  label = "Trenutna akcija",
  className,
  autoRotateMs = 4000,
}: PromoSectionProps) {
  const slides = deals.length > 0 ? deals : DEFAULT_PROMO_DEALS;
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [state, setState] = useState<"enter" | "exit-l" | "exit-r">("enter");
  const [particles, setParticles] = useState<PromoParticle[]>([]);
  const transitionTimeoutRef = useRef<number | null>(null);
  const particlesTimeoutRef = useRef<number | null>(null);

  const activeDeal = slides[index] ?? slides[0];

  function clearPendingTimeouts() {
    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }

    if (particlesTimeoutRef.current !== null) {
      window.clearTimeout(particlesTimeoutRef.current);
      particlesTimeoutRef.current = null;
    }
  }

  function spawnParticles() {
    const nextParticles = PARTICLE_GLYPHS.map((glyph, particleIndex) => ({
      id: Date.now() + particleIndex,
      glyph,
      tx: `${(Math.random() - 0.5) * 110}px`,
      ty: `${-(20 + Math.random() * 60)}px`,
      rot: `${(Math.random() - 0.5) * 120}deg`,
      left: `${10 + Math.random() * 80}%`,
      delay: `${particleIndex * 0.09}s`,
    }));

    setParticles(nextParticles);
    particlesTimeoutRef.current = window.setTimeout(() => {
      setParticles([]);
    }, 2600);
  }

  function goTo(nextIndex: number, direction: 1 | -1) {
    if (total <= 1) return;

    clearPendingTimeouts();
    setState(direction === 1 ? "exit-l" : "exit-r");
    spawnParticles();

    transitionTimeoutRef.current = window.setTimeout(() => {
      setIndex((nextIndex + total) % total);
      setState("enter");
    }, 420);
  }

  useEffect(() => {
    if (total <= 1) return;

    const intervalId = window.setInterval(() => {
      goTo(index + 1, 1);
    }, autoRotateMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [autoRotateMs, index, total]);

  useEffect(() => {
    return () => {
      clearPendingTimeouts();
    };
  }, []);

  const motionClassName = useMemo(() => {
    if (state === "exit-l") {
      return "opacity-0 -translate-x-10";
    }

    if (state === "exit-r") {
      return "opacity-0 translate-x-10";
    }

    return "opacity-100 translate-x-0";
  }, [state]);

  return (
    <section
      className={cn(
        "relative overflow-hidden border-t border-ink-soft/8 bg-paper-warm",
        className,
      )}
    >
      <div className="mx-auto max-w-[1440px] px-6 py-14 md:px-10">
        <div className="relative inline-flex items-center gap-2">
          <div className="relative z-[1] inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/9 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
            <span className="inline-block h-[5px] w-[5px] rounded-full bg-accent" />
            {label}
          </div>

          {particles.map((particle) => (
            <span
              key={particle.id}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 text-[10px] text-accent opacity-0"
              style={
                {
                  left: particle.left,
                  animation: "poster-particle-fly 2.4s ease-out forwards",
                  animationDelay: particle.delay,
                  ["--tx" as string]: particle.tx,
                  ["--ty" as string]: particle.ty,
                  ["--rot" as string]: particle.rot,
                } as CSSProperties
              }
            >
              {particle.glyph}
            </span>
          ))}
        </div>

        <div className="mt-8 flex items-stretch gap-4">
          <button
            type="button"
            onClick={() => goTo(index - 1, -1)}
            disabled={total <= 1}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full border border-ink-soft/15 bg-paper-cool text-[16px] text-ink-soft/74 transition-[border-color,background-color,color,transform] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:scale-[1.08] hover:border-accent/30 hover:bg-accent/9 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
            aria-label="Prethodna promo poruka"
          >
            ‹
          </button>

          <div className="relative min-h-[160px] flex-1 overflow-hidden rounded-[34px] border border-ink-soft/15 bg-paper-cool">
            <div
              className={cn(
                "absolute inset-0 flex flex-col items-center justify-center px-8 py-9 text-center",
                "transition-[opacity,transform] duration-[420ms] [transition-timing-function:var(--ease-expo)]",
                motionClassName,
              )}
            >
              <div className="mb-3 text-[36px] leading-none">{activeDeal.emoji}</div>
              <div className="font-display text-[clamp(26px,4vw,44px)] leading-[1.05] tracking-[0.02em] text-ink-soft">
                {activeDeal.title}
              </div>
              <div className="mt-2.5 max-w-[48ch] font-serif text-[15px] leading-[1.6] text-ink-soft/56">
                {activeDeal.sub}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => goTo(index + 1, 1)}
            disabled={total <= 1}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full border border-ink-soft/15 bg-paper-cool text-[16px] text-ink-soft/74 transition-[border-color,background-color,color,transform] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:scale-[1.08] hover:border-accent/30 hover:bg-accent/9 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
            aria-label="Sledeća promo poruka"
          >
            ›
          </button>
        </div>

        {total > 1 && (
          <div className="mt-5 flex justify-center gap-1.5">
            {slides.map((deal, dealIndex) => (
              <button
                key={deal.id}
                type="button"
                onClick={() => goTo(dealIndex, dealIndex > index ? 1 : -1)}
                className={cn(
                  "h-[5px] w-[5px] rounded-full bg-ink-soft/15 transition-[background-color,transform] duration-[250ms]",
                  dealIndex === index && "scale-150 bg-accent",
                )}
                aria-label={`Idi na promo poruku ${dealIndex + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes poster-particle-fly {
          0% {
            opacity: 0;
            transform: translate(0, 0) scale(0.4);
          }
          20% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(var(--tx), var(--ty)) scale(1.1)
              rotate(var(--rot));
          }
        }
      `}</style>
    </section>
  );
}
