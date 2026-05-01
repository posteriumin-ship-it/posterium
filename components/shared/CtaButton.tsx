import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const BASE =
  "inline-flex min-h-[48px] items-center justify-center rounded-full px-6 caption text-[12px] tracking-[0.2em] transition-[background-color,border-color,transform] duration-[280ms] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5";

const ARROW = (
  <span aria-hidden="true" className="ml-2">
    →
  </span>
);

export function AccentButton({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(BASE, "bg-accent text-paper-warm hover:bg-accent-soft", className)}
    >
      {children}
      {ARROW}
    </Link>
  );
}

export function GhostButton({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        BASE,
        "border border-ivory/18 text-ivory hover:border-ivory/34 hover:bg-ivory/[0.04]",
        className,
      )}
    >
      {children}
      {ARROW}
    </Link>
  );
}

export function CyanButton({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        BASE,
        "border border-cyan/30 text-cyan hover:border-cyan/50 hover:bg-cyan/[0.06]",
        className,
      )}
    >
      {children}
      {ARROW}
    </Link>
  );
}
