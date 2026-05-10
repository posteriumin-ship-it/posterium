import Link from "next/link";

const BRAND_STORY_IMAGE_SRC = "/posteri/home/proof/proof-final-wall.png";

type PosterBrandStorySectionProps = {
  sectionId?: string;
  headingId?: string;
  aboutHref?: string;
};

export function PosterBrandStorySection({
  sectionId = "poster-brand-story",
  headingId = "poster-brand-story-title",
  aboutHref = "/posteri/about",
}: PosterBrandStorySectionProps) {
  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className="overflow-hidden border-t border-ink-soft/8 bg-paper-cool"
    >
      <div className="mx-auto grid max-w-[var(--container-page)] xl:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-16 md:px-10 md:py-20 xl:px-14 xl:py-24">
          <p className="caption text-accent">Posterium priča</p>

          <h2
            id={headingId}
            className="display mt-4 font-serif text-[clamp(34px,3.8vw,54px)] text-ink-soft"
          >
            Rođeno iz ljubavi prema automobilima.
          </h2>

          <div className="mt-6 flex flex-col gap-3.5 font-serif text-[16px] leading-[1.7] text-ink-soft/72">
            <p>
              Posterium je počeo kao lični projekat — želja da automobili koji
              nešto znače dobiju mesto na zidu, ne samo u garaži ili galeriji
              telefona.
            </p>
            <p>
              Ljudi su to prepoznali. Pitali kako, pitali mogu li i oni — i tu
              je priča krenula.
            </p>
            <p>
              Danas radimo{" "}
              <strong className="font-medium text-ink-soft">
                potpuno personalizovane postere
              </strong>
              {" "}za vozače i entuzijaste koji žele da njihov automobil dobije
              svoj pravi zidni komad.
            </p>
            <p>
              Radimo <strong className="font-medium text-ink-soft">1-na-1</strong>,
              sa potpunom pažnjom na detalje. Dovoljno nam je da znamo{" "}
              <strong className="font-medium text-ink-soft">
                tačan model automobila
              </strong>{" "}
              — sve ostalo rešavamo mi.
            </p>
            <p>
              Ovo nije masovna proizvodnja.
              <br />
              Ovo je{" "}
              <strong className="font-medium text-accent">
                automobil kao lična priča
              </strong>
              .
            </p>
          </div>

          <div className="mt-9">
            <Link
              href={aboutHref}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-ink-soft px-7 text-paper-warm transition-[transform,background-color,box-shadow] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_18px_34px_-24px_rgb(231_111_81_/_0.42)]"
            >
              <span className="caption text-[11px] tracking-[0.22em]">
                O nama →
              </span>
            </Link>
          </div>
        </div>

        <div className="relative min-h-[420px] border-t border-ink-soft/8 xl:border-l xl:border-t-0">
          <img
            src={BRAND_STORY_IMAGE_SRC}
            alt="Posterium RS6 poster na zidu"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
