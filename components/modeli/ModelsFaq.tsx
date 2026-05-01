import { SectionHeader } from "@/components/shared/SectionHeader";
import { Accordion } from "@/components/shared/Accordion";
import { MODELS_FAQ } from "@/data/modelsLandingData";

export function ModelsFaq() {
  return (
    <section className="relative border-t border-border/50 bg-carbon-soft">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-[760px]">
          <SectionHeader title="Često postavljana pitanja" />
          <div className="mt-10">
            <Accordion items={MODELS_FAQ} />
          </div>
        </div>
      </div>
    </section>
  );
}
