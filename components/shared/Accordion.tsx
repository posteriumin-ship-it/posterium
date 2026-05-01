"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { FaqItem } from "@/data/modelsLandingData";

export function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-ivory/10">
      {items.map((item, i) => (
        <div key={i}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-6 py-5 text-left"
            aria-expanded={open === i}
          >
            <span className="font-serif text-[17px] leading-snug text-ivory">
              {item.question}
            </span>
            <span
              className={cn(
                "shrink-0 text-ivory/48 transition-transform duration-[280ms] [transition-timing-function:var(--ease-expo)]",
                open === i && "rotate-45",
              )}
              aria-hidden="true"
            >
              <PlusIcon />
            </span>
          </button>
          {open === i && (
            <p className="pb-6 font-serif text-[16px] leading-[1.68] text-ivory/65">
              {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function PlusIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 3.5v11M3.5 9h11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
