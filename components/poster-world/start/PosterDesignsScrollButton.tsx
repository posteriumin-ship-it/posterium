"use client";

import type { ReactNode } from "react";

export function PosterDesignsScrollButton({
  targetId,
  className,
  children,
}: {
  targetId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const target = document.getElementById(targetId);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      aria-controls={targetId}
    >
      {children}
    </button>
  );
}
