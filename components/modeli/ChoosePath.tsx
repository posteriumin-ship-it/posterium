import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const PATHS = [
  {
    href: "/modeli/metalni",
    title: "Kolekcionarski metalni modeli",
    body: "Gotovi die-cast komadi za vitrinu. Skala, obrada i prisustvo objekta su u prvom planu.",
    cta: "Otvori metalne modele",
    tone: "metal",
    highlights: [
      "Gotov model, spreman za vitrinu",
      "Skala 1:18 / 1:43 / 1:64",
      "Collector showroom feel",
    ],
  },
  {
    href: "/modeli/sklapanje",
    title: "Modeli na sklapanje",
    body: "Kitovi za sklapanje i farbanje. Sam proces je deo vrednosti: delovi, tempo i završna obrada.",
    cta: "Otvori modele za sklapanje",
    tone: "kit",
    highlights: [
      "Proces je deo identiteta",
      "Početni / Srednji / Napredni",
      "Studio sto i alat",
    ],
  },
] as const;

export function ChoosePath() {
  return (
    <section className="relative border-t border-line bg-graphite">
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[901px]:px-8 min-[901px]:py-[72px]">
        <p className="text-center font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
          Izaberi pravac
        </p>

        <div className="mt-10 grid gap-3.5 min-[820px]:grid-cols-2">
          {PATHS.map((path) => (
            <PathCard key={path.href} path={path} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PathCard({ path }: { path: (typeof PATHS)[number] }) {
  return (
    <Link
      href={path.href}
      className={cn(
        "group flex flex-col overflow-hidden rounded-[3px] border border-line bg-graphite-soft",
        "transition-[border-color,box-shadow,transform] duration-[300ms] [transition-timing-function:var(--ease-expo)]",
        "hover:-translate-y-0.5 hover:border-line-mid hover:shadow-[0_16px_48px_-16px_rgb(0_0_0_/_0.6)]",
      )}
    >
      <div className="relative aspect-[16/6] overflow-hidden">
        {path.tone === "metal" ? <MetalCarVisual /> : <KitCarVisual />}
      </div>
      <div className="px-6 py-6 min-[901px]:px-[30px] min-[901px]:py-[26px]">
        <h2 className="font-serif text-[22px] leading-[1.1] text-chalk">
          {path.title}
        </h2>
        <p className="mt-3 max-w-[52ch] font-serif text-[14px] leading-[1.68] text-chalk-mid">
          {path.body}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {path.highlights.map((highlight) => (
            <span
              key={highlight}
              className="rounded-[2px] border border-line px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.13em] text-chalk-dim"
            >
              {highlight}
            </span>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-steel">
          {path.cta}
          <span
            aria-hidden="true"
            className="transition-transform duration-[300ms] [transition-timing-function:var(--ease-expo)] group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

function MetalCarVisual() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgb(255_255_255_/_0.13)_0%,transparent_36%),linear-gradient(150deg,#2d3640_0%,#18202a_52%,#0d1118_100%)]">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_116%,rgb(255_255_255_/_0.06),transparent_38%)]" />
      <div aria-hidden="true" className="absolute left-[16%] right-[13%] top-[58%] h-[13%] -translate-y-1/2 rounded-full border border-white/15 bg-white/[0.06]" />
      <div aria-hidden="true" className="absolute left-[28%] top-[35%] h-[20%] w-[32%] rounded-[62%_38%_38%_36%] border border-white/14 bg-white/[0.04]" />
      <div aria-hidden="true" className="absolute left-[27%] top-[64%] h-[15%] w-[15%] -translate-y-1/2 rounded-full border border-white/14 bg-[radial-gradient(circle,rgb(8_10_12_/_0.88)_0%,rgb(44_47_53_/_0.94)_55%,rgb(255_255_255_/_0.08)_100%)]" />
      <div aria-hidden="true" className="absolute left-[62%] top-[64%] h-[15%] w-[15%] -translate-y-1/2 rounded-full border border-white/14 bg-[radial-gradient(circle,rgb(8_10_12_/_0.88)_0%,rgb(44_47_53_/_0.94)_55%,rgb(255_255_255_/_0.08)_100%)]" />
    </div>
  );
}

function KitCarVisual() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgb(255_233_191_/_0.12)_0%,transparent_30%),linear-gradient(150deg,#3e3220_0%,#241c14_50%,#141008_100%)]">
      <div aria-hidden="true" className="absolute inset-[12%] rounded-[3px] border border-white/10" />
      <div aria-hidden="true" className="absolute left-[18%] right-[18%] top-[37%] h-px bg-white/10" />
      <div aria-hidden="true" className="absolute left-[18%] right-[18%] top-[63%] h-px bg-white/10" />
      <div aria-hidden="true" className="absolute bottom-[18%] top-[18%] left-[36%] w-px bg-white/10" />
      <div aria-hidden="true" className="absolute bottom-[18%] top-[18%] right-[36%] w-px bg-white/10" />
      <div aria-hidden="true" className="absolute left-[18%] top-[20%] h-[16%] w-[38%] rounded-[14px] border border-white/14 bg-white/[0.05]" />
      <div aria-hidden="true" className="absolute left-[40%] top-[44%] h-[18%] w-[22%] rounded-[10px] border border-white/12 bg-white/[0.04]" />
      <div aria-hidden="true" className="absolute right-[17%] bottom-[20%] h-[22%] w-[14%] rounded-[10px_10px_4px_4px] border border-white/12 bg-white/[0.04]" />
    </div>
  );
}
