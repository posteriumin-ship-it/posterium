import { NextResponse } from "next/server";
import { buildOwnerEventContext } from "@/lib/owner/event-context";
import { getResolvedModelByCategoryAndSlug } from "@/lib/owner/products";
import {
  createModelInquiry,
  getIntentLabel,
  isModelCategorySlug,
  recordOwnerEvent,
} from "@/lib/owner/queries";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      category?: string;
      slug?: string;
      customerName?: string;
      customerEmail?: string;
      customerPhone?: string;
      customerExperience?: string;
      intentValue?: string;
      customerNote?: string;
      preparedMessage?: string;
      sourceRoute?: string;
      referrer?: string;
    };

    const customerEmail = payload.customerEmail?.trim() ?? "";

    if (
      !payload.category ||
      !isModelCategorySlug(payload.category) ||
      !payload.slug ||
      !payload.customerName?.trim() ||
      !customerEmail ||
      !EMAIL_RE.test(customerEmail) ||
      !payload.intentValue?.trim() ||
      !payload.preparedMessage?.trim()
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid inquiry payload." },
        { status: 400 },
      );
    }

    const product = await getResolvedModelByCategoryAndSlug(
      payload.category,
      payload.slug,
    );
    if (!product) {
      return NextResponse.json(
        { ok: false, error: "Product not found." },
        { status: 404 },
      );
    }

    const intentLabel = getIntentLabel(product, payload.intentValue);
    const inquiry = await createModelInquiry({
      sourceRoute: payload.sourceRoute?.trim() || `/modeli/upit/${product.category}/${product.slug}`,
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      productCategory: product.category,
      productScale: product.scale,
      productAvailability: product.availability,
      customerName: payload.customerName!.trim(),
      customerEmail: customerEmail,
      customerPhone: payload.customerPhone,
      customerExperience: payload.customerExperience,
      intentValue: payload.intentValue.trim(),
      intentLabel,
      customerNote: payload.customerNote,
      preparedMessage: payload.preparedMessage,
    });

    await recordOwnerEvent({
      eventName: "inquiry_submit",
      route: payload.sourceRoute?.trim() || `/modeli/upit/${product.category}/${product.slug}`,
      productId: product.id,
      productSlug: product.slug,
      surface: "model-inquiry",
      ...buildOwnerEventContext({
        headers: request.headers,
        referrer: payload.referrer,
      }),
    });

    return NextResponse.json({
      ok: true,
      inquiryId: inquiry.id,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to save inquiry.";

    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 },
    );
  }
}
