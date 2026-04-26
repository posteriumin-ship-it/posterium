"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import {
  PROCESS_LAYER_GROUPS,
  PROCESS_STEPS,
  type ProcessStep,
} from "./processLayers";

export function PosterProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepsRef = useRef<HTMLDivElement | null>(null);
  const activeStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  useEffect(() => {
    const root = stepsRef.current;
    if (!root) return;

    const panels = Array.from(
      root.querySelectorAll<HTMLElement>("[data-process-step]"),
    );
    if (!panels.length) return;

    let rafId = 0;

    const pickActive = () => {
      const targetY = window.innerHeight * 0.48;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      panels.forEach((panel, index) => {
        const rect = panel.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const distance = Math.abs(center - targetY);

        if (distance < bestDistance) {
          bestIndex = index;
          bestDistance = distance;
        }
      });

      setActiveIndex((current) =>
        current === bestIndex ? current : bestIndex,
      );
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        pickActive();
      });
    };

    pickActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="poster-home-process-section"
      aria-labelledby="poster-process"
      className="relative scroll-mt-24 bg-[linear-gradient(180deg,#f4ecdf_0%,#fff5ea_46%,#f1e8dc_100%)] text-ink-soft md:scroll-mt-28 lg:pb-[clamp(112px,13vh,176px)]"
    >
      <div className="relative mx-auto max-w-[var(--container-page)] px-6 pt-16 md:px-10 md:pt-20 lg:pt-[clamp(96px,12vh,140px)]">
        <div className="grid gap-y-7 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-end lg:gap-x-[clamp(64px,7vw,128px)]">
          <div className="max-w-[520px]">
            <p className="caption text-accent">Postupak izrade</p>
            <h2
              id="poster-process"
              className="display poster-home-display-serif mt-4 font-serif text-[clamp(34px,8vw,60px)] text-ink-soft md:text-[clamp(40px,4.8vw,70px)]"
            >
              Kako nastaje
              <br />
              tvoj poster.
            </h2>
          </div>
          <p className="max-w-[560px] font-serif text-[16px] leading-[1.62] text-ink-soft/76 md:text-[18px]">
            Proces nije lista ikonica. Dok čitaš korake, poster se gradi iz
            istih produkcionih slojeva koji čine završni rezultat: od osnove do
            kompozicije, detalja i finalne pripreme.
          </p>
        </div>
      </div>

      <div className="relative hidden lg:mt-[clamp(64px,7vh,104px)] lg:grid lg:grid-cols-2 lg:gap-x-[clamp(48px,5vw,96px)]">
        <div className="relative min-w-0">
          <div className="sticky top-[128px] flex h-[calc(100svh-220px)] items-center justify-end pl-[clamp(40px,5vw,92px)] pr-8 xl:pr-12">
            <ProcessLayerStage
              step={activeStep}
              activeIndex={activeIndex}
              className="w-[min(34vw,470px)]"
            />
          </div>
        </div>

        <div
          ref={stepsRef}
          className="min-w-0 pb-[38vh] pl-10 pr-10 pt-[14vh] xl:pl-14 xl:pr-16 2xl:pr-24"
        >
          {PROCESS_STEPS.map((step, index) => (
            <ProcessTextPanel
              key={step.id}
              step={step}
              index={index}
              active={index === activeIndex}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-[var(--container-page)] px-6 pb-20 pt-8 md:px-10 md:pb-24 lg:hidden">
        <div className="mx-auto max-w-[560px] space-y-8">
          {PROCESS_STEPS.map((step, index) => (
            <article
              key={step.id}
              className="border-t border-ink-soft/10 pt-8 first:border-t-0 first:pt-0"
            >
              <ProcessLayerStage step={step} activeIndex={index} compact />
              <div className="mt-5">
                <p className="caption text-accent">{step.eyebrow}</p>
                <h3 className="mt-3 font-serif text-[32px] leading-[1.02] text-ink-soft">
                  {step.title}
                </h3>
                <p className="mt-4 font-serif text-[16px] leading-[1.58] text-ink-soft/76">
                  {step.body}
                </p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/48">
                  {step.meta}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessTextPanel({
  step,
  index,
  active,
}: {
  step: ProcessStep;
  index: number;
  active: boolean;
}) {
  return (
    <article
      data-process-step
      className="flex min-h-[74vh] items-center py-12"
    >
      <div
        className={cn(
          "relative max-w-[590px] border-l pl-7 transition-[border-color,opacity,transform,filter] duration-[620ms]",
          "[transition-timing-function:var(--ease-expo)]",
          active
            ? "translate-y-0 border-accent/42 opacity-100 [filter:blur(0)]"
            : "translate-y-5 border-ink-soft/10 opacity-[0.38] [filter:blur(0.9px)]",
        )}
      >
        <div
          className={cn(
            "flex items-center gap-3 transition-[opacity,transform,filter] duration-[480ms]",
            "[transition-timing-function:var(--ease-expo)]",
            active
              ? "translate-y-0 opacity-100 [filter:blur(0)]"
              : "translate-y-3 opacity-50 [filter:blur(0.6px)]",
          )}
        >
          <p className="caption text-accent">{step.eyebrow}</p>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/38">
            {String(index + 1).padStart(2, "0")} / 04
          </span>
        </div>

        <h3
          className={cn(
            "mt-5 font-serif text-[clamp(38px,4.2vw,62px)] leading-[0.98] text-ink-soft transition-[opacity,transform,filter] duration-[620ms]",
            "[transition-delay:70ms] [transition-timing-function:var(--ease-expo)]",
            active
              ? "translate-y-0 opacity-100 [filter:blur(0)]"
              : "translate-y-4 opacity-60 [filter:blur(0.9px)]",
          )}
        >
          {step.title}
        </h3>
        <p
          className={cn(
            "mt-5 max-w-[34rem] font-serif text-[18px] leading-[1.62] text-ink-soft/76 transition-[opacity,transform,filter] duration-[680ms]",
            "[transition-delay:130ms] [transition-timing-function:var(--ease-expo)]",
            active
              ? "translate-y-0 opacity-100 [filter:blur(0)]"
              : "translate-y-4 opacity-50 [filter:blur(0.8px)]",
          )}
        >
          {step.body}
        </p>
        <p
          className={cn(
            "mt-7 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/46 transition-[opacity,transform,filter] duration-[720ms]",
            "[transition-delay:180ms] [transition-timing-function:var(--ease-expo)]",
            active
              ? "translate-y-0 opacity-100 [filter:blur(0)]"
              : "translate-y-3 opacity-45 [filter:blur(0.7px)]",
          )}
        >
          {step.meta}
        </p>
      </div>
    </article>
  );
}

function ProcessLayerStage({
  step,
  activeIndex,
  compact = false,
  className,
}: {
  step: ProcessStep;
  activeIndex: number;
  compact?: boolean;
  className?: string;
}) {
  const activatedLayerIds = new Set(step.activatedLayerIds);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-ink-soft/10",
        "bg-[linear-gradient(180deg,#fffaf3_0%,#eee4d8_100%)]",
        "shadow-[0_34px_70px_-48px_rgb(38_70_83_/_0.28)]",
        compact ? "px-5 py-6" : "px-6 py-7 xl:px-7",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgb(231_111_81_/_0.13),transparent_24%),radial-gradient(circle_at_84%_20%,rgb(38_70_83_/_0.1),transparent_28%)]"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <p className="caption text-accent">{step.eyebrow}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/42">
            slaganje slojeva
          </p>
        </div>

        <div
          className={cn(
            "mx-auto mt-5 rounded-[20px] border border-ink-soft/10 bg-paper-warm p-3 shadow-[0_24px_46px_-34px_rgb(38_70_83_/_0.34)]",
            compact ? "max-w-[260px]" : "max-w-[340px]",
          )}
        >
          <div className="relative aspect-[2/3] overflow-hidden rounded-[3px] bg-paper-cool">
            {PROCESS_LAYER_GROUPS.map((group) => {
              const opacity = step.layerOpacity[group.id] ?? 0;
              const visible = opacity > 0;

              if (group.kind === "guide") {
                return (
                  <ProcessBaseGuide
                    key={group.id}
                    visible={visible}
                    opacity={opacity}
                  />
                );
              }

              if (!group.src) return null;

              return (
                <Image
                  key={group.id}
                  src={group.src}
                  alt=""
                  fill
                  sizes={
                    compact
                      ? "(min-width: 768px) 260px, 68vw"
                      : "(min-width: 1280px) 340px, 28vw"
                  }
                  priority={group.priority}
                  draggable={false}
                  className={cn(
                    "pointer-events-none select-none object-cover",
                    "transition-[opacity,filter] duration-[760ms]",
                    "[transition-timing-function:var(--ease-expo)]",
                    visible ? "[filter:blur(0)]" : "[filter:blur(2px)]",
                  )}
                  style={{ opacity }}
                />
              );
            })}
          </div>
        </div>

        <div className={cn("mt-5", compact ? "space-y-3" : "space-y-4")}>
          <div className="flex items-center gap-2">
            {PROCESS_STEPS.map((item, index) => (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors duration-[260ms]",
                  index <= activeIndex ? "bg-accent" : "bg-ink-soft/12",
                )}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {PROCESS_LAYER_GROUPS.map((group) => {
              const activated = activatedLayerIds.has(group.id);
              const activationIndex = step.activatedLayerIds.indexOf(group.id);

              return (
                <span
                  key={group.id}
                  className={cn(
                    "caption rounded-full border px-2.5 py-1 text-[9px] tracking-[0.14em]",
                    "transition-[background-color,border-color,color,opacity] duration-[360ms]",
                    "[transition-timing-function:var(--ease-expo)]",
                    activated
                      ? "border-accent/34 bg-accent/12 text-accent opacity-100"
                      : "border-ink-soft/10 bg-paper-warm/42 text-ink-soft/34 opacity-80",
                  )}
                  style={{
                    transitionDelay:
                      activated && activationIndex >= 0
                        ? `${activationIndex * 45}ms`
                        : "0ms",
                  }}
                >
                  {group.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProcessBaseGuide({
  visible,
  opacity,
}: {
  visible: boolean;
  opacity: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 transition-[opacity,filter] duration-[760ms]",
        "[transition-timing-function:var(--ease-expo)]",
        visible ? "[filter:blur(0)]" : "[filter:blur(2px)]",
      )}
      style={{ opacity }}
    >
      <div className="absolute inset-[7%] rounded-[2px] border border-ink-soft/10" />
      <div className="absolute inset-x-[12%] top-[13%] h-px bg-ink-soft/10" />
      <div className="absolute inset-x-[12%] top-[31%] h-px bg-ink-soft/8" />
      <div className="absolute inset-x-[12%] bottom-[21%] h-px bg-ink-soft/8" />
      <div className="absolute bottom-[12%] top-[12%] left-[18%] w-px bg-ink-soft/8" />
      <div className="absolute bottom-[12%] top-[12%] right-[18%] w-px bg-ink-soft/8" />
      <div className="absolute left-[12%] top-[16%] h-2 w-[28%] rounded-full bg-accent/18" />
      <div className="absolute left-[12%] top-[21%] h-1.5 w-[52%] rounded-full bg-ink-soft/10" />
      <div className="absolute bottom-[14%] left-[12%] h-1.5 w-[64%] rounded-full bg-ink-soft/10" />
      <div className="absolute bottom-[10%] left-[12%] h-1.5 w-[46%] rounded-full bg-ink-soft/8" />
      <div className="absolute left-[15%] right-[15%] top-[40%] h-[26%] rounded-[18px] border border-dashed border-ink-soft/12 bg-paper-warm/20" />
    </div>
  );
}
