import Link from "next/link";
import { Wordmark } from "@/components/chrome/Wordmark";
import { FOOTER_LINK_GROUPS } from "./content";

export function PosterHomeFooter() {
  return (
    <footer className="bg-[#0d0f12] text-paper-warm">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-10 md:px-10 md:py-12">
        <div className="grid gap-8 border-t border-white/8 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:pt-10">
          <div className="max-w-[520px]">
            <Wordmark
              variant="ivory"
              className="text-[22px] uppercase tracking-[0.22em]"
            />
            <p className="mt-4 font-serif text-[15px] leading-[1.6] text-paper-warm/68 md:text-[16px]">
              Posterium za automobile koji zaslužuju više od fotografije u
              galeriji. Tvoj auto, tvoj poster, tvoj zid.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-warm/40">
              Posterium · posteri · rad po meri
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="caption text-accent-soft">{group.title}</p>
                <nav className="mt-4 flex flex-col gap-3">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex min-h-11 items-center font-serif text-[16px] leading-[1.4] text-paper-warm/78 transition-colors duration-[120ms] hover:text-paper-warm md:min-h-8 md:text-[17px]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
