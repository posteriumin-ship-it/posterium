import type { PosterPaymentAction } from "@/lib/payments";
import { isKosovoManualReviewOrder } from "@/lib/poster-orders/order-model";
import type { PosterOrderRecord } from "@/lib/poster-orders/types";

type PosterOrderEmailProvider = "none" | "resend" | "webhook";

interface PosterOrderEmailConfig {
  provider: PosterOrderEmailProvider;
  businessEmail: string | null;
  fromEmail: string | null;
  resendApiKey: string | null;
  webhookUrl: string | null;
  siteUrl: string;
}

interface PreparedEmail {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export interface PosterOrderEmailResult {
  sent: boolean;
  provider: PosterOrderEmailProvider;
  warnings: string[];
}

export async function sendPosterOrderEmails(
  order: PosterOrderRecord,
  payment: PosterPaymentAction,
): Promise<PosterOrderEmailResult> {
  const config = getPosterOrderEmailConfig();
  const warnings = getEmailConfigWarnings(config);

  if (config.provider === "none" || warnings.length > 0) {
    console.warn("[poster-orders] Email notifications skipped", {
      orderId: order.orderId,
      provider: config.provider,
      warnings,
    });

    return { sent: false, provider: config.provider, warnings };
  }

  const emails = [
    createInternalOrderEmail(order, payment, config),
    createCustomerOrderEmail(order, payment, config),
  ];

  try {
    if (config.provider === "resend") {
      await sendWithResend(emails, config);
    } else if (config.provider === "webhook") {
      await sendWithWebhook(emails, order, config);
    }

    return { sent: true, provider: config.provider, warnings: [] };
  } catch (error) {
    console.error("[poster-orders] Email notifications failed", {
      orderId: order.orderId,
      provider: config.provider,
      error,
    });

    return {
      sent: false,
      provider: config.provider,
      warnings: ["Email provider failed while sending poster order messages."],
    };
  }
}

function getPosterOrderEmailConfig(): PosterOrderEmailConfig {
  const provider = readEmailProvider(process.env.POSTER_EMAIL_PROVIDER);

  return {
    provider,
    businessEmail:
      readEnvString(process.env.POSTER_BUSINESS_EMAIL) ??
      "posterium.in@gmail.com",
    fromEmail: readEnvString(process.env.POSTER_EMAIL_FROM),
    resendApiKey: readEnvString(process.env.RESEND_API_KEY),
    webhookUrl: readEnvString(process.env.POSTER_ORDER_EMAIL_WEBHOOK_URL),
    siteUrl:
      readEnvString(process.env.NEXT_PUBLIC_SITE_URL) ??
      readEnvString(process.env.SITE_URL) ??
      "https://posteriumin.com",
  };
}

function getEmailConfigWarnings(config: PosterOrderEmailConfig) {
  const warnings: string[] = [];

  if (config.provider === "none") return warnings;
  if (!config.businessEmail) warnings.push("POSTER_BUSINESS_EMAIL is missing.");
  if (!config.fromEmail) warnings.push("POSTER_EMAIL_FROM is missing.");

  if (config.provider === "resend" && !config.resendApiKey) {
    warnings.push("RESEND_API_KEY is missing.");
  }

  if (config.provider === "webhook" && !config.webhookUrl) {
    warnings.push("POSTER_ORDER_EMAIL_WEBHOOK_URL is missing.");
  }

  return warnings;
}

async function sendWithResend(
  emails: PreparedEmail[],
  config: PosterOrderEmailConfig,
) {
  await Promise.all(
    emails.map(async (email) => {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: config.fromEmail,
          to: email.to,
          subject: email.subject,
          html: email.html,
          text: email.text,
          reply_to: config.businessEmail,
        }),
      });

      if (!response.ok) {
        throw new Error(`Resend returned ${response.status}`);
      }
    }),
  );
}

async function sendWithWebhook(
  emails: PreparedEmail[],
  order: PosterOrderRecord,
  config: PosterOrderEmailConfig,
) {
  const response = await fetch(config.webhookUrl!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event: "poster_order_emails",
      orderId: order.orderId,
      emails,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email webhook returned ${response.status}`);
  }
}

function createInternalOrderEmail(
  order: PosterOrderRecord,
  payment: PosterPaymentAction,
  config: PosterOrderEmailConfig,
): PreparedEmail {
  const subject = `New Posterium poster request ${order.orderId}`;
  const highAttentionFlags = getOwnerHighAttentionFlags(order);
  const lines = [
    "New custom poster request.",
    "",
    `ID: ${order.orderId}`,
    `Created: ${formatDateTime(order.createdAt)}`,
    `Customer: ${order.customer.name}`,
    `Email: ${order.customer.email}`,
    `Phone: ${order.customer.phone ?? "-"}`,
    `Contact: ${order.customer.contactHandle ?? "-"}`,
    ...(highAttentionFlags.length > 0
      ? [
          "",
          "HIGH ATTENTION",
          ...highAttentionFlags.map((flag) => `- ${flag}`),
        ]
      : []),
    "",
    `Region: ${formatRawValue(order.rawPayload.orderRegion)}`,
    `Offer: ${formatRawValue(order.rawPayload.offerType)}`,
    `Digital tier: ${formatRawValue(order.rawPayload.digitalTier)}`,
    `Print option: ${formatRawValue(order.rawPayload.printOption)}`,
    "",
    `Car: ${order.carModel}`,
    `Trim/version: ${formatRawValue(order.rawPayload.car?.trim)}`,
    `Color: ${formatRawValue(order.rawPayload.car?.color)}`,
    `Style: ${order.designTitle} (${order.designSlug})`,
    `Type: ${order.productType === "physical" ? "Print + Digital" : "Digital file"}`,
    `Material: ${order.material ?? "-"}`,
    `Size: ${order.size ?? "-"}`,
    `Estimated total: ${formatMoney(order)}`,
    "",
    `Payment: ${payment.label}`,
    `Payment status: ${order.paymentStatus}`,
    `Request status: ${order.orderStatus}`,
    "",
    `Delivery: ${formatDelivery(order)}`,
    `Personal text: ${order.posterText ?? "-"}`,
    `Special notes: ${order.customerNotes ?? "-"}`,
    `Marketing consent: ${order.rawPayload.marketingConsent ? "yes" : "no"}`,
    `License accepted: ${order.rawPayload.licenseAccepted ? "yes" : "no"}`,
    `Photo references: ${formatUploads(order)}`,
    "",
    ...createPhase2ARequestDetails(order),
  ];

  return {
    to: config.businessEmail!,
    subject,
    text: lines.join("\n"),
    html: renderEmailHtml(subject, lines),
  };
}

function createCustomerOrderEmail(
  order: PosterOrderRecord,
  payment: PosterPaymentAction,
  config: PosterOrderEmailConfig,
): PreparedEmail {
  const subject = `Posterium received your poster request ${order.orderId}`;
  const lines = [
    `Hi ${order.customer.name},`,
    "",
    "We received your request for a custom Posterium car poster.",
    "",
    `Request number: ${order.orderId}`,
    `Car: ${order.carModel}`,
    `Poster style: ${order.designTitle}`,
    `Offer: ${order.productType === "physical" ? "Print + Digital" : "Digital file"}`,
    `Estimated total: ${formatMoney(order)}`,
    "",
    "What happens next:",
    "No payment is required at this stage.",
    getCustomerOfferScopeLine(order),
    "Posterium reviews your request, photos and brief first.",
    "You will receive a preview or follow-up instructions before payment is confirmed.",
    "After review and preview, we send manual payment instructions, a payment link, invoice or agreement depending on the order.",
    "Final digital delivery or local print delivery comes after your approval and confirmed payment.",
    ...(isKosovoManualReviewOrder(order)
      ? [
          "Kosovo is on request: pricing, delivery and payment method will be manually confirmed before any payment.",
        ]
      : []),
    process.env.POSTER_ORDER_RESPONSE_TIMEFRAME?.trim() ||
      "We usually reply within 24 business hours.",
    "",
    `Payment: ${payment.message}`,
    "",
    order.uploadReferences.length > 0
      ? "We received your photo reference details. If original files are needed, we'll request them by email."
      : "No photo files were attached to this request. We'll use your instructions or links and request original files by email if needed.",
    "",
    `Posterium: ${config.siteUrl}`,
  ];

  return {
    to: order.customer.email,
    subject,
    text: lines.join("\n"),
    html: renderEmailHtml(subject, lines),
  };
}

function renderEmailHtml(title: string, lines: string[]) {
  const body = lines
    .map((line) => (line ? `<p>${escapeHtml(line)}</p>` : "<br>"))
    .join("");

  return `<!doctype html><html><body><h1>${escapeHtml(title)}</h1>${body}</body></html>`;
}

function getCustomerOfferScopeLine(order: PosterOrderRecord) {
  if (order.productType === "physical") {
    return "Your request is for Print + Digital, which is available only for Ex-YU/Balkan orders after review.";
  }

  return "Your request is for a digital poster file. Digital delivery is available worldwide; physical worldwide shipping is not included.";
}

function createPhase2ARequestDetails(order: PosterOrderRecord) {
  const raw = order.rawPayload;
  const customer = raw.customer;
  const car = raw.car;
  const uploads = Array.isArray(raw.uploads) ? raw.uploads : [];
  const manualReviewFlags = getManualReviewFlags(order);

  return [
    "Phase 2A Request Details",
    `Market region: ${formatRawValue(raw.orderRegion)}`,
    `Offer type: ${formatRawValue(raw.offerType)}`,
    `Raw submitted offer type: ${formatRawValue(raw.offerType)}`,
    `Raw submitted product type: ${formatRawValue(raw.productType)}`,
    `Customer country: ${formatRawValue(customer?.country)}`,
    `Delivery country: ${formatRawValue(order.delivery.country)}`,
    `Customer name: ${formatRawValue(customer?.name ?? order.customer.name)}`,
    `Email: ${formatRawValue(customer?.email ?? order.customer.email)}`,
    `Phone: ${formatRawValue(customer?.phone ?? order.customer.phone)}`,
    `Car make: ${formatRawValue(car?.make)}`,
    `Car model: ${formatRawValue(car?.model)}`,
    `Car year: ${formatRawValue(car?.year)}`,
    `Trim/version: ${formatRawValue(car?.trim)}`,
    `Color: ${formatRawValue(car?.color)}`,
    `Poster style: ${order.designTitle} (${order.designSlug})`,
    `Digital tier: ${formatRawValue(raw.digitalTier)}`,
    `Print option: ${formatRawValue(raw.printOption)}`,
    `Material/frame: ${formatRawValue(raw.material ?? order.material)}`,
    `Shipping address: ${formatRawValue(customer?.address ?? order.delivery.address)}`,
    `City: ${formatRawValue(customer?.city ?? order.delivery.city)}`,
    `Postal code: ${formatRawValue(customer?.postalCode)}`,
    `Payment method: ${formatRawValue(raw.paymentMethod ?? order.paymentMethod)}`,
    `Photo references: ${formatUploads(order)}`,
    `Photo instructions/links: ${formatRawValue(raw.photoInstructions)}`,
    `Reference count: ${uploads.length || order.uploadReferences.length}`,
    `Reference file names: ${formatUploadNames(uploads, order)}`,
    `Reference file types: ${formatUploadTypes(uploads, order)}`,
    `Reference file sizes: ${formatUploadSizes(uploads, order)}`,
    `Personal text: ${formatRawValue(raw.posterText ?? order.posterText)}`,
    `Special request: ${formatRawValue(raw.posterNotes)}`,
    `License accepted: ${raw.licenseAccepted ? "yes" : "no"}`,
    `Marketing consent: ${raw.marketingConsent ? "yes" : "no"}`,
    `Manual review flags: ${
      manualReviewFlags.length > 0 ? manualReviewFlags.join("; ") : "-"
    }`,
    `Kosovo/on-request flag: ${
      isKosovoManualReviewOrder(order)
        ? "yes - Kosovo delivery: manual review / on request"
        : "no"
    }`,
  ];
}

function getManualReviewFlags(order: PosterOrderRecord) {
  const flags: string[] = [];

  if (isKosovoManualReviewOrder(order)) {
    flags.push("Kosovo delivery: manual review / on request");
  }

  if (order.rawPayload.printOption === "large-format-request") {
    flags.push("Large format: on request");
  }

  if (order.paymentMethod === "cash_on_delivery") {
    flags.push("Cash on delivery must be manually confirmed");
  }

  if (order.productType === "physical" && order.totalPrice.amount === 0) {
    flags.push("Physical pricing not fixed");
  }

  return Array.from(new Set(flags));
}

function getOwnerHighAttentionFlags(order: PosterOrderRecord) {
  const flags = [...getManualReviewFlags(order)];
  const hasPhotoInstructions = Boolean(order.rawPayload.photoInstructions?.trim());

  if (order.productType === "physical") {
    flags.push("Print + Digital Ex-YU/Balkan request - confirm local delivery and final payment path.");
  }

  if (order.uploadReferences.length === 0) {
    flags.push("No photo reference files - review photo instructions/link and follow up for originals if needed.");
  }

  if (!hasPhotoInstructions) {
    flags.push("No photo instructions - inspect uploaded references or request clearer direction.");
  }

  if (
    order.productType === "physical" &&
    (!order.delivery.country || !order.delivery.city || !order.delivery.address)
  ) {
    flags.push("Delivery details need confirmation before pricing/payment.");
  }

  return Array.from(new Set(flags));
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("sr-RS", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Belgrade",
  }).format(new Date(value));
}

function formatMoney(order: PosterOrderRecord) {
  if (isKosovoManualReviewOrder(order)) {
    return "Manual review / on request";
  }

  if (order.rawPayload.printOption === "large-format-request") {
    return "On request";
  }

  const money = order.totalPrice;

  if (money.currency === "USD") {
    return `$${money.amount.toLocaleString("en-US")}`;
  }

  return `${money.amount.toLocaleString("sr-RS")} RSD`;
}

function formatDelivery(order: PosterOrderRecord) {
  const parts = [
    order.delivery.address,
    order.delivery.city,
    order.delivery.country,
  ].filter(Boolean);

  return parts.length > 0 ? parts.join(", ") : "-";
}

function formatUploads(order: PosterOrderRecord) {
  if (order.uploadReferences.length === 0) return "No photo reference files.";

  return `${order.uploadReferences.length} photo reference file(s): ${order.uploadReferences
    .map((upload) => upload.name)
    .join(", ")}`;
}

function formatUploadNames(
  uploads: NonNullable<PosterOrderRecord["rawPayload"]["uploads"]>,
  order: PosterOrderRecord,
) {
  const names =
    uploads.length > 0
      ? uploads.map((upload) => upload.name).filter(Boolean)
      : order.uploadReferences.map((upload) => upload.name);

  return names.length > 0 ? names.join(", ") : "-";
}

function formatUploadTypes(
  uploads: NonNullable<PosterOrderRecord["rawPayload"]["uploads"]>,
  order: PosterOrderRecord,
) {
  const types =
    uploads.length > 0
      ? uploads.map((upload) => upload.type).filter(Boolean)
      : order.uploadReferences.map((upload) => upload.type).filter(Boolean);

  return types.length > 0 ? types.join(", ") : "-";
}

function formatUploadSizes(
  uploads: NonNullable<PosterOrderRecord["rawPayload"]["uploads"]>,
  order: PosterOrderRecord,
) {
  const sizes =
    uploads.length > 0
      ? uploads
          .map((upload) =>
            typeof upload.size === "number" ? formatBytes(upload.size) : null,
          )
          .filter(Boolean)
      : order.uploadReferences.map((upload) => formatBytes(upload.size));

  return sizes.length > 0 ? sizes.join(", ") : "-";
}

function formatBytes(value: number) {
  if (!Number.isFinite(value) || value <= 0) return "-";

  if (value >= 1024 * 1024) {
    return `${(value / 1024 / 1024).toFixed(1)} MB`;
  }

  if (value >= 1024) {
    return `${Math.round(value / 1024)} KB`;
  }

  return `${value} B`;
}

function formatRawValue(value: string | null | undefined) {
  return value?.trim() || "-";
}

function readEmailProvider(value: string | undefined): PosterOrderEmailProvider {
  const normalized = value?.trim().toLowerCase();
  if (normalized === "resend" || normalized === "webhook") return normalized;
  return "none";
}

function readEnvString(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
