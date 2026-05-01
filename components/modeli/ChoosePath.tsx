import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function ChoosePath() {
  return (
    <section className="relative border-y border-border/60 bg-carbon-soft">
      <div className="mx-auto max-w-[var(--container-page)] px-6 py-16 md:px-10 md:py-20">
        <SectionHeader title="Izaberi put" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <PathCard
            href="/modeli/metalni"
            title="Kolekcionarski metalni modeli"
            description="Razmere 1:64 / 1:43 / 1:18 i ostalo."
            ctaLabel="Pogledaj sve modele"
          >
            <MetalCarVisual />
          </PathCard>
          <PathCard
            href="/modeli/sklapanje"
            title="Modeli na sklapanje"
            description="Setovi za sklapanje — idealni za poklon i kolekciju."
            ctaLabel="Pogledaj sve modele"
          >
            <KitCarVisual />
          </PathCard>
        </div>
      </div>
    </section>
  );
}

function PathCard({
  href,
  title,
  description,
  ctaLabel,
  children,
}: {
  href: string;
  title: string;
  description: string;
  ctaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[22px] border border-border/80 bg-surface",
        "shadow-[0_24px_60px_-28px_rgb(0_0_0_/_0.7)]",
        "transition-[border-color,transform,box-shadow] duration-[480ms] [transition-timing-function:var(--ease-expo)]",
        "hover:-translate-y-1 hover:border-border hover:shadow-[0_36px_80px_-24px_rgb(0_0_0_/_0.8)]",
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {children}
      </div>
      <div className="p-7">
        <h3 className="font-serif text-[22px] leading-tight text-ivory">
          {title}
        </h3>
        <p className="mt-2 font-serif text-[15px] leading-[1.6] text-muted">
          {description}
        </p>
        <span className="mt-5 inline-flex items-center font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/50 transition-colors duration-[120ms] group-hover:text-accent">
          {ctaLabel}
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

function MetalCarVisual() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_14%,rgb(255_255_255_/_0.12),transparent_28%),linear-gradient(160deg,#1e2b34_0%,#111a21_50%,#090e12_100%)]">
      <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-[20%] h-px bg-white/6" />
      <div aria-hidden="true" className="absolute left-[10%] right-[10%] bottom-[20%] h-px bg-white/6" />
      <div aria-hidden="true" className="absolute left-[14%] right-[14%] top-[48%] h-[13%] -translate-y-1/2 rounded-[999px] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.16),rgb(255_255_255_/_0.03))] shadow-[0_18px_32px_-16px_rgb(0_0_0_/_0.7)]" />
      <div aria-hidden="true" className="absolute left-[26%] right-[32%] top-[30%] h-[20%] rounded-[55%_45%_40%_38%] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.14),rgb(255_255_255_/_0.02))]" />
      <div aria-hidden="true" className="absolute left-[56%] right-[20%] top-[34%] h-[16%] rounded-[38%_60%_44%_42%] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.10),rgb(255_255_255_/_0.02))]" />
      <div aria-hidden="true" className="absolute left-[24%] top-[57%] h-[15%] w-[15%] -translate-y-1/2 rounded-full border border-white/14 bg-[radial-gradient(circle,rgb(8_10_12_/_0.9)_0%,rgb(40_44_50_/_0.94)_55%,rgb(200_200_200_/_0.12)_56%,rgb(255_255_255_/_0.06)_100%)]" />
      <div aria-hidden="true" className="absolute left-[59%] top-[57%] h-[15%] w-[15%] -translate-y-1/2 rounded-full border border-white/14 bg-[radial-gradient(circle,rgb(8_10_12_/_0.9)_0%,rgb(40_44_50_/_0.94)_55%,rgb(200_200_200_/_0.12)_56%,rgb(255_255_255_/_0.06)_100%)]" />
      <div aria-hidden="true" className="absolute left-[18%] right-[28%] top-[28%] h-[8%] rounded-full bg-[linear-gradient(90deg,transparent,rgb(255_255_255_/_0.14),transparent)] blur-[12px]" />
    </div>
  );
}

function KitCarVisual() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_16%,rgb(255_200_150_/_0.10),transparent_30%),linear-gradient(160deg,#2b2318_0%,#191410_50%,#0e0b09_100%)]">
      <div aria-hidden="true" className="absolute inset-[12%] rounded-[6px] border border-white/10" />
      <div aria-hidden="true" className="absolute left-[18%] right-[18%] top-[37%] h-px bg-white/10" />
      <div aria-hidden="true" className="absolute left-[18%] right-[18%] top-[63%] h-px bg-white/10" />
      <div aria-hidden="true" className="absolute bottom-[18%] top-[18%] left-[36%] w-px bg-white/10" />
      <div aria-hidden="true" className="absolute bottom-[18%] top-[18%] right-[36%] w-px bg-white/10" />
      <div aria-hidden="true" className="absolute left-[18%] top-[20%] h-[16%] w-[38%] rounded-[16px] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.03))] shadow-[0_14px_28px_-18px_rgb(0_0_0_/_0.6)]" />
      <div aria-hidden="true" className="absolute right-[17%] top-[20%] h-[16%] w-[14%] rounded-[10px] border border-dashed border-white/16 bg-white/[0.03]" />
      <div aria-hidden="true" className="absolute left-[18%] top-[42%] h-[12%] w-[12%] rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(8_9_11_/_0.8)_0%,rgb(42_46_52_/_0.9)_60%,rgb(255_255_255_/_0.08)_100%)]" />
      <div aria-hidden="true" className="absolute left-[40%] top-[44%] h-[18%] w-[22%] rounded-[10px] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.11),rgb(255_255_255_/_0.02))]" />
      <div aria-hidden="true" className="absolute right-[17%] bottom-[20%] h-[22%] w-[14%] rounded-[10px_10px_4px_4px] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.10),rgb(255_255_255_/_0.02))]" />
    </div>
  );
}
