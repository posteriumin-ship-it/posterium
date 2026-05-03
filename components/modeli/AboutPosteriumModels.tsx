import { cn } from "@/lib/utils/cn";
import { SURFACE_TONES } from "@/data/modelsLandingData";

export function AboutPosteriumModels() {
  return (
    <section className="relative bg-graphite">
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[901px]:px-8 min-[901px]:py-16">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] md:gap-14">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
              Posterium standard
            </p>
            <h2 className="mt-4 font-serif text-[30px] leading-[1.08] text-chalk md:text-[40px] lg:text-[48px]">
              Mirniji način da biraš komad za kolekciju.
            </h2>
            <p className="mt-5 font-serif text-[16px] leading-[1.72] text-chalk-mid">
              Posterium je mesto gde spajamo kolekcionarske modele i setove na
              sklapanje — biramo modele koje bismo i sami držali u vitrini.
              Fokus je na skali, stanju, jasnoj dostupnosti i sigurnom
              pakovanju.
            </p>
          </div>

          <div
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-[3px] border border-line",
              "bg-[linear-gradient(160deg,#111a1f_0%,#0c1318_52%,#090e12_100%)]",
            )}
            aria-hidden="true"
          >
            <AboutMosaic />
          </div>
        </div>
      </div>
    </section>
  );
}

const MOSAIC_BOXES = [
  { tone: "ember",     x: "5%",  y: "6%",  w: "28%", h: "42%" },
  { tone: "midnight",  x: "36%", y: "6%",  w: "20%", h: "28%" },
  { tone: "circuit",   x: "59%", y: "6%",  w: "36%", h: "42%" },
  { tone: "graphite",  x: "36%", y: "37%", w: "20%", h: "22%" },
  { tone: "champagne", x: "5%",  y: "51%", w: "52%", h: "43%" },
  { tone: "silver",    x: "59%", y: "51%", w: "36%", h: "43%" },
] as const;

function AboutMosaic() {
  return (
    <>
      {MOSAIC_BOXES.map((box, i) => (
        <div
          key={i}
          className={cn(
            "absolute rounded-[3px] border border-white/8",
            SURFACE_TONES[box.tone],
          )}
          style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_40%,rgb(9_14_18_/_0.35)_100%)]" />
      <div className="absolute bottom-[14%] left-[18%] right-[18%] h-[10%] rounded-[999px] border border-white/16 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.18),rgb(255_255_255_/_0.03))] shadow-[0_12px_24px_-12px_rgb(0_0_0_/_0.7)]" />
      <div className="absolute bottom-[26%] left-[28%] right-[34%] h-[18%] rounded-[56%_44%_38%_36%] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.14),rgb(255_255_255_/_0.02))]" />
    </>
  );
}
