import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import {
  CONTACT_CHANNELS,
  CONTACT_INTENTS,
  CONTACT_OVERVIEW_ITEMS,
  SHARED_HELP_HREF,
  type ContactChannel,
  type ContactIntent,
  type SupportAction,
} from "@/content/support";
import { cn } from "@/lib/utils/cn";
import { SupportHeader } from "./SupportHeader";

export function SupportContactPage() {
  return (
    <>
      <SupportHeader />
      <main className="min-h-screen bg-paper-warm text-ink-soft">
        <TrackedPageView surface="support-contact" />
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgb(38_70_83_/_0.08),transparent_28%),radial-gradient(circle_at_82%_20%,rgb(231_111_81_/_0.08),transparent_22%),linear-gradient(180deg,#fff5ea_0%,#f4efea_58%,#fff5ea_100%)]"
          />
          <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <div className="grid gap-10 xl:grid-cols-[minmax(0,1.15fr)_360px] xl:gap-12">
              <div className="max-w-[820px]">
                <p className="caption text-accent">Posterium · Kontakt</p>
                <h1 className="font-serif display mt-5 text-[clamp(40px,6vw,82px)] text-ink-soft">
                  Kontaktiraj nas.
                </h1>
                <p className="mt-8 max-w-[64ch] font-serif text-[18px] leading-[1.62] text-ink-soft/80">
                  Ako imaš pitanje pre porudžbine, ovde biraš najkraći kontakt
                  put. Razdvajamo poster, porudžbinu i opšta pitanja da bi
                  odgovor odmah krenuo u pravom smeru.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {CONTACT_INTENTS.map((intent) => (
                    <TrackedLink
                      key={intent.id}
                      href={`#${intent.id}`}
                      eventName="contact_click"
                      surface="contact-intent-jump"
                      className="rounded-[3px] border border-ink-soft/10 bg-paper-warm p-5 shadow-[0_12px_34px_-28px_rgb(38_70_83_/_0.2)] transition-[transform,border-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ink-soft/18"
                    >
                      <p className="caption text-accent">{intent.eyebrow}</p>
                      <p className="mt-4 font-serif text-[24px] leading-[1.14] text-ink-soft">
                        {intent.title}
                      </p>
                      <p className="mt-3 font-serif text-[15px] leading-[1.58] text-ink-soft/72">
                        {intent.body}
                      </p>
                    </TrackedLink>
                  ))}
                </div>
              </div>

              <aside className="self-start rounded-[3px] border border-ink-soft/10 bg-paper-cool p-7 shadow-[0_16px_40px_-28px_rgb(38_70_83_/_0.2)] md:p-8">
                <p className="caption text-accent">Pre nego što pošalješ poruku</p>
                <p className="mt-5 font-serif text-[16px] leading-[1.62] text-ink-soft/78">
                  Najbrže pomaže poruka koja odmah ima osnovni kontekst:
                  automobil, željeni poster, fotografiju ako je imaš i pitanje
                  koje želiš da razjasnimo.
                </p>

                <dl className="mt-8 space-y-5">
                  {CONTACT_OVERVIEW_ITEMS.map((item) => (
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

        <section className="border-y border-ink-soft/8 bg-paper-cool">
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-18">
            <SectionHeader
              eyebrow="Zašto nam se javljaš?"
              title="Poster, porudžbina ili opšte pitanje?"
              body="Kontakt ostaje jasan tek kada najpre razdvojimo razlog javljanja. Izbor stila, plaćanje i opšti zahtevi ne traže isti uvod niti istu vrstu sledećeg koraka."
            />

            <div className="mt-10 grid min-w-0 gap-6 xl:grid-cols-3">
              {CONTACT_INTENTS.map((intent) => (
                <IntentCard key={intent.id} intent={intent} />
              ))}
            </div>
          </div>
        </section>

        <section id="kanali" className="scroll-mt-28">
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <SectionHeader
              eyebrow="Najbolji kanal i šta da pošalješ"
              title="Najviše pomaže kada poruka ne kreće iz praznine."
              body="Izaberi kanal prema tome koliko detalja šalješ. Za poster brief najviše pomažu tačan model automobila, stil, fotografije i konkretno pitanje."
            />

            <div className="mt-10 grid min-w-0 gap-6 xl:grid-cols-3">
              {CONTACT_CHANNELS.map((channel) => (
                <ChannelCard key={channel.title} channel={channel} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,#1a1d21_0%,#0f1013_100%)] text-paper-warm">
          <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="max-w-[720px]">
                <p className="caption text-paper-warm/48">Kada možeš da očekuješ odgovor</p>
                <h2 className="font-serif display mt-4 text-[clamp(34px,5vw,62px)] text-paper-warm">
                  Ručno, kroz pravi kanal, sa jasnim sledećim korakom.
                </h2>
                <div className="mt-6 space-y-4 font-serif text-[17px] leading-[1.62] text-paper-warm/76">
                  <p>
                    Prvo pregledamo poruku i kontekst porudžbine, pa se
                    vraćamo sa odgovorom koji vodi ka dizajnu, plaćanju,
                    fotografiji ili isporuci.
                  </p>
                  <p>
                    Najbrži odgovor dobijaš kada odmah pošalješ tačan model
                    automobila, željeni stil i pitanje koje treba rešiti pre
                    sledećeg koraka.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <ActionLink
                  action={{ label: "Vrati se na pomoć", href: SHARED_HELP_HREF }}
                  variant="darkPrimary"
                />
                <ActionLink
                  action={CONTACT_INTENTS[2].primaryAction}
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
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="max-w-[760px]">
      <p className="caption text-accent">{eyebrow}</p>
      <h2 className="font-serif display mt-4 text-[clamp(32px,4.6vw,58px)] text-ink-soft">
        {title}
      </h2>
      <p className="mt-6 font-serif text-[17px] leading-[1.62] text-ink-soft/76">
        {body}
      </p>
    </div>
  );
}

function IntentCard({ intent }: { intent: ContactIntent }) {
  return (
    <article
      id={intent.id}
      className="min-w-0 scroll-mt-28 rounded-[3px] border border-ink-soft/10 bg-paper-warm p-7 shadow-[0_14px_36px_-30px_rgb(38_70_83_/_0.2)]"
    >
      <p className="caption text-accent">{intent.eyebrow}</p>
      <h3 className="mt-4 font-serif text-[30px] leading-[1.1] text-ink-soft">
        {intent.title}
      </h3>
      <p className="mt-4 font-serif text-[15px] leading-[1.58] text-ink-soft/74">
        {intent.body}
      </p>

      <div className="mt-6 space-y-5 border-t border-ink-soft/8 pt-5">
        <MetaRow label="Kada ga koristiš" value={intent.whenToUse} />
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
            Šta pošalješ
          </p>
          <ul className="mt-3 space-y-3">
            {intent.sendItems.map((item) => (
              <li
                key={item}
                className="flex gap-3 font-serif text-[15px] leading-[1.56] text-ink-soft/74"
              >
                <span
                  aria-hidden="true"
                  className="mt-[9px] inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <MetaRow label="Šta dalje" value={intent.nextStep} />
      </div>

      <div className="mt-7 flex flex-col gap-3">
        <ActionLink action={intent.primaryAction} variant="primary" />
        {intent.secondaryAction && (
          <ActionLink action={intent.secondaryAction} variant="secondary" />
        )}
      </div>
    </article>
  );
}

function ChannelCard({ channel }: { channel: ContactChannel }) {
  return (
    <article className="min-w-0 rounded-[3px] border border-ink-soft/10 bg-paper-cool p-7">
      <p className="font-serif text-[30px] leading-[1.1] text-ink-soft">
        {channel.title}
      </p>
      <p className="mt-4 break-words font-serif text-[15px] leading-[1.58] text-ink-soft/74">
        {channel.body}
      </p>

      <div className="mt-6 space-y-5 border-t border-ink-soft/8 pt-5">
        <MetaRow label="Najbolje za" value={channel.bestFor} />
        <MetaRow label="Napomena" value={channel.note} />
      </div>

      <div className="mt-7">
        <ActionLink action={channel.action} variant="secondary" />
      </div>
    </article>
  );
}

function MetaRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
        {label}
      </p>
      <p className="mt-2 break-words font-serif text-[16px] leading-[1.56] text-ink-soft/76">
        {value}
      </p>
    </div>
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
    "inline-flex min-h-11 max-w-full items-center justify-center rounded-full px-5 text-center",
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
        surface={`contact-action:${variant}`}
        target={openInNewTab ? "_blank" : undefined}
        rel={openInNewTab ? "noreferrer" : undefined}
        className={className}
      >
        <span className={cn("min-w-0", action.href.startsWith("mailto:") && "break-all")}>
          {action.label}
        </span>
        <span aria-hidden="true" className="ml-2 shrink-0 text-[13px] leading-none">
          ↗
        </span>
      </TrackedAnchor>
    );
  }

  return (
    <TrackedLink
      href={action.href}
      eventName="contact_click"
      surface={`contact-action:${variant}`}
      className={className}
    >
      <span className="min-w-0">{action.label}</span>
      <span aria-hidden="true" className="ml-2 shrink-0 text-[13px] leading-none">
        →
      </span>
    </TrackedLink>
  );
}
