import Image from "next/image";
import { cn } from "@/lib/utils/cn";

/**
 * Chapter 5 — In the room.
 *
 * The payoff. Three context scenes where the finished poster lives —
 * living room, garage, and a work corner. The layout stays identical, but
 * each scene now uses the real poster render from the project so the section
 * reads more like product proof and less like a sketch.
 */
export function Chapter6OnWall() {
  return (
    <section
      aria-labelledby="posterium-onwall"
      className="relative w-full bg-ink-soft text-paper-warm"
    >
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-28 md:px-10 md:py-36">
        <div className="max-w-[620px]">
          <p className="caption text-accent-soft">Korak 05</p>
          <h2
            id="posterium-onwall"
            className="font-serif display mt-4 text-[clamp(32px,4.2vw,56px)]"
          >
            Kako izgleda u prostoru.
          </h2>
          <p className="mt-6 font-serif text-[17px] leading-[1.55] text-paper-warm/75">
            Tek kada stigne i nađe svoje mesto, vidi se pun smisao izbora
            dizajna, materijala i formata. Tada pregled dizajna postaje pravi
            poster u prostoru, spreman za zid, ram ili platno.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          <WallScene
            caption="Dnevna soba"
            note="50×75 · platno"
            tone="dusk"
          />
          <WallScene
            caption="Garaža"
            note="40×60 · vinil poster"
            tone="shop"
          />
          <WallScene
            caption="Radni kutak"
            note="30×45 · tanji ram"
            tone="ink"
          />
        </div>
      </div>
    </section>
  );
}

function WallScene({
  caption,
  note,
  tone,
}: {
  caption: string;
  note: string;
  tone: "dusk" | "shop" | "ink";
}) {
  const sceneBg =
    tone === "dusk"
      ? "bg-[linear-gradient(160deg,#4a4038_0%,#655243_48%,#967355_100%)]"
      : tone === "shop"
      ? "bg-[linear-gradient(160deg,#1c2025_0%,#2b3138_52%,#586067_100%)]"
      : "bg-[linear-gradient(160deg,#20242a_0%,#2d333a_54%,#48515a_100%)]";

  const wallGlow =
    tone === "dusk"
      ? "bg-[radial-gradient(circle_at_78%_22%,rgb(255_228_190_/_0.34),transparent_34%)]"
      : tone === "shop"
      ? "bg-[radial-gradient(circle_at_22%_14%,rgb(188_213_239_/_0.12),transparent_28%)]"
      : "bg-[radial-gradient(circle_at_76%_18%,rgb(255_244_215_/_0.16),transparent_30%)]";

  const roomDetail =
    tone === "dusk"
      ? "before:absolute before:bottom-[12%] before:left-[10%] before:h-[10%] before:w-[34%] before:rounded-t-[2px] before:bg-[rgb(24_21_18_/_0.34)] before:content-[''] after:absolute after:right-[9%] after:top-[18%] after:h-[38%] after:w-[18%] after:rounded-[999px] after:bg-[rgb(255_236_214_/_0.06)] after:blur-[24px] after:content-['']"
      : tone === "shop"
      ? "before:absolute before:left-0 before:right-0 before:top-[10%] before:h-[28%] before:bg-[repeating-linear-gradient(90deg,transparent_0,transparent_18px,rgb(255_255_255_/_0.03)_18px,rgb(255_255_255_/_0.03)_19px)] before:content-[''] after:absolute after:bottom-[14%] after:left-[8%] after:h-[9%] after:w-[56%] after:rounded-[2px] after:bg-[rgb(8_9_12_/_0.34)] after:content-['']"
      : "before:absolute before:bottom-[13%] before:right-[8%] before:h-[8%] before:w-[40%] before:rounded-[2px] before:bg-[rgb(11_13_16_/_0.26)] before:content-[''] after:absolute after:left-[8%] after:top-[20%] after:h-[32%] after:w-[2px] after:bg-[rgb(255_245_227_/_0.18)] after:shadow-[0_0_30px_6px_rgb(255_241_214_/_0.08)] after:content-['']";

  return (
    <figure className="group relative">
      <div
        className={cn(
          "relative aspect-[4/5] w-full overflow-hidden rounded-[3px]",
          sceneBg,
          roomDetail,
        )}
      >
        <div aria-hidden="true" className={cn("absolute inset-0", wallGlow)} />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[24%] bg-[linear-gradient(to_top,rgb(0_0_0_/_0.3),rgb(0_0_0_/_0.12),transparent)]"
        />

        <div
          aria-hidden="true"
          className={cn(
            "absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2",
            "aspect-[2/3] w-[42%]",
          )}
        >
          <div className="absolute inset-[3%] translate-x-[3%] translate-y-[4%] rounded-[2px] bg-[rgb(0_0_0_/_0.2)] blur-[10px]" />
          <div
            className={cn(
              "relative h-full w-full rounded-[2px] border border-paper-warm/30",
              "bg-[linear-gradient(160deg,rgb(248_241_230)_0%,rgb(232_221_206)_100%)]",
              "shadow-[0_18px_36px_-20px_rgb(0_0_0_/_0.62)]",
            )}
          >
            <div className="absolute inset-[4.5%] rounded-[1px] bg-paper-warm shadow-[inset_0_0_0_1px_rgb(38_70_83_/_0.08)]">
              <div className="relative h-full w-full overflow-hidden rounded-[1px]">
                <Image
                  src="/poster/layers/08-full-poster.png"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 220px, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between">
        <span className="font-serif text-[15px] text-paper-warm">
          {caption}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper-warm/55">
          {note}
        </span>
      </figcaption>
    </figure>
  );
}
