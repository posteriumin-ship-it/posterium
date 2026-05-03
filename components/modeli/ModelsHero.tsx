import Link from "next/link";
import { getModelsByCategory } from "@/content/models";
import { cn } from "@/lib/utils/cn";

const HERO_PATHS = [
  {
    href: "/modeli/metalni",
    label: "Metalni modeli",
    sub: "Die-cast · 1:18 / 1:43 / 1:64",
    count: getModelsByCategory("metalni").length,
    tone: "metal",
  },
  {
    href: "/modeli/sklapanje",
    label: "Modeli za sklapanje",
    sub: "Kitovi · delovi · farbanje",
    count: getModelsByCategory("sklapanje").length,
    tone: "kit",
  },
] as const;

const HERO_META = [
  { label: "Kategorije", value: "Metalni · Sklapanje" },
  { label: "Skale", value: "1:18 / 1:43 / 1:64 / 1:24" },
  { label: "Dostupnost", value: "Ručno praćena" },
  { label: "Standard", value: "Premium collector" },
] as const;

export function ModelsHero() {
  return (
    <section className="relative isolate flex flex-col overflow-hidden border-b border-line min-[901px]:min-h-[calc(100svh-60px)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-graphite)_0%,var(--color-graphite-soft)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,var(--color-steel-glow)_0%,transparent_34%),radial-gradient(circle_at_18%_70%,rgb(255_255_255_/_0.025)_0%,transparent_42%)]"
      />

      <div className="relative mx-auto flex w-full max-w-[1360px] flex-1 items-center px-4 py-10 min-[901px]:px-8 min-[901px]:py-20">
        <div className="grid w-full items-center gap-10 min-[901px]:grid-cols-2 min-[901px]:gap-[72px]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-[2px] border border-steel/20 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-steel">
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-steel shadow-[0_0_7px_var(--color-steel)]"
              />
              Posterium Models
            </p>

            <h1 className="mt-6 max-w-[760px] font-serif text-[36px] leading-none tracking-normal text-chalk sm:text-[52px] lg:text-[64px] xl:text-[72px]">
              Kolekcionarski
              <br />
              <em className="font-serif italic text-chalk-mid">
                autići i kitovi.
              </em>
            </h1>

            <p className="mt-6 max-w-[44ch] font-serif text-[17px] leading-[1.68] text-chalk-mid">
              Ručno odabrana selekcija die-cast modela i kitova za sklapanje,
              složena kao miran collector showroom, ne kao bučan katalog.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row min-[901px]:mt-10">
              <Link
                href="/modeli/metalni"
                className="inline-flex min-h-11 items-center justify-center rounded-[2px] bg-chalk px-6 font-mono text-[9px] uppercase tracking-[0.18em] text-graphite transition-opacity duration-[180ms] hover:opacity-85"
              >
                Metalni modeli
              </Link>
              <Link
                href="/modeli/sklapanje"
                className="inline-flex min-h-11 items-center justify-center rounded-[2px] border border-line-mid px-6 font-mono text-[9px] uppercase tracking-[0.18em] text-chalk-mid transition-colors duration-[180ms] hover:border-line-hi hover:text-chalk"
              >
                Modeli za sklapanje
              </Link>
            </div>

            <div className="mt-7 flex flex-col gap-2.5 min-[901px]:hidden">
              {HERO_PATHS.map((path) => (
                <HeroPathCard key={path.href} path={path} />
              ))}
            </div>
          </div>

          <div className="hidden flex-col gap-2.5 min-[901px]:flex">
            {HERO_PATHS.map((path) => (
              <HeroPathCard key={path.href} path={path} />
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="mx-auto flex h-12 max-w-[1360px] items-center overflow-x-auto px-4 [scrollbar-width:none] min-[901px]:px-8 [&::-webkit-scrollbar]:hidden">
          {HERO_META.map((item, index) => (
            <div
              key={item.label}
              className={cn(
                "flex shrink-0 items-center gap-2 pr-5 mr-5",
                index < HERO_META.length - 1 && "border-r border-line",
              )}
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-chalk-dim">
                {item.label}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-chalk-ghost">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroPathCard({
  path,
}: {
  path: (typeof HERO_PATHS)[number];
}) {
  return (
    <Link
      href={path.href}
      className={cn(
        "group overflow-hidden rounded-[3px] border border-line bg-graphite-soft",
        "transition-[border-color,transform,box-shadow] duration-[300ms]",
        "[transition-timing-function:var(--ease-expo)] hover:translate-x-[3px] hover:border-line-mid hover:shadow-[0_12px_40px_-16px_rgb(0_0_0_/_0.55)]",
      )}
    >
      <div className="relative aspect-[16/6] overflow-hidden">
        {path.tone === "metal" ? <MetalCarVisual /> : <KitCarVisual />}
      </div>
      <div className="flex flex-col items-start gap-3 bg-graphite-soft px-4 py-3.5 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between min-[901px]:px-[18px]">
        <div className="min-w-0">
          <p className="truncate font-serif text-[17px] leading-tight text-chalk">
            {path.label}
          </p>
          <p className="mt-1 break-words font-mono text-[9px] uppercase tracking-[0.13em] text-chalk-dim">
            {path.sub}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-chalk-ghost">
            {path.count} komada
          </span>
          <span className="font-mono text-xs text-chalk-dim transition-colors duration-[180ms] group-hover:text-steel">
            →
          </span>
        </div>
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
