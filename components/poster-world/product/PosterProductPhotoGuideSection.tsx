import Link from "next/link";
import type { PosterProductConfig } from "@/lib/poster-start";
import { cn } from "@/lib/utils/cn";

const PHOTO_GUIDE_VIDEO_SRC = "/videos/photo-guide.mp4";

const PHOTO_GUIDE_POINTS = [
  {
    eyebrow: "Svetlo",
    title: "Dnevno svetlo radi najmirnije.",
    body: "Čist kadar sa prirodnim svetlom čuva boju, linije i oblik automobila bez suvišne borbe u obradi.",
  },
  {
    eyebrow: "Kadar",
    title: "Ceo auto u kadru daje najbolju osnovu.",
    body: "Izbegni isečene branike, previše tame i elemente koji zaklanjaju siluetu automobila.",
  },
  {
    eyebrow: "Fallback",
    title: "Ako nemaš savršenu fotografiju, kreni ipak.",
    body: "Tačan model, više referenci ili kratko objašnjenje često su dovoljni da pravac ne stane na početku.",
  },
] as const;

export function PosterProductPhotoGuideSection({
  product,
}: {
  product: PosterProductConfig;
}) {
  return (
    <section
      id="poster-product-photo-guide"
      aria-labelledby="poster-product-photo-guide-title"
      className="relative scroll-mt-24 overflow-hidden bg-paper-deep text-ink-soft md:scroll-mt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_78%_0%,rgb(231_111_81_/_0.14),transparent_36%)]"
      />

      <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <div className="grid items-center gap-12 xl:grid-cols-[1fr_400px] xl:gap-14">
          <div className="max-w-[560px]">
            <p className="caption text-accent">Vodič za fotografije</p>
            <h2
              id="poster-product-photo-guide-title"
              className="display mt-4 font-serif text-[clamp(36px,4.5vw,62px)] text-ink-soft"
            >
              Pripremi kadar koji nosi bolji final.
            </h2>
            <p className="mt-5 font-serif text-[17px] leading-[1.65] text-ink-soft/76">
              {product.photoGuideHint}
            </p>
            <p className="mt-3 font-serif text-[15px] leading-[1.65] text-ink-soft/64">
              Ako želiš dublji pregled dobrih i loših primera, lokalni photo
              guide ostaje sledeći najkorisniji korak pre slanja materijala.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/posteri/photo-guide"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-ink-soft px-6 text-paper-warm transition-[transform,background-color,box-shadow] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_18px_34px_-24px_rgb(231_111_81_/_0.42)]"
              >
                <span className="caption text-[12px] tracking-[0.22em]">
                  Otvori photo guide
                </span>
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  →
                </span>
              </Link>

              <Link
                href="/get-started"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-ink-soft/12 bg-paper-warm/84 px-6 text-ink-soft transition-[transform,border-color,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ink-soft/22 hover:bg-paper-warm"
              >
                <span className="caption text-[12px] tracking-[0.22em]">
                  Promeni dizajn
                </span>
                <span aria-hidden="true" className="ml-2 text-[13px] leading-none">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div
            className={cn(
              "w-full overflow-hidden rounded-[32px] border border-ink-soft/8",
              "bg-[linear-gradient(180deg,#fff8f2_0%,#ece3d7_100%)] p-4",
              "shadow-[0_36px_72px_-40px_rgb(38_70_83_/_0.28)]",
            )}
          >
            <div className="mb-3 px-0.5">
              <p className="caption text-accent">Primer dobre i loše fotografije</p>
              <p className="mt-2 font-serif text-[14px] leading-[1.5] text-ink-soft/72">
                Kratki preview koji pokazuje kakav kadar nam najviše pomaže.
              </p>
            </div>

            <div
              className={cn(
                "aspect-square overflow-hidden rounded-[22px]",
                "border border-ink-soft/8 bg-[#f1e7da]",
                "shadow-[0_18px_40px_-28px_rgb(38_70_83_/_0.28)]",
              )}
            >
              <video
                className="block h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src={PHOTO_GUIDE_VIDEO_SRC} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 border-t border-ink-soft/8 pt-10 sm:grid-cols-3">
          {PHOTO_GUIDE_POINTS.map((point) => (
            <article
              key={point.title}
              className={cn(
                "rounded-[28px] border border-ink-soft/8 bg-paper-warm p-5 md:p-6",
                "shadow-[0_12px_28px_-20px_rgb(38_70_83_/_0.10)]",
              )}
            >
              <p className="caption text-accent">{point.eyebrow}</p>
              <h3 className="mt-3.5 font-serif text-[22px] leading-[1.1] text-ink-soft">
                {point.title}
              </h3>
              <p className="mt-2 font-serif text-[15px] leading-[1.65] text-ink-soft/74">
                {point.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
