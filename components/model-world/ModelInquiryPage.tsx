import type { ReactNode } from "react";
import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { TrackedPageView } from "@/components/analytics/TrackedPageView";
import {
  MODEL_CATEGORIES,
  getAvailabilityContent,
  getModelHref,
  getModelInquiryAutoFields,
  type ModelProduct,
} from "@/content/models";
import { POSTERIUM_INSTAGRAM_URL, SHARED_MODEL_CONTACT_HREF } from "@/content/support";
import { ModelAvailabilityBadge } from "./ModelAvailabilityBadge";
import { ModelInquiryForm } from "./ModelInquiryForm";
import { ModelStage } from "./ModelStage";

export function ModelInquiryPage({ product }: { product: ModelProduct }) {
  const category = MODEL_CATEGORIES[product.category];
  const availability = getAvailabilityContent(product.availability);
  const autoFields = getModelInquiryAutoFields(product);

  return (
    <main className="min-h-screen bg-carbon text-ivory">
      <TrackedPageView
        eventName="inquiry_view"
        surface="model-inquiry"
        productId={product.id}
        productSlug={product.slug}
      />
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgb(255_255_255_/_0.05),transparent_26%),linear-gradient(180deg,#101216_0%,#14181e_54%,#0f1013_100%)]"
        />
        <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-10 md:px-10 md:py-14">
          <nav className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/44">
            <Link href="/modeli" className="transition-colors duration-[120ms] hover:text-ivory">
              Modeli
            </Link>
            <span className="mx-2 text-ivory/28">/</span>
            <Link
              href={category.href}
              className="transition-colors duration-[120ms] hover:text-ivory"
            >
              {category.label}
            </Link>
            <span className="mx-2 text-ivory/28">/</span>
            <Link
              href={getModelHref(product)}
              className="transition-colors duration-[120ms] hover:text-ivory"
            >
              {product.name}
            </Link>
            <span className="mx-2 text-ivory/28">/</span>
            <span className="text-ivory/64">Upit</span>
          </nav>

          <div className="mt-8 grid gap-10 xl:grid-cols-[minmax(0,1.1fr)_420px] xl:items-start xl:gap-12">
            <div>
              <ModelStage
                product={product}
                className="aspect-[5/4] bg-carbon-soft shadow-[0_40px_90px_-58px_rgb(0_0_0_/_0.82)]"
                scaleClassName="bottom-4 right-4 text-[12px]"
              />
            </div>

            <div>
              <p className="caption text-ivory/48">Posterium · Inquiry</p>
              <h1 className="font-serif display mt-5 text-[clamp(38px,5vw,72px)] text-ivory">
                {availability.inquiryTitle}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ModelAvailabilityBadge availability={product.availability} />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/46">
                  {product.name} · {product.scale}
                </span>
              </div>
              <p className="mt-6 font-serif text-[18px] leading-[1.62] text-ivory/78">
                {availability.inquiryBody}
              </p>

              <div className="mt-8 rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-6 shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)]">
                <p className="caption text-ivory/46">Kako radi ovaj tok</p>
                <div className="mt-5 space-y-5">
                  {getAfterSubmitRows(product).map((item) => (
                    <div
                      key={item.label}
                      className="border-t border-ivory/10 pt-5 first:border-t-0 first:pt-0"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                        {item.label}
                      </p>
                      <p className="mt-2 font-serif text-[16px] leading-[1.56] text-ivory/78">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-ivory/10 bg-[linear-gradient(180deg,#111318_0%,#0f1013_100%)]">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-14 md:px-10 md:py-18">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start xl:gap-10">
            <ModelInquiryForm product={product} />

            <div className="space-y-5">
              <InfoCard title="U upit ulazi automatski">
                <dl className="space-y-4">
                  {autoFields.map((item) => (
                    <div key={item.label}>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                        {item.label}
                      </dt>
                      <dd className="mt-2 font-serif text-[15px] leading-[1.56] text-ivory/76">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </InfoCard>

              <InfoCard title="Ti dopisuješ">
                <ul className="space-y-3">
                  {getRequestedInputRows(product).map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 font-serif text-[15px] leading-[1.56] text-ivory/76"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-ivory/68"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </InfoCard>

              <InfoCard title="Ručni fallback">
                <p className="font-serif text-[15px] leading-[1.58] text-ivory/76">
                  Ako želiš da preskočiš ovu formu ili da proveriš kanal ručno,
                  ovde su direktni izlazi ka shared Posterium kontakt sloju i
                  postojećem Instagram kanalu.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <TrackedLink
                    href={SHARED_MODEL_CONTACT_HREF}
                    eventName="contact_click"
                    surface="model-inquiry-fallback"
                    productId={product.id}
                    productSlug={product.slug}
                    className="inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0]"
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
                    eventName="contact_click"
                    surface="model-inquiry-fallback"
                    productId={product.id}
                    productSlug={product.slug}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-ivory/14 px-5 text-ivory transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/24 hover:bg-ivory/[0.04]"
                  >
                    <span className="caption text-[12px] tracking-[0.22em]">
                      Otvori Instagram
                    </span>
                    <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                      ↗
                    </span>
                  </TrackedAnchor>
                  <Link
                    href={getModelHref(product)}
                    className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
                  >
                    Nazad na detalje modela
                    <span aria-hidden="true" className="ml-2">
                      →
                    </span>
                  </Link>
                </div>
              </InfoCard>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-6 shadow-[0_24px_60px_-40px_rgb(0_0_0_/_0.78)]">
      <p className="caption text-ivory/46">{title}</p>
      <div className="mt-5">{children}</div>
    </article>
  );
}

function getAfterSubmitRows(product: ModelProduct) {
  if (product.category === "metalni") {
    return [
      {
        label: "1 · Intake",
        value:
          "Prvo slažeš structured inquiry na ovoj strani, umesto da odmah skačeš u generičan contact blank form.",
      },
      {
        label: "2 · Handoff",
        value:
          "Posle toga brief nosiš u zvanični Posterium kontakt kanal. Time tok ostaje operativan, ali i dalje pošten bez lažne backend glume.",
      },
      {
        label: "3 · Odgovor",
        value:
          "Nazad dobijaš potvrdu komada, finish-a, stanja ili signal za najbliži sličan collector komad.",
      },
    ] as const;
  }

  return [
    {
      label: "1 · Intake",
      value:
        "Prvo slažeš inquiry sa konkretnim build kontekstom, umesto da kit tretiramo kao isti tip robe kao gotov metalni model.",
    },
    {
      label: "2 · Handoff",
      value:
        "Posle toga brief nosiš u zvanični Posterium kontakt kanal. Tako nema checkout glume, a i dalje postoji jasan sledeći korak.",
    },
    {
      label: "3 · Odgovor",
      value:
        "Nazad dobijaš proveru dostupnosti i signal da li ovaj kit odgovara tvom nivou ili traži drugi build pravac.",
    },
  ] as const;
}

function getRequestedInputRows(product: ModelProduct) {
  if (product.category === "metalni") {
    return [
      "Ime, e-mail i po želji telefon za ručni follow-up.",
      "Šta ti je važno: baš ovaj komad, stanje i finish, ili sličan collector pravac.",
      "Kratka napomena ako postoji određeni display kontekst ili pitanje oko skale.",
    ] as const;
  }

  return [
    "Ime, e-mail i po želji telefon za ručni follow-up.",
    "Šta proveravamo: dostupnost, fit za tvoj nivo ili konkretno pitanje oko build-a.",
    "Nivo iskustva i kratka napomena ako postoji dilema oko farbanja, tempa ili složenosti.",
  ] as const;
}
