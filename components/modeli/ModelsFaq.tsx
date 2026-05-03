import { Accordion } from "@/components/shared/Accordion";
import { MODELS_FAQ } from "@/data/modelsLandingData";

export function ModelsFaq() {
  return (
    <section className="relative border-t border-line bg-graphite-soft">
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[901px]:px-8 min-[901px]:py-16">
        <div className="mx-auto max-w-[760px]">
          <p className="mb-3 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
            Pitanja
          </p>
          <h2 className="text-center font-serif text-[28px] leading-[1.08] text-chalk md:text-[36px]">
            Često postavljana pitanja.
          </h2>
          <div className="mt-10">
            <Accordion items={MODELS_FAQ} />
          </div>
        </div>
      </div>
    </section>
  );
}
