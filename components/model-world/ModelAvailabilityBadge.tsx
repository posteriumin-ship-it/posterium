import { cn } from "@/lib/utils/cn";
import { getAvailabilityContent, type ModelAvailability } from "@/content/models";

const AVAILABILITY_CLASSES: Record<ModelAvailability, string> = {
  available: "border-avail/30 bg-avail/8 text-avail",
  inquiry: "border-inquiry-amber/30 bg-inquiry-amber/8 text-inquiry-amber",
  "sold-out": "border-line-mid bg-chalk-ghost text-chalk-dim",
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
        "inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border px-2 py-1",
        "font-mono text-[9px] uppercase tracking-[0.16em]",
        AVAILABILITY_CLASSES[availability],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="h-1 w-1 rounded-full bg-current shadow-[0_0_6px_currentColor]"
      />
      {content.label}
    </span>
  );
}
