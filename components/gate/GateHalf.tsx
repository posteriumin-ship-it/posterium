"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";

export interface GateHalfProps {
  side: "left" | "right";
  title: string;
  subline: string;
  images: readonly string[];
  surfaceClass: string;
  textClass: string;
  isHovered: boolean;
  isOtherHovered: boolean;
  isActivated: boolean;
  isOtherActivated: boolean;
  onHover?: () => void;
  onUnhover?: () => void;
  onActivate?: () => void;
  statusLabel?: string;
}

/**
 * One half of the Gate.
 *
 * If `onActivate` is omitted, the half is rendered as a static panel rather
 * than an interactive button. That keeps unfinished worlds visible without
 * pretending they are available.
 */
export function GateHalf({
  side,
  title,
  subline,
  images,
  surfaceClass,
  textClass,
  isHovered,
  isOtherHovered,
  isActivated,
  isOtherActivated,
  onHover,
  onUnhover,
  onActivate,
  statusLabel,
}: GateHalfProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const interactive = typeof onActivate === "function";

  useEffect(() => {
    if (images.length < 2) return;
    if (isHovered || isActivated) return;
    const id = window.setInterval(() => {
      setImageIndex((index) => (index + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [images.length, isHovered, isActivated]);

  const dimmed = isOtherHovered && !isActivated && !isOtherActivated;
  const shellClassName = cn(
    "group relative flex-shrink-0 overflow-hidden text-left",
    "transition-[flex-basis,opacity] duration-[520ms]",
    "[transition-timing-function:var(--ease-expo)]",
    "h-[50vh] w-full md:h-full",
    isOtherActivated ? "opacity-0" : "opacity-100",
    interactive ? "cursor-pointer" : "cursor-default",
    surfaceClass,
  );

  const content = (
    <>
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          "transition-transform duration-[1200ms] [transition-timing-function:var(--ease-expo)]",
          isHovered ? "scale-[1.04]" : "scale-100",
        )}
      >
        {images.map((src, index) => (
          <div
            key={src}
            className={cn(
              "absolute inset-0 bg-cover bg-center",
              "transition-opacity duration-[820ms] [transition-timing-function:var(--ease-expo)]",
              index === imageIndex ? "opacity-100" : "opacity-0",
            )}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          "transition-[opacity,backdrop-filter] duration-[520ms]",
          "[transition-timing-function:var(--ease-expo)]",
          side === "left"
            ? "bg-[rgb(38_70_83_/_0.18)]"
            : "bg-[rgb(15_16_19_/_0.28)]",
        )}
      />
      {dimmed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[rgb(0_0_0_/_0.12)] backdrop-blur-[3px] backdrop-saturate-[0.6]"
        />
      )}

      {statusLabel && (
        <div className="absolute right-5 top-5 z-20 md:right-7 md:top-7">
          <span className="caption rounded-full border border-current/18 px-3 py-1 text-[10px] tracking-[0.24em] text-current/70">
            {statusLabel}
          </span>
        </div>
      )}

      <div
        className={cn(
          "relative z-10 flex h-full w-full flex-col items-center justify-center",
          "px-6 text-center",
          textClass,
        )}
      >
        <h2 className="font-serif display text-[clamp(56px,9vw,128px)] font-normal">
          {title}
        </h2>
        <p className="caption mt-4 opacity-80">{subline}</p>
      </div>
    </>
  );

  if (!interactive) {
    return (
      <div
        aria-label={`${title} — ${subline}`}
        data-side={side}
        className={shellClassName}
        style={{
          flexBasis: computeFlexBasis({
            isHovered,
            isOtherHovered,
            isActivated,
            isOtherActivated,
          }),
        }}
      >
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      onMouseEnter={onHover}
      onMouseLeave={onUnhover}
      onFocus={onHover}
      onBlur={onUnhover}
      onClick={onActivate}
      aria-label={`${title} — ${subline}`}
      data-side={side}
      className={shellClassName}
      style={{
        flexBasis: computeFlexBasis({
          isHovered,
          isOtherHovered,
          isActivated,
          isOtherActivated,
        }),
      }}
    >
      {content}
    </button>
  );
}

function computeFlexBasis(state: {
  isHovered: boolean;
  isOtherHovered: boolean;
  isActivated: boolean;
  isOtherActivated: boolean;
}): string {
  if (state.isActivated) return "100%";
  if (state.isOtherActivated) return "0%";
  if (state.isHovered) return "60%";
  if (state.isOtherHovered) return "40%";
  return "50%";
}
