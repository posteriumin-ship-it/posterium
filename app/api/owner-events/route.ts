import { NextResponse } from "next/server";
import { buildOwnerEventContext } from "@/lib/owner/event-context";
import { recordOwnerEvent } from "@/lib/owner/queries";
import type { OwnerEventName } from "@/lib/owner/types";

const OWNER_EVENT_NAMES = new Set<string>([
  "page_view",
  "product_view",
  "inquiry_view",
  "inquiry_submit",
  "handoff_click",
  "contact_click",
  "poster_cta_click",
  "poster_order_view",
  "poster_form_start",
  "poster_region_select",
  "poster_offer_select",
  "poster_digital_tier_select",
  "poster_print_option_select",
  "poster_payment_preference_select",
  "poster_photo_info_added",
  "poster_request_submit_attempt",
  "poster_request_submit_success",
  "poster_request_submit_error",
  "poster_info_link_click",
]);

function isEventName(value: string): value is OwnerEventName {
  return OWNER_EVENT_NAMES.has(value);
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
      utmSource?: string;
      utmMedium?: string;
      utmCampaign?: string;
      utmContent?: string;
      utmTerm?: string;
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
        utmSource: payload.utmSource,
        utmMedium: payload.utmMedium,
        utmCampaign: payload.utmCampaign,
        utmContent: payload.utmContent,
        utmTerm: payload.utmTerm,
      }),
    });

    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
