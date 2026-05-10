"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { recordClientEvent } from "@/lib/analytics/client";
import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";

interface NavItem {
  label: string;
  href: string;
}

const PRIMARY_NAV: readonly NavItem[] = [
  { label: "Poruči", href: POSTER_ORDER_ROUTE },
  { label: "Stilovi", href: "/posteri#poster-home-styles-section" },
  { label: "Vodič", href: "/posteri/photo-guide" },
  { label: "Pomoć", href: "/posteri/help" },
  { label: "O nama", href: "/posteri/about" },
];

const TOP_VISIBLE_ZONE = 24;
const HIDE_AFTER_SCROLL = 132;
const SCROLL_NOISE = 3;
const DOWN_HIDE_DRIFT = 34;
const UP_SHOW_DRIFT = 18;
const COMPRESS_AFTER_SCROLL = 96;

export function PosterHeader() {
  const pathname = usePathname() ?? "";
  const isPosterHome = pathname === "/" || pathname === "/posteri";
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroActive, setHeroActive] = useState(isPosterHome);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [headerCompressed, setHeaderCompressed] = useState(false);
  const lastScrollRef = useRef(0);
  const driftRef = useRef(0);
  const heroActiveRef = useRef(isPosterHome);
  const headerVisibleRef = useRef(true);

  useEffect(() => {
    let rafId = 0;
    let timeoutId = 0;

    const applyHeaderVisible = (nextVisible: boolean) => {
      headerVisibleRef.current = nextVisible;
      setHeaderVisible((current) =>
        current === nextVisible ? current : nextVisible,
      );
    };

    const sync = () => {
      const scrollY = window.scrollY;
      const onPosterHome = pathname === "/" || pathname === "/posteri";
      const hero = onPosterHome
        ? document.querySelector<HTMLElement>("[data-poster-home-hero]")
        : null;
      const rect = hero?.getBoundingClientRect();
      const heroExitThreshold = Math.max(96, window.innerHeight * 0.12);
      const heroEnterThreshold = heroExitThreshold + 82;
      const nextHeroActive = Boolean(
        onPosterHome &&
          rect &&
          (heroActiveRef.current
            ? rect.bottom > heroExitThreshold
            : rect.bottom > heroEnterThreshold),
      );
      const nextCompressed =
        scrollY > COMPRESS_AFTER_SCROLL && (!onPosterHome || !nextHeroActive);

      const delta = scrollY - lastScrollRef.current;
      lastScrollRef.current = scrollY;

      setHeaderCompressed((current) =>
        current === nextCompressed ? current : nextCompressed,
      );

      if (menuOpen || scrollY <= TOP_VISIBLE_ZONE) {
        driftRef.current = 0;
        applyHeaderVisible(true);
      } else if (Math.abs(delta) >= SCROLL_NOISE) {
        if (
          (delta > 0 && driftRef.current < 0) ||
          (delta < 0 && driftRef.current > 0)
        ) {
          driftRef.current = delta;
        } else {
          driftRef.current += delta;
        }

        const downTrigger = nextHeroActive
          ? DOWN_HIDE_DRIFT + 8
          : DOWN_HIDE_DRIFT;
        const upTrigger = nextHeroActive
          ? UP_SHOW_DRIFT + 4
          : UP_SHOW_DRIFT;

        if (
          scrollY > HIDE_AFTER_SCROLL &&
          driftRef.current >= downTrigger &&
          headerVisibleRef.current
        ) {
          driftRef.current = 0;
          applyHeaderVisible(false);
        } else if (
          driftRef.current <= -upTrigger &&
          !headerVisibleRef.current
        ) {
          driftRef.current = 0;
          applyHeaderVisible(true);
        }
      }

      if (scrollY <= TOP_VISIBLE_ZONE) applyHeaderVisible(true);

      heroActiveRef.current = nextHeroActive;
      setHeroActive((current) => (current === nextHeroActive ? current : nextHeroActive));
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        sync();
      });
    };

    heroActiveRef.current = pathname === "/" || pathname === "/posteri";
    headerVisibleRef.current = true;
    driftRef.current = 0;
    lastScrollRef.current = window.scrollY;
    setHeaderVisible(true);
    setHeaderCompressed(false);
    schedule();
    timeoutId = window.setTimeout(schedule, 80);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [menuOpen, pathname]);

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

  const heroTone =
    (pathname === "/" || pathname === "/posteri") && heroActive && !menuOpen;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 h-[60px] w-full",
          "transition-[height,transform,opacity] duration-[420ms]",
          "[transition-timing-function:var(--ease-expo)]",
          headerCompressed ? "md:h-[56px]" : "md:h-[60px]",
          headerVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-[110%] opacity-0",
        )}
      >
        <div
          className={cn(
            "h-full w-full border-b",
            "transition-[background-color,backdrop-filter,border-color,box-shadow] duration-[360ms]",
            "[transition-timing-function:var(--ease-expo)]",
            heroTone
              ? "border-transparent bg-transparent shadow-none backdrop-blur-0"
              : "border-ink-soft/10 bg-paper-warm/92 shadow-[0_16px_34px_-30px_rgb(19_27_31_/_0.22)] backdrop-blur-md",
          )}
        >
          <div className="mx-auto flex h-full max-w-[var(--container-page)] items-center gap-3 px-4 sm:gap-4 sm:px-5 lg:px-8">
            <Link
              href="/"
              aria-label="Posterium — nazad na početnu"
              className="group flex min-h-11 min-w-0 shrink-0 items-center"
            >
              <PosterBrandLockup heroTone={heroTone} />
            </Link>

            <PosterFocusBadge heroTone={heroTone} className="hidden md:inline-flex" />

            <nav
              aria-label="Glavna navigacija za postere"
              className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-7"
            >
              {PRIMARY_NAV.map((item) => (
                <HeaderNavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  tone={heroTone ? "hero" : "warm"}
                />
              ))}
            </nav>

            <div className="ml-auto hidden items-center gap-2 lg:flex">
              <span
                className={cn(
                  "inline-flex h-8 items-center gap-1 rounded-[2px] border px-2.5 font-mono text-[10px] uppercase tracking-[0.16em]",
                  heroTone
                    ? "border-paper-warm/10 text-paper-warm/72"
                    : "border-ink-soft/10 text-ink-soft/62",
                )}
              >
                SR
                <span aria-hidden="true" className="text-[9px]">
                  ▾
                </span>
              </span>

              <HeaderIconLink
                href="/posteri#poster-home-styles-section"
                label="Istraži stilove"
                tone={heroTone ? "hero" : "warm"}
              >
                <SearchIcon />
              </HeaderIconLink>

              <HeaderIconLink
                href={POSTER_ORDER_ROUTE}
                label="Napravi poster"
                tone={heroTone ? "hero" : "warm"}
                trackingSurface="poster-header-desktop-icon:order"
              >
                <BagIcon />
              </HeaderIconLink>
            </div>

            <div className="ml-auto flex items-center gap-2 lg:hidden">
              <HeaderIconLink
                href={POSTER_ORDER_ROUTE}
                label="Napravi poster"
                tone={heroTone ? "hero" : "warm"}
                trackingSurface="poster-header-mobile-icon:order"
              >
                <BagIcon />
              </HeaderIconLink>

              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                aria-label={menuOpen ? "Zatvori meni" : "Otvori meni"}
                aria-expanded={menuOpen}
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors duration-[180ms]",
                  heroTone
                    ? "border-paper-warm/10 text-paper-warm hover:bg-paper-warm/8"
                    : "border-ink-soft/10 text-ink-soft hover:bg-ink-soft/5",
                )}
              >
                <HamburgerIcon open={menuOpen} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-paper-warm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilna navigacija za postere"
        >
          <div className="flex h-full w-full flex-col px-6 pb-10 pt-24">
            <PosterFocusBadge
              heroTone={false}
              className="mb-8 inline-flex w-fit"
            />

            <nav className="flex flex-col" aria-label="Primarna mobilna navigacija">
              {PRIMARY_NAV.map((item) => {
                const active =
                  item.href === "/posteri"
                    ? pathname === "/posteri"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      if (item.href === POSTER_ORDER_ROUTE) {
                        recordClientEvent({
                          eventName: "poster_cta_click",
                          surface: "poster-header-mobile-nav:order",
                          href: item.href,
                        });
                      }
                      setMenuOpen(false);
                    }}
                    className={cn(
                      "font-serif py-3 text-[30px] leading-tight",
                      active ? "text-ink-deep" : "text-ink-soft",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 border-t border-ink-soft/10 pt-6">
              <p className="caption text-[12px] tracking-[0.22em] text-ink-soft/45">
                Posteri · vodiči · pomoć
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <HeaderIconLink
                href="/posteri#poster-home-styles-section"
                label="Istraži stilove"
                tone="warm"
              >
                <SearchIcon />
              </HeaderIconLink>
              <HeaderIconLink
                href={POSTER_ORDER_ROUTE}
                label="Napravi poster"
                tone="warm"
                trackingSurface="poster-header-menu-icon:order"
              >
                <BagIcon />
              </HeaderIconLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function PosterFocusBadge({
  heroTone,
  className,
}: {
  heroTone: boolean;
  className?: string;
}) {
  return (
    <span
      aria-label="Posterium fokus: custom automobilski posteri"
      className={cn(
        "items-center rounded-[3px] border px-3 py-2 shadow-[0_12px_28px_-24px_rgb(19_27_31_/_0.28)]",
        "font-mono text-[10px] uppercase tracking-[0.18em]",
        heroTone
          ? "border-paper-warm/12 bg-[rgb(18_32_38_/_0.28)] text-paper-warm/78 backdrop-blur-sm"
          : "border-ink-soft/10 bg-paper-cool/86 text-ink-soft/62 backdrop-blur-sm",
        className,
      )}
    >
      Custom posteri
    </span>
  );
}

function PosterBrandLockup({ heroTone }: { heroTone: boolean }) {
  return (
    <span
      className={cn(
        "flex min-w-0 items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] transition-colors duration-[160ms] min-[380px]:gap-2.5 min-[380px]:text-[10px] min-[380px]:tracking-[0.18em] sm:text-[11px]",
        heroTone
          ? "text-paper-warm group-hover:text-accent-soft"
          : "text-ink-deep group-hover:text-accent",
      )}
    >
      <span>POSTERIUM</span>
      <span
        aria-hidden="true"
        className={cn(
          "h-3.5 w-px",
          heroTone ? "bg-paper-warm/34" : "bg-ink-soft/22",
        )}
      />
      <span className={heroTone ? "text-accent-soft" : "text-accent"}>
        POSTERI
      </span>
    </span>
  );
}

function HeaderNavLink({
  item,
  pathname,
  tone,
}: {
  item: NavItem;
  pathname: string;
  tone: "warm" | "hero";
}) {
  const active =
    item.href === "/posteri"
      ? pathname === "/posteri"
      : pathname.startsWith(item.href);

  return (
    <Link
      href={item.href}
      onClick={() => {
        if (item.href === POSTER_ORDER_ROUTE) {
          recordClientEvent({
            eventName: "poster_cta_click",
            surface: "poster-header-nav:order",
            href: item.href,
          });
        }
      }}
      className={cn(
        "relative py-2 font-mono text-[10px] uppercase tracking-[0.16em] xl:text-[11px]",
        "transition-colors duration-[120ms]",
        tone === "hero" &&
          (active
            ? "text-paper-warm"
            : "text-paper-warm/66 hover:text-paper-warm"),
        tone === "warm" &&
          (active ? "text-ink-deep" : "text-ink-soft/70 hover:text-ink-soft"),
      )}
      aria-current={active ? "page" : undefined}
    >
      {item.label}
      {active && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-1 -bottom-[1px] h-px",
            tone === "hero" ? "bg-paper-warm/78" : "bg-accent",
          )}
        />
      )}
    </Link>
  );
}

function HeaderIconLink({
  href,
  label,
  tone,
  children,
  trackingSurface,
}: {
  href: string;
  label: string;
  tone: "warm" | "hero";
  children: ReactNode;
  trackingSurface?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      onClick={() => {
        if (trackingSurface) {
          recordClientEvent({
            eventName: "poster_cta_click",
            surface: trackingSurface,
            href,
          });
        }
      }}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors duration-[180ms] lg:h-9 lg:w-9",
        tone === "hero" &&
          "border-paper-warm/10 text-paper-warm/78 hover:bg-paper-warm/8 hover:text-paper-warm",
        tone === "warm" &&
          "border-ink-soft/10 text-ink-soft/68 hover:bg-accent/8 hover:text-ink-soft",
      )}
    >
      {children}
    </Link>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]">
      <path
        d="M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm9 2-5.2-5.2"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]">
      <path
        d="M7 8h10l-1 10H8L7 8Zm2 0a3 3 0 1 1 6 0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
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
