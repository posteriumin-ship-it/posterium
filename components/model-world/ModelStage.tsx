import { cn } from "@/lib/utils/cn";
import type { ModelProduct, ModelVisualTone } from "@/content/models";

const SURFACE_TONES: Record<ModelVisualTone, string> = {
  silver:
    "bg-[radial-gradient(circle_at_18%_12%,rgb(255_255_255_/_0.18),transparent_24%),linear-gradient(160deg,#2f3740_0%,#1a2027_54%,#101319_100%)]",
  ember:
    "bg-[radial-gradient(circle_at_78%_18%,rgb(255_188_160_/_0.18),transparent_28%),linear-gradient(160deg,#44211b_0%,#271414_48%,#140d10_100%)]",
  midnight:
    "bg-[radial-gradient(circle_at_18%_10%,rgb(203_216_240_/_0.12),transparent_22%),linear-gradient(160deg,#1d2631_0%,#121820_50%,#0d1014_100%)]",
  champagne:
    "bg-[radial-gradient(circle_at_76%_18%,rgb(255_233_191_/_0.14),transparent_28%),linear-gradient(160deg,#4a4031_0%,#2d241d_54%,#171411_100%)]",
  heritage:
    "bg-[radial-gradient(circle_at_22%_16%,rgb(255_214_182_/_0.12),transparent_24%),linear-gradient(160deg,#3f3328_0%,#2a221a_52%,#171310_100%)]",
  circuit:
    "bg-[radial-gradient(circle_at_22%_12%,rgb(185_225_255_/_0.12),transparent_24%),linear-gradient(160deg,#223647_0%,#15212d_52%,#0d1319_100%)]",
  studio:
    "bg-[radial-gradient(circle_at_74%_18%,rgb(255_255_255_/_0.12),transparent_24%),linear-gradient(160deg,#34373b_0%,#23262b_54%,#131417_100%)]",
  graphite:
    "bg-[radial-gradient(circle_at_74%_16%,rgb(255_255_255_/_0.08),transparent_24%),linear-gradient(160deg,#2c3036_0%,#1a1e23_56%,#0f1115_100%)]",
};

export function ModelStage({
  product,
  className,
  scaleClassName,
}: {
  product: ModelProduct;
  className?: string;
  scaleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden rounded-[3px] border border-ivory/10",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn("absolute inset-0", SURFACE_TONES[product.visualTone])}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgb(255_255_255_/_0.06),transparent_35%)]"
      />

      {product.category === "metalni" ? (
        <MetalDisplayVisual scale={product.scale} scaleClassName={scaleClassName} />
      ) : (
        <KitDisplayVisual scale={product.scale} scaleClassName={scaleClassName} />
      )}
    </div>
  );
}

function MetalDisplayVisual({
  scale,
  scaleClassName,
}: {
  scale: string;
  scaleClassName?: string;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute left-[8%] right-[8%] top-[18%] h-px bg-white/8"
      />
      <div
        aria-hidden="true"
        className="absolute left-[12%] right-[12%] bottom-[18%] h-px bg-white/8"
      />
      <div
        aria-hidden="true"
        className="absolute left-[15%] right-[12%] top-[55%] h-[13%] -translate-y-1/2 rounded-[999px] border border-white/16 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.18),rgb(255_255_255_/_0.02))] shadow-[0_18px_32px_-20px_rgb(0_0_0_/_0.72)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[26%] top-[34%] h-[18%] w-[30%] rounded-[62%_38%_38%_36%] border border-white/16 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.02))]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[61%] top-[38%] h-[10%] w-[11%] rounded-[42%_58%_40%_60%] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.02))]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[25%] top-[60.5%] h-[13%] w-[13%] -translate-y-1/2 rounded-full border border-white/14 bg-[radial-gradient(circle,rgb(10_10_10_/_0.85)_0%,rgb(44_47_53_/_0.92)_55%,rgb(210_210_210_/_0.14)_56%,rgb(255_255_255_/_0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[59%] top-[60.5%] h-[13%] w-[13%] -translate-y-1/2 rounded-full border border-white/14 bg-[radial-gradient(circle,rgb(10_10_10_/_0.85)_0%,rgb(44_47_53_/_0.92)_55%,rgb(210_210_210_/_0.14)_56%,rgb(255_255_255_/_0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[18%] right-[24%] top-[28%] h-[9%] rounded-full bg-[linear-gradient(90deg,transparent,rgb(255_255_255_/_0.14),transparent)] blur-[10px]"
      />
      <span
        className={cn(
          "absolute bottom-3 right-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/58",
          scaleClassName,
        )}
      >
        {scale}
      </span>
    </>
  );
}

function KitDisplayVisual({
  scale,
  scaleClassName,
}: {
  scale: string;
  scaleClassName?: string;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-[10%] rounded-[2px] border border-white/10"
      />
      <div
        aria-hidden="true"
        className="absolute left-[18%] right-[18%] top-[33%] h-px bg-white/12"
      />
      <div
        aria-hidden="true"
        className="absolute left-[18%] right-[18%] top-[66%] h-px bg-white/12"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[18%] top-[18%] left-[33%] w-px bg-white/12"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[18%] top-[18%] right-[33%] w-px bg-white/12"
      />
      <div
        aria-hidden="true"
        className="absolute left-[20%] top-[22%] h-[18%] w-[38%] rounded-[18px] border border-white/14 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.03))] shadow-[0_18px_30px_-24px_rgb(0_0_0_/_0.65)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[41%] top-[46%] h-[20%] w-[23%] rounded-[10px] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.12),rgb(255_255_255_/_0.02))]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[20%] top-[47%] h-[12%] w-[12%] rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(8_9_11_/_0.78)_0%,rgb(42_46_52_/_0.88)_60%,rgb(255_255_255_/_0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[20%] top-[62%] h-[12%] w-[12%] rounded-full border border-white/12 bg-[radial-gradient(circle,rgb(8_9_11_/_0.78)_0%,rgb(42_46_52_/_0.88)_60%,rgb(255_255_255_/_0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[19%] top-[22%] h-[18%] w-[13%] rounded-[8px] border border-dashed border-white/16 bg-white/[0.03]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[18%] bottom-[22%] h-[22%] w-[14%] rounded-[12px_12px_4px_4px] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255_/_0.11),rgb(255_255_255_/_0.02))]"
      />
      <span
        className={cn(
          "absolute bottom-3 right-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/58",
          scaleClassName,
        )}
      >
        {scale}
      </span>
    </>
  );
}

