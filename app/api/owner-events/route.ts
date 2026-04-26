import { NextResponse } from "next/server";
import { buildOwnerEventContext } from "@/lib/owner/event-context";
import { recordOwnerEvent } from "@/lib/owner/queries";
import type { OwnerEventName } from "@/lib/owner/types";

function isEventName(value: string): value is OwnerEventName {
  return (
    value === "page_view" ||
    value === "product_view" ||
    value === "inquiry_view" ||
    value === "inquiry_submit" ||
    value === "handoff_click" ||
    value === "contact_click"
  );
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      eventName?: string;
      route?: string;
      productId?: string;
      productSlug?: string;
      href?: string;
      surface?: string;
      referrer?: string;
    };

    if (
      !payload.eventName ||
      !isEventName(payload.eventName) ||
      !payload.route?.trim() ||
      !payload.surface?.trim()
    ) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    await recordOwnerEvent({
      eventName: payload.eventName,
      route: payload.route.trim(),
      productId: payload.productId,
      productSlug: payload.productSlug,
      href: payload.href,
      surface: payload.surface.trim(),
      ...buildOwnerEventContext({
        headers: request.headers,
        referrer: payload.referrer,
      }),
    });

    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
