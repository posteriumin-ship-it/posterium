"use client";

import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type DomainSwitchVariant = "warm" | "ivory";
type DomainSwitchDomain = "posteri" | "modeli";

const DOMAIN_ITEMS = [
  { label: "Posteri", href: "/posteri", domain: "posteri" },
  { label: "Modeli", href: "/modeli", domain: "modeli" },
] as const;

export function DomainSwitch({
  activeDomain,
  variant,
  className,
}: {
  activeDomain: DomainSwitchDomain;
  variant: DomainSwitchVariant;
  className?: string;
}) {
  return (
    <nav
      aria-label="Posterium domain switch"
      className={cn(
        "inline-flex items-center rounded-[3px] border p-0.5",
        "shadow-[0_12px_28px_-24px_rgb(0_0_0_/_0.32)]",
        variant === "warm" &&
          "border-ink-soft/10 bg-paper-cool/86 backdrop-blur-sm",
        variant === "ivory" &&
          "border-line-mid bg-graphite-soft/88 backdrop-blur-sm",
        className,
      )}
    >
      {DOMAIN_ITEMS.map((item) => {
        const active = item.domain === activeDomain;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-8 min-w-[76px] items-center justify-center rounded-[2px] px-3",
              "caption text-[10px] tracking-[0.18em]",
              "transition-[background-color,border-color,color] duration-[var(--duration-short)]",
              "[transition-timing-function:var(--ease-expo)]",
              variant === "warm" &&
                active &&
                "bg-ink-soft text-paper-warm shadow-[0_8px_18px_-15px_rgb(19_27_31_/_0.34)]",
              variant === "warm" &&
                !active &&
                "text-ink-soft/62 hover:bg-ink-soft/5 hover:text-ink-soft",
              variant === "ivory" &&
                active &&
                "border border-steel/24 bg-steel-dim text-steel shadow-[0_8px_20px_-16px_rgb(125_164_178_/_0.34)]",
              variant === "ivory" &&
                !active &&
                "border border-transparent text-chalk-dim hover:bg-steel-glow hover:text-chalk",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
