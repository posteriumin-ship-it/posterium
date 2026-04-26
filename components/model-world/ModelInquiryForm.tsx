"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import {
  KIT_INQUIRY_EXPERIENCE_OPTIONS,
  getAvailabilityContent,
  getModelInquiryIntentOptions,
  type ModelProduct,
} from "@/content/models";
import { POSTERIUM_INSTAGRAM_URL, SHARED_MODEL_CONTACT_HREF } from "@/content/support";
import { buildInquiryMessage, getInquiryPayload } from "@/lib/model-inquiry";
import { cn } from "@/lib/utils/cn";

export function ModelInquiryForm({ product }: { product: ModelProduct }) {
  const availability = getAvailabilityContent(product.availability);
  const intentOptions = getModelInquiryIntentOptions(product);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "success" | "error">("idle");
  const [saveState, setSaveState] = useState<"idle" | "saved" | "error">("idle");
  const messageRef = useRef<HTMLTextAreaElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = getInquiryPayload(formData);
    const message = buildInquiryMessage(product, payload, intentOptions);

    setPreparedMessage(message);
    setSaveState("idle");

    try {
      await navigator.clipboard.writeText(message);
      setCopyState("success");
    } catch {
      setCopyState("error");
    }

    try {
      const response = await fetch("/api/model-inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category: product.category,
          slug: product.slug,
          customerName: payload.customerName,
          customerEmail: payload.customerEmail,
          customerPhone: payload.customerPhone,
          customerExperience: payload.customerExperience,
          intentValue: payload.intentValue,
          customerNote: payload.customerNote,
          preparedMessage: message,
          sourceRoute: `/modeli/upit/${product.category}/${product.slug}`,
          referrer: document.referrer || undefined,
        }),
      });

      setSaveState(response.ok ? "saved" : "error");
    } catch {
      setSaveState("error");
    }
  }

  async function handleCopyAgain() {
    if (!preparedMessage) return;

    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopyState("success");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-6 shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)] md:p-8"
      >
        <div className="max-w-[720px]">
          <p className="caption text-ivory/46">Structured inquiry</p>
          <h2 className="mt-4 font-serif text-[32px] leading-[1.08] text-ivory">
            Prvo slažemo jasan brief, pa tek onda ide handoff.
          </h2>
          <p className="mt-4 font-serif text-[16px] leading-[1.62] text-ivory/76">
            Ovo nije cart ni checkout. Ostavljaš tačne informacije koje su potrebne
            za ovaj model, a zatim taj brief nosiš u zvanični Posterium kontakt tok.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Field>
            <label
              htmlFor="model-inquiry-name"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/46"
            >
              Ime i prezime
            </label>
            <input
              id="model-inquiry-name"
              name="customer_name"
              type="text"
              autoComplete="name"
              required
              placeholder="Kako da ti se obratimo"
              className={INPUT_CLASS_NAME}
            />
          </Field>

          <Field>
            <label
              htmlFor="model-inquiry-email"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/46"
            >
              E-mail
            </label>
            <input
              id="model-inquiry-email"
              name="customer_email"
              type="email"
              autoComplete="email"
              required
              placeholder="mail@primer.com"
              className={INPUT_CLASS_NAME}
            />
          </Field>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field>
            <label
              htmlFor="model-inquiry-phone"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/46"
            >
              Telefon
            </label>
            <input
              id="model-inquiry-phone"
              name="customer_phone"
              type="tel"
              autoComplete="tel"
              placeholder="Opcionalno, ako želiš lakši follow-up"
              className={INPUT_CLASS_NAME}
            />
          </Field>

          {product.category === "sklapanje" ? (
            <Field>
              <label
                htmlFor="model-inquiry-experience"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/46"
              >
                Nivo iskustva
              </label>
              <select
                id="model-inquiry-experience"
                name="customer_experience"
                defaultValue={KIT_INQUIRY_EXPERIENCE_OPTIONS[0].value}
                className={INPUT_CLASS_NAME}
              >
                {KIT_INQUIRY_EXPERIENCE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
          ) : (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon/72 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/44">
                Collector note
              </p>
              <p className="mt-3 font-serif text-[15px] leading-[1.58] text-ivory/74">
                Kod metalnih modela ne tražimo dodatni build input. Fokus je na
                komadu, stanju, finish-u i tome da li tražiš baš ovaj primerak ili
                sličan pravac.
              </p>
            </div>
          )}
        </div>

        <fieldset className="mt-8">
          <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/46">
            Šta želiš da proverimo
          </legend>
          <div className="mt-4 grid gap-3">
            {intentOptions.map((option, index) => (
              <label key={option.value} className="block cursor-pointer">
                <input
                  type="radio"
                  name="customer_intent"
                  value={option.value}
                  defaultChecked={index === 0}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "block rounded-[3px] border border-ivory/10 bg-carbon/70 p-4",
                    "transition-[border-color,background-color,transform] duration-[var(--duration-short)]",
                    "[transition-timing-function:var(--ease-expo)] peer-checked:border-ivory/24 peer-checked:bg-ivory/[0.06] peer-checked:-translate-y-0.5",
                  )}
                >
                  <span className="font-serif text-[18px] leading-[1.36] text-ivory">
                    {option.label}
                  </span>
                  <span className="mt-2 block font-serif text-[15px] leading-[1.56] text-ivory/70">
                    {option.description}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <Field className="mt-8">
          <label
            htmlFor="model-inquiry-note"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/46"
          >
            Kratka napomena
          </label>
          <textarea
            id="model-inquiry-note"
            name="customer_note"
            rows={5}
            placeholder={
              product.category === "metalni"
                ? "Ako ti je važan određeni finish, stanje ili display karakter, ovde ga kratko zapiši."
                : "Ako ti je važan build ritam, farbanje ili konkretna dilema oko nivoa, ovde je upiši."
            }
            className={cn(INPUT_CLASS_NAME, "min-h-[148px] resize-y")}
          />
        </Field>

        <div className="mt-8 flex flex-col gap-4 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-[42ch]">
            <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
              Posle ovog klika dobijaš gotov brief za copy/paste i vodiš ga dalje u
              zvanični Posterium kontakt kanal.
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0]"
          >
            <span className="caption text-[12px] tracking-[0.22em]">
              {availability.intakeCtaLabel}
            </span>
            <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
              →
            </span>
          </button>
        </div>

        <noscript>
          <p className="mt-5 font-serif text-[15px] leading-[1.56] text-ivory/68">
            Ako JavaScript nije aktivan, koristi ručni handoff preko kontakt strane ili
            Instagrama i prenesi osnovne detalje modela.
          </p>
        </noscript>
      </form>

      {preparedMessage && (
        <div className="rounded-[3px] border border-ivory/10 bg-[linear-gradient(180deg,#15181d_0%,#101216_100%)] p-6 shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)] md:p-8">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-start">
            <div className="max-w-[720px]">
              <p className="caption text-ivory/46">Brief spreman</p>
              <h2 className="mt-4 font-serif text-[32px] leading-[1.08] text-ivory">
                Inquiry je složen i spreman za handoff.
              </h2>
              <p className="mt-4 font-serif text-[16px] leading-[1.62] text-ivory/76">
                {copyState === "success"
                  ? "Tekst je već kopiran. Sledeći korak je da ga preneseš u shared Posterium kontakt korak ili pošalješ kroz Instagram kanal."
                  : "Tekst je spreman ispod. Ako automatski copy nije uspeo, možeš ručno da ga kopiraš i preneseš u Posterium kontakt tok."}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row xl:flex-col">
              <TrackedLink
                href={SHARED_MODEL_CONTACT_HREF}
                eventName="handoff_click"
                surface="model-inquiry-handoff"
                productId={product.id}
                productSlug={product.slug}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0]"
              >
                <span className="caption text-[12px] tracking-[0.22em]">
                  Otvori kontakt korak
                </span>
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  →
                </span>
              </TrackedLink>
              <TrackedAnchor
                href={POSTERIUM_INSTAGRAM_URL}
                eventName="handoff_click"
                surface="model-inquiry-handoff"
                productId={product.id}
                productSlug={product.slug}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ivory/14 px-5 text-ivory transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/24 hover:bg-ivory/[0.04]"
              >
                <span className="caption text-[12px] tracking-[0.22em]">
                  Otvori Instagram
                </span>
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  ↗
                </span>
              </TrackedAnchor>
              <button
                type="button"
                onClick={handleCopyAgain}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ivory/14 px-5 text-ivory transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/24 hover:bg-ivory/[0.04]"
              >
                <span className="caption text-[12px] tracking-[0.22em]">
                  Kopiraj poruku ponovo
                </span>
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  →
                </span>
              </button>
            </div>
          </div>

          <div className="mt-8 rounded-[3px] border border-ivory/10 bg-carbon/72 p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/44">
              Poruka za slanje
            </p>
            <p className="mt-2 font-serif text-[14px] leading-[1.5] text-ivory/54">
              {saveState === "saved"
                ? "Owner zapis je sačuvan zajedno sa brief-om."
                : saveState === "error"
                  ? "Brief je spreman, ali owner zapis nije uspeo da se sačuva."
                  : "Brief i owner zapis se pripremaju iz istog structured inquiry toka."}
            </p>
            <textarea
              ref={messageRef}
              readOnly
              value={preparedMessage}
              className={cn(
                INPUT_CLASS_NAME,
                "mt-4 min-h-[240px] resize-y bg-carbon/88 text-[14px] leading-[1.6] text-ivory/78",
              )}
            />
          </div>
        </div>
      )}
    </div>
  );
}

const INPUT_CLASS_NAME =
  "mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon px-4 py-3 font-serif text-[16px] leading-[1.45] text-ivory placeholder:text-ivory/30 transition-[border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] focus:border-ivory/28 focus:bg-carbon focus:outline-none";

function Field({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
