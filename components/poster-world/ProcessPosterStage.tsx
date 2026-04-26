import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { PosterFrame } from "./poster/PosterFrame";
import type { PosterPhase } from "./poster/types";

interface ProcessPosterStageProps {
  phase: PosterPhase;
  compact?: boolean;
  className?: string;
}

type StageMode = "input" | "build" | "final";

function getStageMode(phase: PosterPhase): StageMode {
  if (phase === "final") return "final";
  if (phase === "raw" || phase === "typed") return "input";
  return "build";
}

export function ProcessPosterStage({
  phase,
  compact = false,
  className,
}: ProcessPosterStageProps) {
  const mode = getStageMode(phase);
  const posterPhase: PosterPhase =
    mode === "input" ? "raw" : mode === "build" ? "specs" : "final";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[32px] border border-ink-soft/8",
        "bg-[linear-gradient(180deg,#fffaf3_0%,#eee4d8_100%)]",
        "shadow-[0_34px_70px_-46px_rgb(38_70_83_/_0.24)]",
        compact ? "aspect-[4/3] w-full max-w-[320px]" : "h-full w-full",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_16%,rgb(231_111_81_/_0.15),transparent_24%),radial-gradient(circle_at_82%_10%,rgb(38_70_83_/_0.1),transparent_26%)]"
      />

      <div
        className={cn(
          "absolute transition-[transform,opacity] duration-[720ms]",
          "[transition-timing-function:var(--ease-expo)]",
          compact
            ? "left-[5%] top-[10%] w-[42%]"
            : "left-[8%] top-[11%] w-[36%] max-w-[210px]",
          mode === "input" &&
            "translate-x-0 translate-y-0 rotate-[-5deg] opacity-100",
          mode === "build" &&
            "-translate-x-[10%] translate-y-[6%] rotate-[-9deg] opacity-88",
          mode === "final" &&
            "-translate-x-[18%] translate-y-[10%] rotate-[-11deg] opacity-0",
        )}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(165deg,#264653_0%,#203946_100%)] shadow-[0_24px_40px_-28px_rgb(0_0_0_/_0.38)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255_/_0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.12)_1px,transparent_1px)] [background-size:22px_22px]"
          />
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-[12%] h-[58%] rounded-[18px] border border-dashed border-paper-warm/28"
          />
          <div className="absolute left-[12%] top-[12%] rounded-full border border-paper-warm/20 bg-black/10 px-2.5 py-1 backdrop-blur-sm">
            <p className="caption text-[9px] tracking-[0.18em] text-paper-warm/78">
              Tvoj input
            </p>
          </div>
          <div className="absolute bottom-[10%] left-[10%] right-[10%] rounded-[16px] border border-paper-warm/14 bg-black/12 px-3 py-2.5 backdrop-blur-sm">
            <p className="caption text-[9px] tracking-[0.18em] text-paper-warm/56">
              Fotografija / model / kadar
            </p>
            <p className="mt-1.5 font-serif text-[12px] leading-[1.28] text-paper-warm/84">
              Ovde auto i kadar ulaze prvi.
            </p>
          </div>
          <div className="absolute inset-x-[12%] bottom-[26%] top-[22%]">
            <Image
              src="/poster/layers/03-car.png"
              alt=""
              fill
              sizes="(min-width: 768px) 210px, 42vw"
              className="object-contain object-bottom [filter:drop-shadow(0_20px_24px_rgb(0_0_0_/_0.42))]"
            />
          </div>
        </div>
      </div>

      <div
        className={cn(
          "absolute transition-[transform,opacity] duration-[720ms]",
          "[transition-timing-function:var(--ease-expo)]",
          compact
            ? "bottom-[8%] right-[6%] w-[58%]"
            : "bottom-[7%] right-[7%] w-[58%] max-w-[340px]",
          mode === "input" && "translate-y-[6%] scale-[0.88] opacity-36",
          mode === "build" && "translate-y-0 scale-[0.98] opacity-100",
          mode === "final" && "-translate-y-[2%] scale-[1.04] opacity-100",
        )}
      >
        <div className="relative rounded-[28px] border border-ink-soft/10 bg-paper-warm/76 p-3 shadow-[0_28px_50px_-32px_rgb(38_70_83_/_0.28)] backdrop-blur-sm md:p-4">
          <div className="absolute inset-x-4 top-4 flex items-center justify-between">
            <span className="caption rounded-full border border-ink-soft/10 bg-paper-cool/86 px-2.5 py-1 text-[9px] tracking-[0.18em] text-ink-soft/62">
              {mode === "input"
                ? "Naš poster"
                : mode === "build"
                ? "Posterium build"
                : "Final za zid"}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/46">
              {mode === "input"
                ? "input"
                : mode === "build"
                ? "build"
                : "final"}
            </span>
          </div>
          <PosterFrame
            phase={posterPhase}
            className={cn(
              "w-full rounded-[14px] shadow-[0_24px_40px_-26px_rgb(38_70_83_/_0.32)]",
              compact ? "mx-auto max-w-[180px]" : "mx-auto max-w-[260px]",
            )}
          />
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-4 flex gap-2 md:inset-x-6 md:bottom-6">
        {["Input", "Build", "Final"].map((label, index) => {
          const active =
            (mode === "input" && index === 0) ||
            (mode === "build" && index === 1) ||
            (mode === "final" && index === 2);

          return (
            <span
              key={label}
              className={cn(
                "caption inline-flex rounded-full border px-2.5 py-1 text-[9px] tracking-[0.16em] backdrop-blur-sm md:text-[10px]",
                active
                  ? "border-accent/28 bg-accent/12 text-accent"
                  : "border-ink-soft/10 bg-paper-warm/56 text-ink-soft/45",
              )}
            >
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
