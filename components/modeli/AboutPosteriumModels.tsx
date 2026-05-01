import { cn } from "@/lib/utils/cn";
import { AccentButton } from "@/components/shared/CtaButton";
import { SURFACE_TONES } from "@/data/modelsLandingData";

export function AboutPosteriumModels() {
  return (
    <section className="relative bg-carbon">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="caption text-[11px] tracking-[0.24em] text-muted">
              O nama
            </p>
            <h2 className="mt-5 font-serif text-[clamp(28px,4vw,48px)] leading-tight text-ivory">
              Ko je Posterium?
            </h2>
            <p className="mt-6 font-serif text-[16px] leading-[1.72] text-ivory-dim">
              Posterium je mesto gde spajamo kolekcionarske modele i setove na
              sklapanje — biramo modele koje bismo i sami držali u vitrini.
              Fokus je na kvalitetu, sigurnom pakovanju i brzoj komunikaciji.
            </p>
            <div className="mt-8">
              <AccentButton href="/kontakt">O nama</AccentButton>
            </div>
          </div>

          <div
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-[20px] border border-border/70",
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
            "absolute rounded-[10px] border border-white/8",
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
