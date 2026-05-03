"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export interface ListingFilterOption {
  value: string;
  label: string;
  href: string;
  active: boolean;
  count?: number;
}

export interface ListingFilterGroup {
  key: string;
  label: string;
  options: readonly ListingFilterOption[];
}

export interface ListingActiveFilterPill {
  key: string;
  label: string;
  href: string;
}

export function ListingFilterControls({
  groups,
  activePills,
  activeFilterCount,
  totalCount,
  filteredCount,
  resetHref,
  children,
}: {
  groups: readonly ListingFilterGroup[];
  activePills: readonly ListingActiveFilterPill[];
  activeFilterCount: number;
  totalCount: number;
  filteredCount: number;
  resetHref: string;
  children: ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  return (
    <>
      <div className="sticky top-[60px] z-30 border-b border-line bg-graphite-soft/75 backdrop-blur-md">
        <div className="mx-auto flex min-h-11 max-w-[1360px] items-center justify-between gap-2 px-4 py-2 min-[901px]:gap-4 min-[901px]:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 min-[420px]:gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-[2px] border border-line-mid px-3 py-1.5",
                "font-mono text-[9px] uppercase tracking-[0.16em] text-chalk-mid",
                "transition-colors duration-[180ms] hover:border-line-hi hover:text-chalk",
                "min-[901px]:hidden",
                activeFilterCount > 0 && "border-steel/35 bg-steel-dim text-steel",
              )}
            >
              <FilterIcon />
              Filteri
              {activeFilterCount > 0 && (
                <span className="text-[8px]">({activeFilterCount})</span>
              )}
            </button>

            <p className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-chalk-dim min-[360px]:block">
              {activeFilterCount > 0
                ? `${filteredCount} od ${totalCount}`
                : `${totalCount} komada`}
            </p>

            {activePills.length > 0 && (
              <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {activePills.map((pill) => (
                  <Link
                    key={pill.key}
                    href={pill.href}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border border-steel/25 bg-steel-dim px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-steel transition-colors duration-[180ms] hover:border-steel/40"
                  >
                    {pill.label}
                    <span aria-hidden="true" className="text-[10px] text-steel/70">
                      x
                    </span>
                  </Link>
                ))}

                <Link
                  href={resetHref}
                  className="inline-flex shrink-0 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-chalk-dim transition-colors duration-[180ms] hover:text-chalk"
                >
                  Resetuj sve
                </Link>
              </div>
            )}
          </div>

          <div className="hidden shrink-0 items-center gap-3 min-[760px]:flex">
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-chalk-dim">
              Raspored
            </span>
            <span className="border-b border-steel pb-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-chalk">
              Kolekcija
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1360px] px-4 min-[901px]:px-8">
        <aside className="hidden w-[220px] shrink-0 border-r border-line pr-5 min-[901px]:block">
          <div className="sticky top-[105px] max-h-[calc(100vh-105px)] overflow-y-auto py-7">
            <FilterPanel
              groups={groups}
              activePills={activePills}
              activeFilterCount={activeFilterCount}
              resetHref={resetHref}
            />
          </div>
        </aside>

        <div className="min-w-0 flex-1 py-7 min-[901px]:pl-7">{children}</div>
      </div>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-[70] min-[901px]:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filteri za modele"
        >
          <button
            type="button"
            aria-label="Zatvori filtere"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 left-0 w-[min(340px,calc(100vw-24px))] overflow-y-auto border-r border-line-mid bg-graphite-soft shadow-[0_24px_80px_-24px_rgb(0_0_0_/_0.75)]">
            <div className="flex h-[60px] items-center justify-between border-b border-line px-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-chalk-dim">
                Filteri
              </p>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-[2px] border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-chalk-dim"
              >
                Zatvori
              </button>
            </div>
            <div className="p-5">
              <FilterPanel
                groups={groups}
                activePills={activePills}
                activeFilterCount={activeFilterCount}
                resetHref={resetHref}
                onNavigate={() => setDrawerOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function FilterPanel({
  groups,
  activePills,
  activeFilterCount,
  resetHref,
  onNavigate,
}: {
  groups: readonly ListingFilterGroup[];
  activePills: readonly ListingActiveFilterPill[];
  activeFilterCount: number;
  resetHref: string;
  onNavigate?: () => void;
}) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-chalk-dim">
          Filteri
        </p>
        {activeFilterCount > 0 && (
          <Link
            href={resetHref}
            onClick={onNavigate}
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-steel transition-opacity duration-[180ms] hover:opacity-75"
          >
            Resetuj
          </Link>
        )}
      </div>

      {activePills.length > 0 && (
        <div className="mb-5 flex flex-wrap gap-1.5">
          {activePills.map((pill) => (
            <Link
              key={pill.key}
              href={pill.href}
              onClick={onNavigate}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-steel/25 bg-steel-dim px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-steel"
            >
              {pill.label}
              <span aria-hidden="true" className="text-[10px] text-steel/70">
                x
              </span>
            </Link>
          ))}
        </div>
      )}

      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.key} className="border-b border-line pb-5 last:border-b-0 last:pb-0">
            <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-chalk-dim">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.options.map((option) => (
                <FilterOptionLink
                  key={option.value}
                  option={option}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FilterOptionLink({
  option,
  onNavigate,
}: {
  option: ListingFilterOption;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={option.href}
      onClick={onNavigate}
      aria-current={option.active ? "true" : undefined}
      className={cn(
        "flex min-h-7 items-center gap-2 rounded-[2px] py-1.5 font-mono text-[10px] uppercase tracking-[0.1em]",
        "transition-colors duration-[180ms]",
        option.active ? "text-chalk" : "text-chalk-mid hover:text-chalk",
      )}
    >
      <span
        className={cn(
          "flex h-[13px] w-[13px] shrink-0 items-center justify-center rounded-[2px] border",
          "transition-colors duration-[180ms]",
          option.active
            ? "border-steel bg-steel text-graphite"
            : "border-line-mid bg-transparent",
        )}
      >
        {option.active && <CheckIcon />}
      </span>
      <span className="min-w-0 flex-1 truncate">{option.label}</span>
      {typeof option.count === "number" && (
        <span className="ml-auto text-[9px] text-chalk-ghost">{option.count}</span>
      )}
    </Link>
  );
}

function FilterIcon() {
  return (
    <svg width="11" height="10" viewBox="0 0 11 10" fill="none" aria-hidden="true">
      <path
        d="M1 2h9M2.5 5h6M4 8h3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
      <path
        d="M2 4.6 3.6 6.2 7 2.8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.3"
      />
    </svg>
  );
}
