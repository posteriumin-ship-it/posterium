import Image from "next/image";
import Link from "next/link";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";

const BAD_EXAMPLES = [
  {
    src: "/images/photo-guide/bad-examples/too-dark-car.jpg",
    alt: "Automobil fotografisan noću — previše taman kadar",
    title: "Previše taman kadar",
    body: "Kada je automobil u senci ili snimljen noću, gube se linije, oblik i detalji. Za najbolji rezultat treba da se vide konture, boja i karakter automobila.",
  },
  {
    src: "/images/photo-guide/bad-examples/backlit-car.webp",
    alt: "Automobil sa jakim svetlom iza — kontra svetlo",
    title: "Kontra svetlo",
    body: "Jako svetlo iza automobila može da sakrije oblik i detalje. Bolje je kada je auto jasno osvetljen sa strane ili iz pravca kamere.",
  },
  {
    src: "/images/photo-guide/bad-examples/multiple-cars-event.jpg",
    alt: "Više automobila u kadru — nejasan subjekt",
    title: "Previše automobila u kadru",
    body: "Ako je u kadru više automobila, teško je jasno izdvojiti koji model treba da bude osnova za poster. Najbolje je kada je tvoj automobil glavni fokus slike.",
  },
];

const RULES = [
  {
    num: "01",
    title: "Dnevno svetlo i čitljive linije.",
    body: "Ravnomerno dnevno svetlo čuva boje, detalje i proporcije karoserije. Jako senke i dramatičan osvetljaj otežavaju čist dizajn.",
  },
  {
    num: "02",
    title: "Ceo automobil mora biti u kadru.",
    body: "Ako je deo karoserije isečen ili zaklonjen, teže je postići preciznu kompoziciju. Što je automobil vidljiviji u celini, to je osnova bolja.",
  },
  {
    num: "03",
    title: "Nemaš idealnu fotografiju? Nema problema.",
    body: "Možeš poslati kadar na procenu ili nam prepustiti da pronađemo odgovarajuću referencu za tvoj model automobila.",
  },
];

const STEPS = [
  {
    num: "Korak 01",
    title: "Reci nam koji automobil voziš.",
    body: [
      "Sve počinje od tačnog modela. Ako nisi siguran oko nekih specifikacija, ne brini — to proveravamo zajedno sa tobom.",
      "Proces ne staje na tehničkoj nedoumici dok je automobil jasan.",
    ],
  },
  {
    num: "Korak 02",
    title: "Pošalji fotografiju ako je imaš.",
    body: [
      "Fotografija nije obavezna. Možeš poslati svoj kadar, a možeš i izabrati da pronađemo odgovarajuću referencu umesto tebe.",
      "Ovaj vodič ti pomaže da odabereš bolji kadar — nije prepreka za početak.",
    ],
  },
  {
    num: "Korak 03",
    title: "Mi dizajniramo poster prema tvom automobilu.",
    body: [
      "Čist, moderan poster u editorial stilu, prilagođen tvom automobilu i izabranom dizajnu.",
      "Nije poenta samo da je fotografija 'dobra' — bitno je da daje dovoljno osnove za precizan vizuelni identitet.",
    ],
  },
  {
    num: "Korak 04",
    title: "Dobijaš pregled pre finalne isporuke.",
    body: [
      "Pre nego što poster bude završen, dobijaš pregled dizajna. Štampa ili finalna priprema kreću tek nakon tvog odobrenja.",
      "Nema iznenađenja — final ide samo kada si zadovoljan onim što vidiš.",
    ],
  },
];

export function PhotoGuidePage() {
  return (
    <main className="w-full bg-paper-warm text-ink-soft">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_360px] lg:gap-12">
            <div className="max-w-[760px]">
              <p className="caption text-accent">Posterium · Vodič za fotografije</p>
              <h1 className="display font-serif mt-5 text-[clamp(40px,6vw,82px)] text-ink-soft">
                Tvoj automobil. Tvoj stil. Tvoj poster.
              </h1>
              <p className="mt-8 max-w-[64ch] font-serif text-[18px] leading-[1.6] text-ink-soft/80">
                Pošalji fotografiju svog automobila ili nam prepusti da pronađemo odgovarajuću
                referencu. Ovaj vodič ti pokazuje šta najviše pomaže da poster bude čist,
                precizan i vizuelno jak.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ActionLink
                  href={POSTER_ORDER_ROUTE}
                  label="Započni porudžbinu"
                  variant="primary"
                />
                <ActionLink href="/posteri/help" label="Otvori pomoć" variant="secondary" />
              </div>
            </div>

            <aside
              className={cn(
                "self-start rounded-2xl bg-paper-cool p-7 md:p-8",
                "ring-1 ring-inset ring-ink-soft/8",
              )}
            >
              <p className="caption text-accent">Najviše pomaže</p>
              <p className="mt-5 font-serif text-[16px] leading-[1.6] text-ink-soft/78">
                Ovaj vodič objašnjava šta stvarno pomaže, šta najčešće otežava izradu i kako
                proces može da krene čak i kada fotografija nije savršena.
              </p>
              <dl className="mt-8 space-y-5">
                {[
                  {
                    label: "Svetlo",
                    value: "Dnevno svetlo i čitljive linije auta daju bolju osnovu od dramatičnih senki.",
                  },
                  {
                    label: "Ceo auto",
                    value: "Što je automobil vidljiviji u celini, to je kompozicija preciznije izvediva.",
                  },
                  {
                    label: "Nemaš fotografiju?",
                    value: "Možemo pomoći ili pronaći odgovarajuću referencu za tvoj model.",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border-t border-ink-soft/8 pt-5 first:border-t-0 first:pt-0"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
                      {item.label}
                    </dt>
                    <dd className="mt-2 font-serif text-[16px] leading-[1.45] text-ink-soft">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Rules ────────────────────────────────────────────────────── */}
      <section className="relative bg-paper-cool">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-18">
          <p className="caption text-accent">Šta zaista pomaže</p>
          <h2 className="display font-serif mt-4 text-[clamp(28px,3.5vw,44px)] text-ink-soft">
            Tri stvari koje čine razliku.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {RULES.map((rule) => (
              <article
                key={rule.num}
                className="flex flex-col gap-5 rounded-2xl bg-paper-warm p-7 md:p-8 ring-1 ring-inset ring-ink-soft/6"
              >
                <span className="font-serif text-[13px] font-semibold tracking-[0.06em] text-accent/80">
                  {rule.num}
                </span>
                <h3 className="font-serif text-[24px] leading-[1.2] text-ink-soft">
                  {rule.title}
                </h3>
                <p className="font-serif text-[15px] leading-[1.65] text-ink-soft/72">
                  {rule.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bad Examples ─────────────────────────────────────────────── */}
      <section className="relative bg-paper-warm">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <p className="caption text-accent">Zašto ove fotografije nisu dobre?</p>
          <h2 className="display font-serif mt-4 text-[clamp(28px,3.5vw,52px)] text-ink-soft">
            Primeri koji ne daju dobar rezultat.
          </h2>
          <p className="mt-5 max-w-[60ch] font-serif text-[17px] leading-[1.6] text-ink-soft/72">
            Izbor prave fotografije pravi veliku razliku. Ovo su najčešće situacije koje
            otežavaju izradu čistog i preciznog postera.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BAD_EXAMPLES.map((ex) => (
              <article
                key={ex.title}
                className="overflow-hidden rounded-[20px] bg-paper-cool ring-1 ring-inset ring-ink-soft/6"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={ex.src}
                    alt={ex.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-accent font-semibold">
                    Problem
                  </p>
                  <h3 className="mt-2 font-serif text-[21px] leading-[1.25] text-ink-soft">
                    {ex.title}
                  </h3>
                  <p className="mt-3 font-serif text-[14px] leading-[1.65] text-ink-soft/68">
                    {ex.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Steps ────────────────────────────────────────────── */}
      <section className="relative bg-paper-cool">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <p className="caption text-accent">Kako ide proces</p>
          <h2 className="display font-serif mt-4 text-[clamp(28px,3.5vw,44px)] text-ink-soft">
            Od fotografije do postera.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {STEPS.map((step) => (
              <article
                key={step.num}
                className="rounded-2xl bg-paper-warm p-8 md:p-10 ring-1 ring-inset ring-ink-soft/6"
              >
                <p className="caption text-accent">{step.num}</p>
                <h3 className="display font-serif mt-4 text-[clamp(22px,2.8vw,36px)] text-ink-soft">
                  {step.title}
                </h3>
                <div className="mt-5 space-y-4 font-serif text-[15px] leading-[1.65] text-ink-soft/75">
                  {step.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Footer ───────────────────────────────────────────────── */}
      <section className="relative bg-ink-soft text-paper-warm">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-[680px]">
              <p className="caption text-accent-soft">Posterium · Vodič za fotografije</p>
              <h2 className="display font-serif mt-4 text-[clamp(34px,5vw,62px)] text-paper-warm">
                Spreman si da kreneš.
              </h2>
              <p className="mt-6 font-serif text-[17px] leading-[1.6] text-paper-warm/78">
                Sa fotografijom ili bez nje — proces može da počne. Pošalji nam automobil i
                zajedno ćemo pronaći pravi pravac za poster.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <ActionLink
                href={POSTER_ORDER_ROUTE}
                label="Započni porudžbinu"
                variant="darkPrimary"
              />
              <ActionLink href="/posteri/help" label="Otvori pomoć" variant="darkSecondary" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ActionLink({
  href,
  label,
  variant,
  external,
}: {
  href: string;
  label: string;
  variant: "primary" | "secondary" | "darkPrimary" | "darkSecondary";
  external?: boolean;
}) {
  const className = cn(
    "inline-flex min-h-12 items-center justify-center rounded-full px-5",
    "caption text-[12px] tracking-[0.22em]",
    "transition-[transform,background-color,color,border-color] duration-[var(--duration-short)]",
    "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
    variant === "primary" && "bg-ink-soft text-paper-warm hover:bg-ink-deep",
    variant === "secondary" &&
      "border border-ink-soft/12 bg-paper-warm text-ink-soft hover:border-ink-soft/24",
    variant === "darkPrimary" && "bg-paper-warm text-ink-soft hover:bg-paper-cool",
    variant === "darkSecondary" &&
      "border border-paper-warm/16 bg-paper-warm/0 text-paper-warm hover:border-paper-warm/28 hover:bg-paper-warm/6",
  );

  if (external) {
    return (
      <a href={href} className={className}>
        {label}
        <span aria-hidden="true" className="ml-2 text-[13px] leading-none">↗</span>
      </a>
    );
  }

  const content = (
    <>
      {label}
      <span aria-hidden="true" className="ml-2 text-[13px] leading-none">→</span>
    </>
  );

  if (href === POSTER_ORDER_ROUTE) {
    return (
      <TrackedLink
        href={href}
        eventName="poster_cta_click"
        surface={`poster-photo-guide:${variant}:start`}
        className={className}
      >
        {content}
      </TrackedLink>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
