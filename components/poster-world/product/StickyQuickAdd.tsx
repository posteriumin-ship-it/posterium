"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { PosterMoney } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";

type StickyQuickAddProps = {
  title: string;
  price: PosterMoney | string;
  quantity: number;
  canAdd: boolean;
  status?: "idle" | "opening";
  onAdd: () => void;
  onDecrease: () => void;
  onIncrease: () => void;
  thumbnailSrc?: string;
  thumbnailAlt?: string;
  visibilityOffset?: number;
  className?: string;
};

export function StickyQuickAdd({
  title,
  price,
  quantity,
  canAdd,
  status = "idle",
  onAdd,
  onDecrease,
  onIncrease,
  thumbnailSrc,
  thumbnailAlt = "",
  visibilityOffset = 380,
  className,
}: StickyQuickAddProps) {
  const [visible, setVisible] = useState(false);
  const priceLabel =
    typeof price === "string" ? price : formatPosterMoney(price);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > visibilityOffset);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [visibilityOffset]);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-[200] translate-y-full border-t border-ink-soft/15 bg-paper-warm/94 shadow-[0_-8px_32px_-8px_rgb(38_70_83_/_0.12)] backdrop-blur-[14px]",
        "transition-transform duration-[380ms] [transition-timing-function:var(--ease-expo)]",
        visible && "pointer-events-auto translate-y-0",
        className,
      )}
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:flex-nowrap md:gap-4 md:px-10">
        <div className="relative flex h-[50px] w-10 shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-ink-soft/15 bg-[linear-gradient(180deg,#ede5d8_0%,#d9cfc0_100%)]">
          {thumbnailSrc ? (
            <Image
              src={thumbnailSrc}
              alt={thumbnailAlt}
              fill
              sizes="40px"
              className="object-cover"
            />
          ) : (
            <MiniPosterPlaceholder />
          )}
        </div>

        <div className="min-w-0 flex-[1_1_160px]">
          <div className="truncate font-serif text-[15px] leading-[1.2] text-ink-soft">
            {title}
          </div>
          <div className="mt-0.5 font-mono text-[11px] tracking-[0.08em] text-ink-soft/46">
            {priceLabel} · {quantity} kom.
          </div>
        </div>

        <div className="order-3 flex items-center overflow-hidden rounded-full border border-ink-soft/15 bg-paper-cool md:order-none">
          <button
            type="button"
            onClick={onDecrease}
            className="inline-flex h-9 w-[34px] items-center justify-center text-[16px] text-ink-soft/74 transition-colors hover:bg-paper-deep hover:text-ink-soft"
            aria-label="Smanji količinu"
          >
            −
          </button>
          <div className="w-7 text-center font-mono text-[13px] text-ink-soft">
            {quantity}
          </div>
          <button
            type="button"
            onClick={onIncrease}
            className="inline-flex h-9 w-[34px] items-center justify-center text-[16px] text-ink-soft/74 transition-colors hover:bg-paper-deep hover:text-ink-soft"
            aria-label="Povećaj količinu"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={onAdd}
          disabled={!canAdd}
          className={cn(
            "order-4 inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 md:order-none md:flex-none md:px-6",
            "font-mono text-[10px] uppercase tracking-[0.18em]",
            "transition-[background-color,transform,box-shadow,color] duration-[180ms] [transition-timing-function:var(--ease-expo)]",
            status === "opening"
              ? "bg-accent text-paper-warm"
              : "bg-accent text-paper-warm hover:-translate-y-0.5 hover:bg-[#d45e40] hover:shadow-[0_12px_28px_-12px_rgb(231_111_81_/_0.5)]",
            "disabled:cursor-not-allowed disabled:bg-paper-deep disabled:text-ink-soft/46 disabled:shadow-none disabled:transform-none",
          )}
        >
          {status === "opening" ? (
            <>
              <SuccessIcon />
              Otvaram
            </>
          ) : (
            "Poruči ->"
          )}
        </button>
      </div>
    </div>
  );
}

function MiniPosterPlaceholder() {
  return (
    <svg
      width="18"
      height="22"
      viewBox="0 0 18 22"
      fill="none"
      aria-hidden="true"
      className="text-ink-soft/30"
    >
      <rect
        x="1"
        y="1"
        width="16"
        height="20"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line x1="4" y1="7" x2="14" y2="7" stroke="currentColor" strokeWidth="1" />
      <line x1="4" y1="10" x2="14" y2="10" stroke="currentColor" strokeWidth="1" />
      <line x1="4" y1="13" x2="10" y2="13" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M1.5 6L4.5 9L10.5 3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function formatPosterMoney(money: PosterMoney) {
  if (money.currency === "USD") {
    return `$${money.amount.toLocaleString("en-US")}`;
  }

  return `${money.amount.toLocaleString("sr-RS")} RSD`;
}
