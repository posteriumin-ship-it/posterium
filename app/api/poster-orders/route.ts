import { NextResponse } from "next/server";
import { getPosterPaymentAction, getPosterPaymentConfig } from "@/lib/payments";
import { sendPosterOrderEmails } from "@/lib/poster-orders/email";
import {
  getPosterOrderNextStep,
  getPosterOrderResponseTimeframe,
  getPosterUploadNotice,
  normalizePosterOrderPayload,
} from "@/lib/poster-orders/order-model";
import { checkPosterOrderRateLimit } from "@/lib/poster-orders/rate-limit";
import { savePosterOrder } from "@/lib/poster-orders/repository";
import type { PosterOrderPublicResponse } from "@/lib/poster-orders/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rateLimit = checkPosterOrderRateLimit(request);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        errors: [
          "Too many attempts in a short time. Please wait a few minutes and try again.",
        ],
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        errors: ["The request was not sent in a valid format."],
      },
      { status: 400 },
    );
  }

  const paymentConfig = getPosterPaymentConfig();
  const validation = normalizePosterOrderPayload(payload, paymentConfig);

  if (validation.errors.length > 0 || !validation.order) {
    const status = validation.spamDetected ? 400 : 422;

    return NextResponse.json(
      { ok: false, errors: validation.errors },
      { status },
    );
  }

  const order = validation.order;
  const saveResult = await savePosterOrder(order);

  if (!saveResult.persisted && !saveResult.canContinueWithoutPersistence) {
    return NextResponse.json(
      {
        ok: false,
        errors: [
          "The request cannot be saved right now. Please try again or contact us directly.",
        ],
      },
      { status: 503 },
    );
  }

  const payment = getPosterPaymentAction(order.paymentMethod, paymentConfig);
  await sendPosterOrderEmails(order, payment);

  const response: PosterOrderPublicResponse = {
    ok: true,
    orderId: order.orderId,
    status: "received",
    orderStatus: order.orderStatus,
    payment,
    nextStep: getPosterOrderNextStep(order),
    responseTimeframe: getPosterOrderResponseTimeframe(),
    uploadNotice: getPosterUploadNotice(order),
  };

  return NextResponse.json(response, { status: 201 });
}
