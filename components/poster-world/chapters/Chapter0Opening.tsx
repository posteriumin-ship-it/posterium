import { PosterFrame } from "../poster/PosterFrame";

/**
 * Chapter 0 — Opening.
 *
 * A full-height hero that sets the tone before the pinned section begins.
 * Left: brand promise. Right: first sighting of the poster silhouette,
 * at rest, in its "raw" phase — only the background layer showing.
 *
 * Intentionally static — no sticky, no observer. The pinned sequence
 * begins right after this and layers in the rest of the composition.
 */
export function Chapter0Opening() {
  return (
    <section
      aria-labelledby="posterium-intro"
      className="relative min-h-screen w-full bg-paper-warm text-ink-soft"
    >
      <div className="mx-auto grid min-h-screen max-w-[var(--container-page)] grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-[1.1fr_1fr] md:gap-16 md:px-10 md:py-24">
        {/* Copy */}
        <div className="max-w-[520px]">
          <p className="caption text-accent">Posterium · Posteri</p>
          <h1
            id="posterium-intro"
            className="font-serif display mt-5 text-[clamp(44px,6.4vw,88px)] text-ink-soft"
          >
            Ovo je moj auto. Na mom zidu.
          </h1>
          <p className="mt-8 font-serif text-[18px] leading-[1.55] text-ink-soft/80">
            Posterium pravi postere po meri za automobile koji nešto znače.
            Jedna fotografija postaje stvar koju želiš da gledaš svaki dan, ne
            samo da je sačuvaš u telefonu.
          </p>
          <p className="font-mono mt-10 text-[11px] uppercase tracking-[0.14em] text-ink-soft/50">
            Od fotografije do zida, korak po korak.
          </p>
        </div>

        {/* Poster at rest — only the bare background layer is visible.
            The rest of the build happens as the pinned chapters scroll. */}
        <div className="flex items-center justify-center">
          <PosterFrame phase="raw" className="w-[min(70%,380px)]" />
        </div>
      </div>
    </section>
  );
}
