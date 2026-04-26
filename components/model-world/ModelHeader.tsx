"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DomainSwitch } from "@/components/chrome/DomainSwitch";
import { Wordmark } from "@/components/chrome/Wordmark";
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
          "sticky top-0 z-50 w-full border-b",
          "transition-[background-color,backdrop-filter,border-color] duration-[280ms]",
          "[transition-timing-function:var(--ease-expo)]",
          scrolled
            ? "border-ivory/10 bg-carbon/88 backdrop-blur-md"
            : "border-transparent bg-carbon/0 backdrop-blur-0",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[var(--container-page)] items-center gap-6 px-5 md:h-[72px] md:px-8">
          <Link
            href="/"
            aria-label="Posterium — nazad na ulaz"
            className="flex shrink-0 items-center"
          >
            <Wordmark
              variant="ivory"
              className="text-[15px] tracking-[0.18em] uppercase md:text-[16px]"
            />
          </Link>

          <DomainSwitch
            activeDomain="modeli"
            variant="ivory"
            className="hidden lg:inline-flex"
          />

          <nav
            aria-label="Model world navigacija"
            className="hidden flex-1 items-center justify-center gap-8 md:flex"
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
                  className="caption text-[11px] tracking-[0.22em] text-ivory/54 transition-colors duration-[120ms] hover:text-ivory"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <span className="caption hidden text-[11px] tracking-[0.22em] text-ivory/52 lg:inline-flex">
              Modeli
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Zatvori meni" : "Otvori meni"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ivory transition-colors duration-[120ms] hover:bg-ivory/5 md:hidden"
            >
              <HamburgerIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-carbon md:hidden"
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
                      "font-serif py-3 text-[30px] leading-tight",
                      active ? "text-ivory" : "text-ivory/70",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 border-t border-ivory/10 pt-6">
              <p className="caption text-[12px] tracking-[0.22em] text-ivory/45">
                Collector showroom · metalni · sklapanje
              </p>
            </div>

            <div className="mt-6 flex flex-col">
              {UTILITY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif py-2 text-[24px] leading-tight text-ivory/88"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={cn(
                "mt-auto inline-flex h-12 w-full items-center justify-center rounded-full",
                "border border-ivory/14 bg-ivory/0 text-ivory",
                "caption text-[12px] tracking-[0.22em]",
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
        "caption relative py-2 text-[11px] tracking-[0.22em]",
        "transition-colors duration-[120ms]",
        active ? "text-ivory" : "text-ivory/66 hover:text-ivory",
      )}
      aria-current={active ? "page" : undefined}
    >
      {item.label}
      {active && (
        <span
          aria-hidden="true"
          className="absolute inset-x-2 -bottom-[1px] h-px bg-ivory/72"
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
