import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const OWNER_NAV = [
  { href: "/owner", label: "Overview" },
  { href: "/owner/upiti", label: "Upiti" },
  { href: "/owner/proizvodi", label: "Proizvodi" },
  { href: "/owner/dobavljaci/importi", label: "Importi" },
  { href: "/owner/dobavljaci/kandidati", label: "Kandidati" },
  { href: "/owner/dobavljaci/draft-proizvodi", label: "Draft proizvodi" },
  { href: "/owner/dobavljaci/objavljeni-modeli", label: "Objavljeni modeli" },
  { href: "/owner/dobavljaci/catalog-diagnostics", label: "Catalog diagnostics" },
  { href: "/owner/analytics", label: "Analytics" },
] as const;

function isOwnerNavActive(href: string, pathname: string) {
  if (href === pathname) return true;

  if (
    href === "/owner/dobavljaci/importi" &&
    (pathname.startsWith("/owner/dobavljaci/importi") ||
      pathname === "/owner/dobavljaci/import-preview")
  ) {
    return true;
  }

  if (
    href === "/owner/dobavljaci/kandidati" &&
    pathname.startsWith("/owner/dobavljaci/kandidati")
  ) {
    return true;
  }

  if (
    href === "/owner/dobavljaci/draft-proizvodi" &&
    pathname.startsWith("/owner/dobavljaci/draft-proizvodi")
  ) {
    return true;
  }

  if (
    href === "/owner/dobavljaci/objavljeni-modeli" &&
    pathname.startsWith("/owner/dobavljaci/objavljeni-modeli")
  ) {
    return true;
  }

  if (
    href === "/owner/dobavljaci/catalog-diagnostics" &&
    pathname.startsWith("/owner/dobavljaci/catalog-diagnostics")
  ) {
    return true;
  }

  return false;
}

export function OwnerShell({
  title,
  description,
  pathname,
  children,
}: {
  title: string;
  description: string;
  pathname: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-carbon text-ivory">
      <div className="border-b border-ivory/10 bg-carbon-soft/88">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-8 md:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <p className="caption text-ivory/46">Posterium · Owner Systems</p>
              <h1 className="mt-4 font-serif text-[clamp(34px,4vw,54px)] leading-[1.05] text-ivory">
                {title}
              </h1>
              <p className="mt-4 max-w-[60ch] font-serif text-[17px] leading-[1.62] text-ivory/74">
                {description}
              </p>
            </div>

            <nav className="flex flex-wrap gap-3" aria-label="Owner navigacija">
              {OWNER_NAV.map((item) => {
                const active = isOwnerNavActive(item.href, pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-10 items-center rounded-full px-4",
                      "caption text-[11px] tracking-[0.22em]",
                      "transition-[transform,background-color,border-color,color] duration-[var(--duration-short)]",
                      "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
                      active
                        ? "bg-ivory text-carbon"
                        : "border border-ivory/14 bg-ivory/0 text-ivory hover:border-ivory/24 hover:bg-ivory/[0.04]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[var(--container-page)] px-6 py-10 md:px-10 md:py-12">
        {children}
      </div>
    </main>
  );
}

export function OwnerConfigNotice() {
  return (
    <section className="rounded-[3px] border border-amber-200/18 bg-amber-200/[0.06] p-5 text-amber-50">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-100/66">
        Owner DB nije povezan
      </p>
      <p className="mt-3 font-serif text-[16px] leading-[1.58] text-amber-50/82">
        Dodaj `NEON_DATABASE_URL` u okruženje da bi inquiry evidencija, status
        override-i i analytics postali aktivni. Public sajt i dalje radi sa
        content default statusima.
      </p>
    </section>
  );
}

export function OwnerMetricCard({
  label,
  value,
  helper,
}: {
  label: string;
  value: string | number;
  helper: string;
}) {
  return (
    <article className="rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
        {label}
      </p>
      <p className="mt-4 font-serif text-[36px] leading-none text-ivory">
        {value}
      </p>
      <p className="mt-4 font-serif text-[15px] leading-[1.56] text-ivory/70">
        {helper}
      </p>
    </article>
  );
}

export function OwnerSection({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-6 md:p-7">
      <div className="max-w-[68ch]">
        <p className="caption text-ivory/46">Owner utility</p>
        <h2 className="mt-4 font-serif text-[30px] leading-[1.08] text-ivory">
          {title}
        </h2>
        <p className="mt-4 font-serif text-[16px] leading-[1.62] text-ivory/74">
          {body}
        </p>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function formatOwnerDate(value: string) {
  return new Intl.DateTimeFormat("sr-RS", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function formatOwnerStatus(status: string) {
  switch (status) {
    case "new":
      return "Novo";
    case "in_progress":
      return "U toku";
    case "answered":
      return "Odgovoreno";
    case "closed":
      return "Zatvoreno";
    case "available":
      return "Dostupno";
    case "inquiry":
      return "Na upit";
    case "sold-out":
      return "Bez komada";
    default:
      return status;
  }
}
