"use client";

import { type ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import type { PosterStyleDirection } from "./content";
import { usePinnedHorizontalTrack } from "./usePinnedHorizontalTrack";

export function PosterStylesPinnedModule({
  directions,
}: {
  directions: readonly PosterStyleDirection[];
}) {
  const {
    sectionRef,
    viewportRef,
    trackRef,
    lockStart,
    shellHeight,
    sectionHeight,
    translateX,
  } = usePinnedHorizontalTrack();

  return (
    <>
      <div
        ref={sectionRef}
        className="relative mt-8 hidden w-full lg:block"
        style={{ height: `${sectionHeight}px` }}
      >
        <div
          className="sticky"
          style={{ top: `${lockStart}px`, height: `${shellHeight}px` }}
        >
          <div
            ref={viewportRef}
            className="h-full w-full overflow-hidden px-[clamp(24px,4vw,64px)]"
          >
            <div
              ref={trackRef}
              className="flex h-full w-max items-stretch gap-5 will-change-transform xl:gap-6"
              style={{ transform: `translate3d(-${translateX}px,0,0)` }}
            >
              {directions.map((direction, index) => (
                <PosterStyleCard
                  key={`${direction.eyebrow}-${direction.title}`}
                  direction={direction}
                  featured={Boolean(direction.featured)}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto pb-1 lg:hidden">
        <div className="flex w-max snap-x snap-mandatory gap-4 pr-4">
          {directions.map((direction, index) => (
            <PosterStyleCard
              key={`${direction.eyebrow}-${direction.title}`}
              direction={direction}
              featured={Boolean(direction.featured)}
              index={index}
              mobile
            />
          ))}
        </div>
      </div>
    </>
  );
}

function PosterStyleCard({
  direction,
  featured,
  index,
  mobile = false,
}: {
  direction: PosterStyleDirection;
  featured: boolean;
  index: number;
  mobile?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative shrink-0 snap-start overflow-hidden rounded-[24px] border shadow-[0_24px_50px_-40px_rgb(38_70_83_/_0.24)]",
        "transition-[border-color,box-shadow] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)]",
        "hover:shadow-[0_28px_58px_-42px_rgb(38_70_83_/_0.34)]",
        mobile
          ? featured
            ? "w-[min(86vw,100%)]"
            : "w-[min(78vw,100%)]"
          : featured
            ? "h-full w-[400px] xl:w-[440px] 2xl:w-[468px]"
            : "h-full w-[352px] xl:w-[384px] 2xl:w-[408px]",
        featured
          ? "border-ink-soft/12 bg-[linear-gradient(180deg,#fbf6ef_0%,#eef0ed_100%)]"
          : direction.tone === "dark"
            ? "border-ink-soft/12 bg-[linear-gradient(180deg,#f8f2ea_0%,#ebefec_100%)]"
            : direction.tone === "cool"
              ? "border-ink-soft/12 bg-[linear-gradient(180deg,#fbf6ef_0%,#edf0ee_100%)]"
              : "border-ink-soft/10 bg-[linear-gradient(180deg,#fff8f0_0%,#f4ede4_100%)]",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          featured
            ? "bg-[radial-gradient(circle_at_18%_14%,rgb(38_70_83_/_0.08),transparent_24%),radial-gradient(circle_at_88%_22%,rgb(38_70_83_/_0.06),transparent_26%)]"
            : "bg-[radial-gradient(circle_at_18%_14%,rgb(38_70_83_/_0.06),transparent_22%)]",
        )}
      />

      <div className="relative grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] p-5 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="caption text-accent">{direction.eyebrow}</p>
          <span
            className={cn(
              "caption rounded-full border px-3 py-1 text-[10px] tracking-[0.16em]",
              featured
                ? "border-accent/24 bg-accent/12 text-accent"
                : "border-ink-soft/10 bg-paper-warm/72 text-ink-soft/62",
            )}
          >
            {direction.tag}
          </span>
        </div>

        <div className="mt-4 flex min-h-0 items-center justify-center">
          <PosterSurfaceFrame featured={featured} mobile={mobile}>
            {direction.kind === "asset" ? (
              <Image
                src={direction.asset.src}
                alt={direction.asset.alt}
                fill
                sizes={
                  mobile
                    ? featured
                      ? "86vw"
                      : "78vw"
                    : featured
                      ? "(min-width: 1536px) 304px, (min-width: 1280px) 286px, 260px"
                      : "(min-width: 1536px) 288px, (min-width: 1280px) 268px, 244px"
                }
                className="object-cover transition-transform duration-[520ms] [transition-timing-function:var(--ease-expo)] group-hover:scale-[1.02]"
              />
            ) : (
              <ConceptPosterSurface />
            )}
          </PosterSurfaceFrame>
        </div>

        <div className="mt-5 min-h-[148px] shrink-0">
          <h3 className="font-serif text-[27px] leading-[1.02] text-ink-soft md:text-[30px]">
            {direction.title}
          </h3>
          <p className="mt-3 font-serif text-[14px] leading-[1.45] text-ink-soft/74 md:text-[15px]">
            {direction.body}
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase leading-[1.4] tracking-[0.14em] text-ink-soft/46">
            {String(index + 1).padStart(2, "0")} · {direction.meta}
          </p>
        </div>
      </div>
    </article>
  );
}

function PosterSurfaceFrame({
  children,
  featured,
  mobile,
}: {
  children: ReactNode;
  featured: boolean;
  mobile: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[3/4] overflow-hidden rounded-[18px] border border-ink-soft/10 bg-paper-cool shadow-[0_22px_34px_-26px_rgb(38_70_83_/_0.36)]",
        mobile
          ? "w-full"
          : featured
            ? "max-h-full w-[260px] xl:w-[286px] 2xl:w-[304px]"
            : "max-h-full w-[244px] xl:w-[268px] 2xl:w-[288px]",
      )}
    >
      {children}
    </div>
  );
}

function ConceptPosterSurface() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#fbf5ec_0%,#f1ebe2_100%)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgb(38_70_83_/_0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(38_70_83_/_0.06)_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgb(231_111_81_/_0.18),transparent_26%),radial-gradient(circle_at_80%_26%,rgb(38_70_83_/_0.12),transparent_28%)]"
      />

      <div className="absolute inset-5 rounded-[16px] border border-ink-soft/10" />
      <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink-soft/52">
          Pravac po meri
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/18 bg-paper-warm/72 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
          Po želji
        </span>
      </div>

      <div className="absolute left-5 right-5 top-[17%]">
        <p className="font-serif text-[48px] leading-[0.82] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(38,70,83,0.24)]">
          <span className="block">PO</span>
          <span className="block">MERI</span>
        </p>
        <p className="mt-2 max-w-[18ch] font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft/48">
          Tvoj pravac. Tvoj auto. Tvoj kadar.
        </p>
      </div>

      <svg
        viewBox="0 0 320 180"
        className="absolute inset-x-[11%] top-[35%] w-[78%] text-ink-soft/54"
        aria-hidden="true"
      >
        <path
          d="M26 112h28l18-28c4-6 11-10 18-11l63-9c10-1 20 1 28 6l23 15h36c7 0 12 5 12 12v15H26z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M78 70l64-8c9-1 18 1 25 6l20 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="88" cy="116" r="18" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="222" cy="116" r="18" fill="none" stroke="currentColor" strokeWidth="3" />
        <path
          d="M230 44h30"
          fill="none"
          stroke="rgb(231 111 81 / 0.9)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M56 40v18"
          fill="none"
          stroke="rgb(231 111 81 / 0.9)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute bottom-6 left-5 right-5 grid grid-cols-[1.1fr_0.9fr] gap-4">
        <div className="rounded-[14px] border border-ink-soft/10 bg-paper-warm/74 p-3">
          <div className="h-2 w-20 rounded-full bg-accent/32" />
          <div className="mt-3 space-y-2">
            <div className="h-1.5 w-full rounded-full bg-ink-soft/12" />
            <div className="h-1.5 w-[86%] rounded-full bg-ink-soft/10" />
            <div className="h-1.5 w-[72%] rounded-full bg-ink-soft/10" />
          </div>
        </div>

        <div className="rounded-[14px] border border-ink-soft/10 bg-[linear-gradient(180deg,rgb(38_70_83_/_0.09),rgb(38_70_83_/_0.03))] p-3">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-ink-soft/52">
            <span>Raspored</span>
            <span>02</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="h-10 rounded-[10px] border border-ink-soft/10 bg-paper-warm/60" />
            <div className="h-10 rounded-[10px] border border-ink-soft/10 bg-paper-warm/60" />
            <div className="col-span-2 h-7 rounded-[10px] border border-accent/16 bg-accent/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
