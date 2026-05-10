import Image from "next/image";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { POSTER_ORDER_ROUTE } from "@/lib/poster-start";

const PROCESS_STEPS = [
  "Kažeš nam koji automobil želiš.",
  "Pošalješ fotografiju ili nam prepustiš da pronađemo referencu.",
  "Dizajniramo poster prema izabranom stilu.",
  "Dobijaš pregled pre finalne isporuke.",
] as const;

export function PosterAboutPage() {
  return (
    <main className="bg-paper-warm text-ink-soft">

      {/* Hero */}
      <section className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 xl:grid-cols-2 xl:items-center xl:gap-16">
          <div className="max-w-[600px]">
            <p className="caption text-accent">Posterium · O nama</p>
            <h1 className="font-serif display mt-5 text-[clamp(38px,5.5vw,66px)] text-ink-soft">
              Rođeno iz strasti. Izrađeno s preciznošću.
            </h1>
            <div className="mt-7 space-y-4 font-serif text-[18px] leading-[1.62] text-ink-soft/80">
              <p>
                Posterium nikada nije bio samo poslovna ideja. Nastao je iz
                lične potrebe — da automobil koji mi znači dobije mesto koje
                zaslužuje.
              </p>
              <p>
                Još od detinjstva, automobili za mene nisu bili samo mašine.
                Bili su priče, emocije i uspomene koje vrede više od običnog
                postera na zidu.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl xl:aspect-auto xl:h-[580px]">
            <Image
              src="/posteri/home/proof/proof-final-wall.png"
              alt="Posterium poster na zidu"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* Priča */}
      <section className="border-t border-ink-soft/8 bg-paper-cool">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-[680px]">
            <p className="caption text-accent">Kako je počelo</p>
            <div className="mt-6 space-y-5 font-serif text-[18px] leading-[1.7] text-ink-soft/80">
              <p>
                U početku je sve bilo jednostavno — želeo sam jedan kvalitetan,
                smislen automobilski poster za svoj prostor.
              </p>
              <p>
                Ne nešto generičko, već nešto što zaista predstavlja automobile
                koje volim.
              </p>
              <p>
                Kada su prijatelji i drugi entuzijasti to primetili, pitanje se
                samo nametnulo:
              </p>
              <blockquote className="border-l-2 border-accent pl-6 not-italic text-ink-soft">
                „Možeš li da napraviš jedan i za mene?"
              </blockquote>
              <p>Tada je počelo nešto veće.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vrednosti */}
      <section className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <div className="max-w-[720px]">
          <p className="caption text-accent">Naš pristup</p>
          <h2 className="font-serif display mt-4 text-[clamp(30px,4.5vw,52px)] text-ink-soft">
            Jedan automobil. Jedan poster. Jedan pristup.
          </h2>
          <div className="mt-7 space-y-4 font-serif text-[17px] leading-[1.7] text-ink-soft/80">
            <p>
              Svaki poster se radi posebno, prema automobilu koji želiš da
              prikažeš. Ne koristimo šablon kao zamenu za pažnju prema
              detaljima.
            </p>
            <p>
              Najvažnije nam je da poster izgleda kao da pripada baš tom
              automobilu — njegovoj liniji, boji, karakteru i priči.
            </p>
            <p>
              Ako fotografija nije savršena, pomoći ćemo oko reference. Ako
              nisi siguran oko specifikacija, proverićemo ih. Ako želiš određeni
              stil, prilagodićemo dizajn koliko god format dozvoljava.
            </p>
          </div>
        </div>
      </section>

      {/* Proces */}
      <section className="border-t border-ink-soft/8 bg-paper-cool">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-[720px]">
            <p className="caption text-accent">Proces</p>
            <h2 className="font-serif display mt-4 text-[clamp(30px,4.5vw,52px)] text-ink-soft">
              Kako nastaje tvoj poster?
            </h2>
            <ol className="mt-10 list-none">
              {PROCESS_STEPS.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-6 border-b border-ink-soft/8 py-5 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-[12px] uppercase tracking-[0.16em] text-accent">
                    0{index + 1}
                  </span>
                  <span className="font-serif text-[17px] leading-[1.55] text-ink-soft">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink-soft text-paper-warm">
        <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-[680px]">
            <p className="caption text-accent-soft">Posterium · posteri</p>
            <h2 className="font-serif display mt-4 text-[clamp(32px,5vw,58px)] text-paper-warm">
              Ovo nije samo izrada postera.
            </h2>
            <div className="mt-6 space-y-4 font-serif text-[17px] leading-[1.65] text-paper-warm/76">
              <p>Ovo su automobilske priče koje ostaju s tobom.</p>
              <p>
                Bez šablona.
                <br />
                Bez automatizacije.
                <br />
                Bez prečica.
              </p>
              <p>
                Samo pažljiv dizajn, precizan rad i iskrena strast prema
                automobilima.
              </p>
            </div>
            <div className="mt-10">
              <TrackedLink
                href={POSTER_ORDER_ROUTE}
                eventName="poster_cta_click"
                surface="poster-about:start"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-paper-warm px-7 caption text-[12px] tracking-[0.22em] text-ink-soft transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-paper-cool"
              >
                Kreiraj svoj poster
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  →
                </span>
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
