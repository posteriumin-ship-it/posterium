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
        "inline-flex items-center rounded-full border p-1",
        "shadow-[0_10px_28px_-24px_rgb(0_0_0_/_0.28)]",
        variant === "warm" &&
          "border-ink-soft/10 bg-paper-cool/92 backdrop-blur-sm",
        variant === "ivory" &&
          "border-ivory/12 bg-carbon-soft/88 backdrop-blur-sm",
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
              "inline-flex min-h-9 min-w-[88px] items-center justify-center rounded-full px-4",
              "caption text-[11px] tracking-[0.22em]",
              "transition-[background-color,color,transform] duration-[var(--duration-short)]",
              "[transition-timing-function:var(--ease-expo)] hover:-translate-y-px",
              variant === "warm" &&
                active &&
                "bg-accent text-paper-warm shadow-[0_8px_16px_-12px_rgb(255_106_61_/_0.32)]",
              variant === "warm" &&
                !active &&
                "text-ink-soft/62 hover:text-accent",
              variant === "ivory" &&
                active &&
                "bg-accent text-paper-warm shadow-[0_8px_16px_-12px_rgb(255_106_61_/_0.32)]",
              variant === "ivory" &&
                !active &&
                "text-ivory/62 hover:text-ivory",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
