import { cn } from "@/lib/utils/cn";

/**
 * Chapter 4 — Material + format.
 *
 * A product section for materials, sizes, and delivery. No selection UI yet;
 * this is still an informational surface that explains what the final poster
 * can become after design approval.
 */
export function Chapter5Material() {
  return (
    <section
      aria-labelledby="posterium-material"
      className="relative w-full bg-paper-cool text-ink-soft"
    >
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-28 md:px-10 md:py-36">
        <div className="max-w-[620px]">
          <p className="caption text-accent">Korak 04</p>
          <h2
            id="posterium-material"
            className="font-serif display mt-4 text-[clamp(32px,4.2vw,56px)]"
          >
            Materijal, format i završna štampa.
          </h2>
          <p className="mt-6 font-serif text-[17px] leading-[1.55] text-ink-soft/80">
            Kada odobriš pregled dizajna, poster prelazi u završnu štampu.
            Tada biraš materijal, format i završni osećaj na zidu. Tu se
            digitalni prikaz pretvara u stvaran Posterium poster.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <MaterialCard
            eyebrow="Materijal · Vinil poster"
            title="Čist, lagan i spreman za ram."
            body="Vinil daje čist prikaz boje i detalja, bez previše komplikacije oko postavljanja. Dobar je izbor kada želiš poster koji lako ulazi u okvir i odmah izgleda spremno za zid."
            meta="Klasičan Posterium izbor"
          />
          <MaterialCard
            eyebrow="Format"
            title="20×30 · 30×45 · 40×60 · 50×75 · 60×90"
            body="Od manjeg formata za radni kutak do većeg postera koji nosi ceo zid. Veličinu biraš prema prostoru, okviru i tome koliko želiš da automobil bude prisutan u sobi."
            meta="Izbor prema prostoru i nameni"
          />
          <MaterialCard
            eyebrow="Materijal · Platno"
            title="Puniji izgled, odmah spreman za prostor."
            body="Platno daje mekši, topliji osećaj i jače prisustvo na zidu. Ako želiš da poster više liči na gotov komad za prostor nego na klasičnu štampu u ramu, ovo je prirodan sledeći izbor."
            meta="Platno · plitki ili duboki ram"
          />
          <MaterialCard
            eyebrow="Isporuka"
            title="Od završne štampe do tvoje adrese."
            body="Kada odobriš dizajn, poster ide u završnu štampu i pažljivo pakovanje. Cilj je da stigne tačno onako kako je odabran — spreman za ram, platno ili direktno mesto na zidu."
            meta="Završna štampa i sigurna isporuka"
          />
        </div>
      </div>
    </section>
  );
}

function MaterialCard({
  eyebrow,
  title,
  body,
  meta,
  className,
}: {
  eyebrow: string;
  title: string;
  body: string;
  meta: string;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-[3px] bg-paper-warm",
        "p-8 md:p-10",
        "shadow-[0_2px_0_0_rgb(38_70_83_/_0.05),0_20px_40px_-30px_rgb(38_70_83_/_0.25)]",
        "ring-1 ring-inset ring-ink-soft/[0.06]",
        className,
      )}
    >
      <p className="caption text-accent">{eyebrow}</p>
      <h3 className="font-serif mt-4 text-[26px] leading-[1.15] text-ink-soft">
        {title}
      </h3>
      <p className="mt-4 font-serif text-[15px] leading-[1.55] text-ink-soft/75">
        {body}
      </p>
      <p className="font-mono mt-8 text-[11px] uppercase tracking-[0.14em] text-ink-soft/45">
        {meta}
      </p>
    </article>
  );
}
