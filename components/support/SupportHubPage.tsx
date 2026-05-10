import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  HELP_FAQ_GROUPS,
  POSTERIUM_CONTACT_FORM_URL,
  POSTERIUM_EMAIL,
  POSTERIUM_EMAIL_HREF,
  SHARED_CONTACT_HREF,
  SHARED_GENERAL_CONTACT_HREF,
} from "@/content/support";
import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";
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
                <p className="caption text-accent">Posterium · Pomoć</p>
                <h1 className="font-serif display mt-5 text-[clamp(40px,6vw,82px)] text-ink-soft">
                  Treba ti pomoć?
                </h1>
                <p className="mt-8 max-w-[64ch] font-serif text-[18px] leading-[1.62] text-ink-soft/80">
                  Ovde su odgovori na pitanja koja najčešće stoje pre prvog koraka.
                  Ako ne vidiš ono što tražiš, slobodno nam se javi — radimo
                  direktno s tobom, bez automatizacije i skrivenih koraka.
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <TrackedLink
                    href={POSTER_ORDER_ROUTE}
                    eventName="poster_cta_click"
                    surface="support-help-cta-start"
                    className={cn(
                      "inline-flex min-h-12 items-center justify-center rounded-full px-6",
                      "caption text-[12px] tracking-[0.22em]",
                      "bg-ink-soft text-paper-warm",
                      "transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-ink-deep",
                    )}
                  >
                    Poruči poster
                    <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                      →
                    </span>
                  </TrackedLink>
                  <TrackedLink
                    href={SHARED_CONTACT_HREF}
                    eventName="contact_click"
                    surface="support-help-cta-contact"
                    className={cn(
                      "inline-flex min-h-12 items-center justify-center rounded-full px-6",
                      "caption text-[12px] tracking-[0.22em]",
                      "border border-ink-soft/12 bg-paper-warm text-ink-soft",
                      "transition-[transform,border-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ink-soft/24",
                    )}
                  >
                    Kontakt
                    <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                      →
                    </span>
                  </TrackedLink>
                </div>
              </div>

              <aside className="self-start rounded-[3px] border border-ink-soft/10 bg-paper-cool p-7 shadow-[0_16px_40px_-28px_rgb(38_70_83_/_0.2)] md:p-8">
                <p className="caption text-accent">Pre nego što klikneš</p>
                <p className="mt-5 font-serif text-[16px] leading-[1.62] text-ink-soft/78">
                  Fotografija ne mora biti savršena. Preview dolazi pre finalnog
                  koraka. Manje izmene su deo procesa. Kontakt je uvek tu.
                </p>
                <dl className="mt-8 space-y-5">
                  {[
                    { label: "Preview", value: "Svaki poster dobija preview pre štampe ili finalne pripreme." },
                    { label: "Izmene", value: "Manje korekcije su uključene — cilj je da budeš zadovoljan." },
                    { label: "Fotografija", value: "Nije obavezna od prvog koraka. Tačan model auta je dovoljan." },
                  ].map((item) => (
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
          id="faq"
          className="scroll-mt-28 border-y border-ink-soft/8 bg-paper-warm"
        >
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 lg:items-start">
              <div>
                <p className="caption text-accent">Najčešća pitanja · Posteri</p>
                <h2 className="font-serif display mt-4 text-[clamp(32px,4.6vw,58px)] text-ink-soft">
                  Odgovori pre nego što kreneš.
                </h2>
                <p className="mt-6 max-w-[58ch] font-serif text-[17px] leading-[1.62] text-ink-soft/76">
                  Pitanja koja najčešće stoje između prvog razmišljanja i
                  konkretnog koraka — pokupljena na jednom mestu.
                </p>

                <div className="mt-10">
                  <FaqAccordion groups={HELP_FAQ_GROUPS} variant="light" />
                </div>
              </div>

              <aside className="lg:sticky lg:top-28 self-start space-y-4">
                <div className="rounded-[3px] border border-ink-soft/10 bg-paper-cool p-6 md:p-7">
                  <p className="caption text-accent">Poster resursi</p>
                  <div className="mt-5 space-y-4">
                    <ResourceLink
                      href={POSTER_ORDER_ROUTE}
                      title="Porudžbina postera"
                      body="Kada si spreman da otvoriš konkretan tok umesto još jednog kruga čitanja."
                    />
                    <ResourceLink
                      href="/posteri/help"
                      title="Poster pomoć"
                      body="Detaljniji kontekst oko preview-a, dorada i početnih nedoumica."
                    />
                    <ResourceLink
                      href="/posteri/photo-guide"
                      title="Vodič za fotografije"
                      body="Kada dilema nije dizajn nego kadar, proporcija i kvalitet materijala."
                    />
                  </div>
                </div>

                <div className="rounded-[3px] border border-ink-soft/10 bg-paper-cool p-6 md:p-7">
                  <p className="caption text-accent">Direktan kontakt</p>
                  <p className="mt-4 font-serif text-[15px] leading-[1.58] text-ink-soft/74">
                    Ako odgovor nije ovde, email je najbrži kanal.
                  </p>
                  <TrackedAnchor
                    href={POSTERIUM_EMAIL_HREF}
                    eventName="contact_click"
                    surface="support-help-email"
                    className="mt-5 inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/58 transition-colors hover:text-ink-soft"
                  >
                    {POSTERIUM_EMAIL}
                    <span aria-hidden="true" className="ml-2">↗</span>
                  </TrackedAnchor>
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
                <p className="mt-6 font-serif text-[17px] leading-[1.62] text-paper-warm/76">
                  Nema skrivenog support sistema — direktan kontakt kada poster,
                  porudžbina ili fotografija traže pravi ljudski odgovor.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <TrackedLink
                  href={SHARED_CONTACT_HREF}
                  eventName="contact_click"
                  surface="support-help-footer-contact"
                  className={cn(
                    "inline-flex min-h-11 items-center justify-center rounded-full px-5",
                    "caption text-[12px] tracking-[0.22em]",
                    "bg-paper-warm text-ink-soft",
                    "transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-paper-cool",
                  )}
                >
                  Otvori kontakt
                  <span aria-hidden="true" className="ml-2 text-[13px] leading-none">→</span>
                </TrackedLink>
                <TrackedAnchor
                  href={POSTERIUM_CONTACT_FORM_URL}
                  eventName="contact_click"
                  surface="support-help-footer-form"
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "inline-flex min-h-11 items-center justify-center rounded-full px-5",
                    "caption text-[12px] tracking-[0.22em]",
                    "border border-paper-warm/16 bg-paper-warm/0 text-paper-warm",
                    "transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-paper-warm/28 hover:bg-paper-warm/6",
                  )}
                >
                  Opšte pitanje
                  <span aria-hidden="true" className="ml-2 text-[13px] leading-none">↗</span>
                </TrackedAnchor>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function ResourceLink({
  href,
  title,
  body,
}: {
  href: string;
  title: string;
  body: string;
}) {
  const isPosterOrderLink = href === POSTER_ORDER_ROUTE;

  return (
    <TrackedLink
      href={href}
      eventName={isPosterOrderLink ? "poster_cta_click" : "contact_click"}
      surface={isPosterOrderLink ? "support-resource:start" : "support-resource"}
      className={cn(
        "group block rounded-[3px] border border-ink-soft/10 bg-paper-warm p-4",
        "transition-[transform,border-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ink-soft/16",
      )}
    >
      <p className="font-serif text-[20px] leading-[1.16] text-ink-soft">{title}</p>
      <p className="mt-3 font-serif text-[15px] leading-[1.58] text-ink-soft/72">{body}</p>
      <span className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft/56">
        Otvori
        <span aria-hidden="true" className="ml-2">→</span>
      </span>
    </TrackedLink>
  );
}
