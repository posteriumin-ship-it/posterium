import { AccentButton, GhostButton } from "@/components/shared/CtaButton";

export function ModelsHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_55%_80%,rgb(19_43_53_/_0.7),transparent),radial-gradient(circle_at_78%_12%,rgb(255_106_61_/_0.07),transparent_38%),linear-gradient(180deg,var(--color-carbon)_0%,var(--color-carbon-soft)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-[var(--container-page)] px-6 py-20 md:px-10 md:py-28 lg:py-32">
        <div className="max-w-[580px]">
          <div className="rounded-[24px] border border-ivory/10 bg-carbon/85 p-8 shadow-[0_40px_90px_-20px_rgb(0_0_0_/_0.72),inset_0_1px_0_rgb(255_255_255_/_0.04)] md:p-10">
            <p className="caption text-[11px] tracking-[0.26em] text-muted">
              Posterium · Autići
            </p>
            <h1 className="display mt-5 font-serif text-[clamp(26px,4vw,46px)] text-ivory">
              Autići za kolekcionare i modeli na sklapanje
            </h1>
            <p className="mt-5 font-serif text-[16px] leading-[1.68] text-ivory-dim">
              Od metalnih die-cast modela do setova za sklapanje — sve na jednom
              mestu, brzo i pregledno.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AccentButton href="/modeli/metalni">
                Kolekcionarski modeli
              </AccentButton>
              <GhostButton href="/modeli/sklapanje">
                Modeli na sklapanje
              </GhostButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
