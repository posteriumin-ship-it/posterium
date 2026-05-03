"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DomainSwitch } from "@/components/chrome/DomainSwitch";
import { cn } from "@/lib/utils/cn";

interface NavItem {
  label: string;
  href: string;
}

const PRIMARY_NAV: readonly NavItem[] = [
  { label: "Hub", href: "/modeli" },
  { label: "Metalni modeli", href: "/modeli/metalni" },
  { label: "Modeli za sklapanje", href: "/modeli/sklapanje" },
] as const;

const UTILITY_NAV: readonly NavItem[] = [
  { label: "Pomoć", href: "/pomoc" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export function ModelHeader() {
  const pathname = usePathname() ?? "";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b bg-graphite/92 backdrop-blur-xl",
          "transition-[background-color,border-color,box-shadow] duration-[360ms]",
          "[transition-timing-function:var(--ease-expo)]",
          scrolled
            ? "border-steel/18 shadow-[0_18px_44px_-34px_rgb(0_0_0_/_0.74)]"
            : "border-line",
        )}
      >
        <div className="mx-auto flex h-[60px] max-w-[var(--container-page)] items-center gap-3 px-4 sm:gap-4 sm:px-5 lg:px-8">
          <Link
            href="/"
            aria-label="Posterium — nazad na ulaz"
            className="group flex min-w-0 shrink-0 items-center"
          >
            <span className="flex min-w-0 items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-chalk transition-colors duration-[160ms] group-hover:text-steel min-[380px]:gap-2.5 min-[380px]:text-[10px] min-[380px]:tracking-[0.18em] sm:text-[11px]">
              <span>POSTERIUM</span>
              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-line-hi"
              />
              <span className="text-steel">MODELI</span>
            </span>
          </Link>

          <DomainSwitch
            activeDomain="modeli"
            variant="ivory"
            className="hidden xl:inline-flex"
          />

          <nav
            aria-label="Model world navigacija"
            className="hidden flex-1 items-center justify-center gap-5 md:flex xl:gap-7"
          >
            {PRIMARY_NAV.map((item) => (
              <HeaderNavLink key={item.href} item={item} pathname={pathname} />
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3 md:gap-4">
            <nav
              aria-label="Shared pomoć i kontakt"
              className="hidden items-center gap-4 lg:flex"
            >
              {UTILITY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-dim transition-colors duration-[120ms] hover:text-steel"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Zatvori meni" : "Otvori meni"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-line text-chalk transition-colors duration-[120ms] hover:border-steel/24 hover:bg-steel-glow hover:text-steel md:hidden"
            >
              <HamburgerIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-graphite md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilna navigacija za modele"
        >
          <div className="flex h-full w-full flex-col px-6 pb-10 pt-24">
            <DomainSwitch
              activeDomain="modeli"
              variant="ivory"
              className="mb-8 w-fit"
            />

            <nav className="flex flex-col" aria-label="Mobilna navigacija">
              {PRIMARY_NAV.map((item) => {
                const active = item.href === "/modeli"
                  ? pathname === "/modeli"
                  : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "break-words py-3 font-serif text-[28px] leading-tight min-[380px]:text-[30px]",
                      active ? "text-steel" : "text-chalk-mid",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 border-t border-line-mid pt-6">
              <p className="caption text-[12px] tracking-[0.18em] text-chalk-dim">
                Collector showroom · metalni · sklapanje
              </p>
            </div>

            <div className="mt-6 flex flex-col">
              {UTILITY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif py-2 text-[24px] leading-tight text-chalk"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={cn(
                "mt-auto inline-flex h-12 w-full items-center justify-center rounded-[2px]",
                "border border-line-mid bg-steel-glow text-chalk",
                "caption text-[12px] tracking-[0.18em]",
              )}
            >
              Nazad na ulaz
              <span aria-hidden="true" className="ml-2 text-[14px] leading-none">
                →
              </span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

function HeaderNavLink({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  const active =
    item.href === "/modeli"
      ? pathname === "/modeli"
      : pathname.startsWith(item.href);

  return (
    <Link
      href={item.href}
      className={cn(
        "relative py-2 font-mono text-[10px] uppercase tracking-[0.16em] xl:text-[11px]",
        "transition-colors duration-[120ms]",
        active ? "text-steel" : "text-chalk-dim hover:text-chalk",
      )}
      aria-current={active ? "page" : undefined}
    >
      {item.label}
      {active && (
        <span
          aria-hidden="true"
          className="absolute inset-x-1 -bottom-[1px] h-px bg-steel/80"
        />
      )}
    </Link>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative inline-block h-4 w-5" aria-hidden="true">
      <span
        className={cn(
          "absolute left-0 right-0 h-[1.5px] bg-current",
          "transition-all duration-[280ms] [transition-timing-function:var(--ease-expo)]",
          open ? "top-1/2 rotate-45" : "top-[4px]",
        )}
      />
      <span
        className={cn(
          "absolute left-0 right-0 h-[1.5px] bg-current",
          "transition-all duration-[280ms] [transition-timing-function:var(--ease-expo)]",
          open ? "top-1/2 -rotate-45" : "bottom-[4px]",
        )}
      />
    </span>
  );
}
