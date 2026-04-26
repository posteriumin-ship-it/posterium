"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { recordClientEvent } from "@/lib/analytics/client";
import type { OwnerEventName } from "@/lib/owner/types";

export function TrackedPageView({
  eventName = "page_view",
  surface,
  productId,
  productSlug,
}: {
  eventName?: OwnerEventName;
  surface: string;
  productId?: string;
  productSlug?: string;
}) {
  const pathname = usePathname();
  const lastPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPathnameRef.current === pathname) return;

    lastPathnameRef.current = pathname;
    recordClientEvent({
      eventName,
      surface,
      productId,
      productSlug,
      route: pathname,
    });
  }, [eventName, pathname, productId, productSlug, surface]);

  return null;
}
