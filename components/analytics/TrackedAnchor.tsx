"use client";

import type { MouseEvent, ReactNode } from "react";
import { recordClientEvent } from "@/lib/analytics/client";
import type { OwnerEventName } from "@/lib/owner/types";

export function TrackedAnchor({
  href,
  eventName,
  surface,
  productId,
  productSlug,
  className,
  children,
  target,
  rel,
  onClick,
}: {
  href: string;
  eventName: OwnerEventName;
  surface: string;
  productId?: string;
  productSlug?: string;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={className}
      onClick={(event) => {
        recordClientEvent({
          eventName,
          surface,
          href,
          productId,
          productSlug,
        });
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
