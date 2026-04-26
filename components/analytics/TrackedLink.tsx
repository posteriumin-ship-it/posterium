"use client";

import Link from "next/link";
import type { ReactNode, MouseEvent } from "react";
import { recordClientEvent } from "@/lib/analytics/client";
import type { OwnerEventName } from "@/lib/owner/types";

export function TrackedLink({
  href,
  eventName,
  surface,
  productId,
  productSlug,
  className,
  children,
  onClick,
  "aria-current": ariaCurrent,
  "aria-label": ariaLabel,
  target,
  rel,
}: {
  href: string;
  eventName: OwnerEventName;
  surface: string;
  productId?: string;
  productSlug?: string;
  className?: string;
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  "aria-current"?: "page";
  "aria-label"?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      aria-current={ariaCurrent}
      aria-label={ariaLabel}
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
    </Link>
  );
}
