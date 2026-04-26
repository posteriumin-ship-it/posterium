import { STYLE_DIRECTIONS } from "./content";
import { PosterStylesCtaBand } from "./PosterStylesCtaBand";
import { PosterStylesPinnedModule } from "./PosterStylesPinnedModule";

export function PosterStylesSection() {
  return (
    <section
      id="poster-home-styles-section"
      aria-labelledby="poster-styles"
      className="relative scroll-mt-24 bg-paper-warm text-ink-soft md:scroll-mt-28"
    >
      <div className="mx-auto max-w-[var(--container-page)] px-6 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:items-end">
          <div className="max-w-[620px]">
          <p className="caption text-accent">Stilovi postera</p>
          <h2
            id="poster-styles"
            className="display poster-home-display-serif mt-4 font-serif text-[clamp(36px,8vw,62px)] text-ink-soft md:text-[clamp(42px,4.8vw,72px)]"
          >
            Posterium pravci
            <br />
            koje možemo da razvijemo.
          </h2>
        </div>
        <p className="max-w-[640px] font-serif text-[16px] leading-[1.62] text-ink-soft/76 md:text-[18px]">
          Ispod su Posterium pravci koje već radimo, kao i jedan smer po meri
          koji pokazuje da poster ne mora da stane u gotov šablon. Auto ostaje
          glavni motiv, a dizajn prilagođavamo fotografiji, modelu i ukusu
          vlasnika.
        </p>
      </div>
      </div>

      <PosterStylesPinnedModule directions={STYLE_DIRECTIONS} />
      <PosterStylesCtaBand />
    </section>
  );
}
