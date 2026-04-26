import { cn } from "@/lib/utils/cn";
import { getAvailabilityContent, type ModelAvailability } from "@/content/models";

const AVAILABILITY_CLASSES: Record<ModelAvailability, string> = {
  available: "border-emerald-300/25 bg-emerald-300/8 text-emerald-100",
  inquiry: "border-amber-200/22 bg-amber-200/8 text-amber-100",
  "sold-out": "border-ivory/14 bg-ivory/[0.04] text-ivory/65",
};

export function ModelAvailabilityBadge({
  availability,
  className,
}: {
  availability: ModelAvailability;
  className?: string;
}) {
  const content = getAvailabilityContent(availability);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1",
        "font-mono text-[10px] uppercase tracking-[0.16em]",
        AVAILABILITY_CLASSES[availability],
        className,
      )}
    >
      {content.label}
    </span>
  );
}

