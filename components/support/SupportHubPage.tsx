import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import {
  AFTER_CLICK_ITEMS,
  HELP_OVERVIEW_ITEMS,
  HELP_PROCESS_STEPS,
  HELP_QUICK_ENTRIES,
  MODEL_FAQ_ITEMS,
  POSTER_FAQ_ITEMS,
  SHARED_CONTACT_HREF,
  SHARED_GENERAL_CONTACT_HREF,
  type SupportAction,
  type SupportFaqItem,
} from "@/content/support";
import { POSTER_START_ROUTE } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";
import { SupportHeader } from "./SupportHeader";

export function SupportHubPage() {
  return (
    <>
      <SupportHeader />
      <main className="min-h-screen bg-paper-warm text-ink-soft">
        <TrackedPageView surface="support-help" />
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgb(231_111_81_/_0.08),transparent_26%),radial-gradient(circle_at_82%_18%,rgb(15_16_19_/_0.08),transparent_22%),linear-gradient(180deg,#fff5ea_0%,#f4efea_58%,#fff5ea_100%)]"
          />
          <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <div className="grid gap-10 xl:grid-cols-[minmax(0,1.15fr)_360px] xl:gap-12">
              <div className="max-w-[820px]">
                <p className="caption text-accent">Posterium · Help Center</p>
                <h1 className="font-serif display mt-5 text-[clamp(40px,6vw,82px)] text-ink-soft">
                  Treba ti pomoc?
                </h1>
                <p className="mt-8 max-w-[64ch] font-serif text-[18px] leading-[1.62] text-ink-soft/80">
                  Ako ne vidiš odgovor koji tražiš, slobodno nam se javi. Radimo
                  direktno s tobom, bez automatizacije i skrivenih koraka. Ova
                  strana skuplja ono što je na live sajtu već jasno za postere,
                  a za modele zadržava samo poštene sledeće korake.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {HELP_QUICK_ENTRIES.map((entry) => (
                    <TrackedLink
                      key={entry.title}
                      href={entry.href}
                      eventName="contact_click"
                      surface="support-help-quick-entry"
                      className={cn(
                        "group rounded-[3px] p-5 transition-[transform,background-color,border-color,color] duration-[var(--duration-short)]",
                        "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
                        entry.tone === "warm" &&
                          "border border-ink-soft/10 bg-paper-warm shadow-[0_12px_34px_-28px_rgb(38_70_83_/_0.2)]",
                        entry.tone === "dark" &&
                          "border border-ivory/12 bg-ink-deep text-paper-warm shadow-[0_18px_50px_-34px_rgb(0_0_0_/_0.38)]",
                      )}
                    >
                      <p
                        className={cn(
                          "font-serif text-[24px] leading-[1.12]",
                          entry.tone === "warm" ? "text-ink-soft" : "text-paper-warm",
                        )}
                      >
                        {entry.title}
                      </p>
                      <p
                        className={cn(
                          "mt-3 font-serif text-[15px] leading-[1.58]",
                          entry.tone === "warm"
                            ? "text-ink-soft/74"
                            : "text-paper-warm/74",
                        )}
                      >
                        {entry.body}
                      </p>
                      <span
                        className={cn(
                          "mt-5 inline-flex font-mono text-[11px] uppercase tracking-[0.16em]",
                          entry.tone === "warm"
                            ? "text-ink-soft/58 group-hover:text-ink-soft"
                            : "text-paper-warm/58 group-hover:text-paper-warm",
                        )}
                      >
                        Otvori
                        <span aria-hidden="true" className="ml-2">
                          →
                        </span>
                      </span>
                    </TrackedLink>
                  ))}
                </div>
              </div>

              <aside className="self-start rounded-[3px] border border-ink-soft/10 bg-paper-cool p-7 shadow-[0_16px_40px_-28px_rgb(38_70_83_/_0.2)] md:p-8">
                <p className="caption text-accent">Najvažnije pre nego što klikneš</p>
                <p className="mt-5 font-serif text-[16px] leading-[1.62] text-ink-soft/78">
                  Posterium na live sajtu najjači je kada govori konkretno:
                  preview ide pre finala, fotografija ne mora biti savršena, a
                  kontakt je uvek tu ako nisi siguran da li je sledeći korak start
                  ili pitanje.
                </p>

                <dl className="mt-8 space-y-5">
                  {HELP_OVERVIEW_ITEMS.map((item) => (
                    <div
                      key={item.label}
                      className="border-t border-ink-soft/8 pt-5 first:border-t-0 first:pt-0"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
                        {item.label}
                      </dt>
                      <dd className="mt-2 font-serif text-[17px] leading-[1.48] text-ink-soft">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </div>
        </section>

        <section
          id="kako-radi"
          className="relative scroll-mt-28 border-y border-ink-soft/8 bg-paper-cool"
        >
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-18">
            <SectionHeader
              eyebrow="Kako proces funkcioniše"
              title="Tvoj automobil. Tvoj stil. Tvoj poster."
              body="Ovo je smer koji live Photo Guide i home već stalno ponavljaju: stil biraš ti, automobil je tvoj, a Posterium preuzima dizajn, preview i sledeći ručni korak."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {HELP_PROCESS_STEPS.map((step) => (
                <article
                  key={step.label}
                  className="rounded-[3px] border border-ink-soft/10 bg-paper-warm p-7 shadow-[0_14px_36px_-30px_rgb(38_70_83_/_0.2)]"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {step.label}
                  </p>
                  <h2 className="mt-4 font-serif text-[30px] leading-[1.1] text-ink-soft">
                    {step.title}
                  </h2>
                  <p className="mt-4 font-serif text-[15px] leading-[1.6] text-ink-soft/74">
                    {step.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="posle-upita"
          className="relative scroll-mt-28 bg-[linear-gradient(180deg,#1a1d21_0%,#0f1013_100%)] text-paper-warm"
        >
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <SectionHeader
              eyebrow="Šta se dešava dalje"
              title="Posle klika ili upita, proces ostaje jasan."
              body="Najvažniji trust signal sa live sajta nije veliki FAQ zid, nego to što korisnik zna šta sledi: preview, izmena, potvrda, ručna provera komada ili direktan kontakt kada je potreban."
              dark
            />

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {AFTER_CLICK_ITEMS.map((item) => (
                <article
                  key={item.label}
                  className="rounded-[3px] border border-paper-warm/10 bg-paper-warm/[0.04] p-6"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper-warm/46">
                    {item.label}
                  </p>
                  <p className="mt-3 font-serif text-[16px] leading-[1.62] text-paper-warm/76">
                    {item.value}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="posteri" className="scroll-mt-28">
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-10">
              <div>
                <SectionHeader
                  eyebrow="FAQ · Posteri"
                  title="Poster pitanja koja live sajt već realno pokriva."
                  body="Ovde skupljamo teme koje se već pojavljuju na home, help centru i photo guide-u: kako naručuješ, kakva fotografija pomaže, šta ako je nemaš, kako ide preview, koliko ima izmena i šta znači završna priprema."
                />

                <div className="mt-8 space-y-4">
                  {POSTER_FAQ_ITEMS.map((item) => (
                    <FaqItem key={item.question} item={item} />
                  ))}
                </div>
              </div>

              <aside className="self-start rounded-[3px] border border-ink-soft/10 bg-paper-cool p-6 md:p-7">
                <p className="caption text-accent">Poster resursi</p>
                <div className="mt-5 space-y-4">
                  <SupportResourceLink
                    href="/posteri/help"
                    title="Poster help"
                    body="Ako želiš duži poster context oko preview-a, dorada i start nedoumica."
                  />
                  <SupportResourceLink
                    href="/posteri/photo-guide"
                    title="Vodič za fotografije"
                    body="Kada dilema nije dizajn nego kadar, proporcija i kvalitet materijala."
                  />
                  <SupportResourceLink
                    href={POSTER_START_ROUTE}
                    title="Poster start"
                    body="Kada si spreman da otvoriš konkretan tok umesto još jednog kruga čitanja."
                  />
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section
          id="modeli"
          className="scroll-mt-28 border-y border-ink-soft/8 bg-paper-cool"
        >
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-10">
              <div>
                <SectionHeader
                  eyebrow="FAQ · Modeli"
                  title="Model pitanja pre dostupnosti ili inquiry-ja."
                  body="Live sajt nema poseban model help centar, pa ovaj deo ostaje tanak i operativan. Oslanja se na collection strukturu, product statuse i kontakte koji već postoje na live model stranicama."
                />

                <div className="mt-8 space-y-4">
                  {MODEL_FAQ_ITEMS.map((item) => (
                    <FaqItem key={item.question} item={item} />
                  ))}
                </div>
              </div>

              <aside className="self-start rounded-[3px] border border-ivory/12 bg-ink-deep p-6 text-paper-warm md:p-7">
                <p className="caption text-paper-warm/48">Model world resursi</p>
                <div className="mt-5 space-y-4">
                  <SupportResourceLink
                    href="/modeli"
                    title="Hub za modele"
                    body="Kada prvo moraš da razdvojiš metalni pravac od sklapanja."
                    dark
                  />
                  <SupportResourceLink
                    href={SHARED_CONTACT_HREF}
                    title="Kontakt za modele"
                    body="Ako pitanje još nije vezano za jedan konkretan product inquiry."
                    dark
                  />
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="kontakt" className="scroll-mt-28 bg-ink-soft text-paper-warm">
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="max-w-[720px]">
                <p className="caption text-accent-soft">I dalje imaš pitanja?</p>
                <h2 className="font-serif display mt-4 text-[clamp(34px,5vw,62px)] text-paper-warm">
                  Kada odgovor nije na strani, javi nam se direktno.
                </h2>
                <div className="mt-6 space-y-4 font-serif text-[17px] leading-[1.62] text-paper-warm/76">
                  <p>
                    To je i dalje isti Posterium ton sa live sajta: nema skrivenog
                    support sistema, nego direktan kontakt kada start, model
                    inquiry ili fotografija traže pravi ljudski odgovor.
                  </p>
                  <p>
                    `/kontakt` zato ne postoji kao generična forma, nego kao
                    shared ulaz koji razdvaja poster, model i opšte pitanje pre
                    nego što te pošalje na pravi kanal.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <ActionLink
                  action={{ label: "Otvori kontakt", href: SHARED_CONTACT_HREF }}
                  variant="darkPrimary"
                />
                <ActionLink
                  action={{
                    label: "Opšte pitanje",
                    href: SHARED_GENERAL_CONTACT_HREF,
                  }}
                  variant="darkSecondary"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function SectionHeader({
  eyebrow,
  title,
  body,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  body: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-[760px]">
      <p className={cn("caption", dark ? "text-paper-warm/48" : "text-accent")}>
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-serif display mt-4 text-[clamp(32px,4.6vw,58px)]",
          dark ? "text-paper-warm" : "text-ink-soft",
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-6 font-serif text-[17px] leading-[1.62]",
          dark ? "text-paper-warm/76" : "text-ink-soft/76",
        )}
      >
        {body}
      </p>
    </div>
  );
}

function FaqItem({ item }: { item: SupportFaqItem }) {
  return (
    <details className="group rounded-[3px] border border-ink-soft/10 bg-paper-warm p-5 shadow-[0_12px_34px_-30px_rgb(38_70_83_/_0.18)]">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
        <span className="font-serif text-[24px] leading-[1.18] text-ink-soft">
          {item.question}
        </span>
        <span
          aria-hidden="true"
          className="mt-[3px] inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-soft/12 font-mono text-[14px] text-ink-soft/52"
        >
          +
        </span>
      </summary>

      <div className="mt-5 space-y-4 border-t border-ink-soft/8 pt-5">
        {item.answer.map((paragraph) => (
          <p
            key={paragraph}
            className="font-serif text-[16px] leading-[1.62] text-ink-soft/76"
          >
            {paragraph}
          </p>
        ))}

        {item.actions && item.actions.length > 0 && (
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            {item.actions.map((action) => (
              <ActionLink key={action.label} action={action} variant="secondary" />
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

function SupportResourceLink({
  href,
  title,
  body,
  dark = false,
}: {
  href: string;
  title: string;
  body: string;
  dark?: boolean;
}) {
  return (
    <TrackedLink
      href={href}
      eventName="contact_click"
      surface={dark ? "support-resource-dark" : "support-resource"}
      className={cn(
        "group block rounded-[3px] border p-4 transition-[transform,border-color,background-color] duration-[var(--duration-short)]",
        "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
        dark
          ? "border-paper-warm/10 bg-paper-warm/[0.04] hover:border-paper-warm/16"
          : "border-ink-soft/10 bg-paper-warm hover:border-ink-soft/16",
      )}
    >
      <p className={cn("font-serif text-[20px] leading-[1.16]", dark ? "text-paper-warm" : "text-ink-soft")}>
        {title}
      </p>
      <p
        className={cn(
          "mt-3 font-serif text-[15px] leading-[1.58]",
          dark ? "text-paper-warm/72" : "text-ink-soft/72",
        )}
      >
        {body}
      </p>
      <span
        className={cn(
          "mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em]",
          dark ? "text-paper-warm/56" : "text-ink-soft/56",
        )}
      >
        Otvori
        <span aria-hidden="true" className="ml-2">
          →
        </span>
      </span>
    </TrackedLink>
  );
}

function ActionLink({
  action,
  variant,
}: {
  action: SupportAction;
  variant: "primary" | "secondary" | "darkPrimary" | "darkSecondary";
}) {
  const className = cn(
    "inline-flex min-h-11 items-center justify-center rounded-full px-5",
    "caption text-[12px] tracking-[0.22em]",
    "transition-[transform,background-color,color,border-color] duration-[var(--duration-short)]",
    "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
    variant === "primary" && "bg-ink-soft text-paper-warm hover:bg-ink-deep",
    variant === "secondary" &&
      "border border-ink-soft/12 bg-paper-warm text-ink-soft hover:border-ink-soft/24",
    variant === "darkPrimary" &&
      "bg-paper-warm text-ink-soft hover:bg-paper-cool",
    variant === "darkSecondary" &&
      "border border-paper-warm/16 bg-paper-warm/0 text-paper-warm hover:border-paper-warm/28 hover:bg-paper-warm/6",
  );

  if (action.external) {
    const openInNewTab =
      !action.href.startsWith("mailto:") && !action.href.startsWith("tel:");

    return (
      <TrackedAnchor
        href={action.href}
        eventName="contact_click"
        surface={`support-action:${variant}`}
        target={openInNewTab ? "_blank" : undefined}
        rel={openInNewTab ? "noreferrer" : undefined}
        className={className}
      >
        {action.label}
        <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
          ↗
        </span>
      </TrackedAnchor>
    );
  }

  return (
    <TrackedLink
      href={action.href}
      eventName="contact_click"
      surface={`support-action:${variant}`}
      className={className}
    >
      {action.label}
      <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
        →
      </span>
    </TrackedLink>
  );
}
