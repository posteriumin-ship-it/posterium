import {
  getPosterPaymentAction,
  type PosterPaymentConfig,
  type PosterPaymentMethod,
} from "@/lib/payments";
import {
  POSTER_DESIGN_CHOICES,
  POSTER_DIGITAL_TIER_OPTIONS,
  POSTER_EX_YU_COUNTRY_OPTIONS,
  POSTER_EX_YU_PRINT_OPTIONS,
  type PosterDesignChoice,
  type PosterDesignSlug,
  type PosterDigitalTierValue,
  type PosterMoney,
  type PosterOfferTypeValue,
  type PosterOrderRegionValue,
  type PosterProductTypeValue,
} from "@/lib/poster-start";
import { normalizePosterUploads } from "@/lib/poster-orders/uploads";
import type {
  PosterOrderPayload,
  PosterOrderPaymentStatus,
  PosterOrderRecord,
  PosterOrderValidationResult,
} from "@/lib/poster-orders/types";

const MAX_TEXT_LENGTHS = {
  name: 120,
  email: 160,
  phone: 60,
  contactHandle: 120,
  country: 120,
  city: 120,
  address: 220,
  postalCode: 40,
  carMake: 100,
  carModel: 160,
  carYear: 20,
  carTrim: 120,
  carColor: 80,
  posterText: 180,
  posterNotes: 1500,
  photoInstructions: 1500,
} as const;

const DEFAULT_RESPONSE_TIMEFRAME = "We usually reply within 24 business hours.";
const OUTSIDE_EX_YU_PRINT_ERROR =
  "Printed posters are currently available only in Ex-YU. Please select the digital poster option.";
const ONLINE_CARD_PAYMENT_ERROR =
  "Online card payment is not available yet. We will review the request first and send manual payment instructions after preview approval.";

export function normalizePosterOrderPayload(
  payload: unknown,
  paymentConfig: PosterPaymentConfig,
): PosterOrderValidationResult {
  const errors: string[] = [];

  if (!isPosterOrderPayload(payload)) {
    return {
      errors: ["The request was not sent in a valid format."],
      order: null,
      spamDetected: false,
    };
  }

  const honeypotValue = readOptionalString(payload.antiSpam?.website) ?? readOptionalString(payload.website);
  if (honeypotValue) {
    return {
      errors: ["The request was not sent. Please check the details and try again."],
      order: null,
      spamDetected: true,
    };
  }

  const design = readDesignChoice(payload.designSlug);
  const orderRegion = readOrderRegion(payload.orderRegion);
  const outsideExYuPrintRequested =
    orderRegion === "outside_ex_yu" && hasRawPhysicalPosterSelection(payload);

  if (outsideExYuPrintRequested) {
    return {
      errors: [OUTSIDE_EX_YU_PRINT_ERROR],
      order: null,
      spamDetected: false,
    };
  }

  const onlineCardPaymentRequested = isOnlineCardPaymentRequest(
    payload.paymentMethod,
  );
  const offerType = readOfferType(payload.offerType);
  const productType: PosterProductTypeValue | null =
    offerType === "print_ex_yu" ? "physical" : offerType === "digital" ? "digital" : null;
  const quantity = 1;
  const digitalTier = readDigitalTier(payload.digitalTier);
  const printOption =
    offerType === "print_ex_yu" ? readPrintOption(payload.printOption) : null;
  const carMake = readRequiredString(
    payload.car?.make,
    "Enter the car make.",
    MAX_TEXT_LENGTHS.carMake,
    errors,
  );
  const carModelName = readRequiredString(
    payload.car?.model ?? payload.carModel,
    "Enter the car model.",
    MAX_TEXT_LENGTHS.carModel,
    errors,
  );
  const carYear = readRequiredString(
    payload.car?.year,
    "Enter the car year.",
    MAX_TEXT_LENGTHS.carYear,
    errors,
  );
  const carTrim = readLimitedOptionalString(
    payload.car?.trim,
    MAX_TEXT_LENGTHS.carTrim,
    "Trim/version is too long.",
    errors,
  );
  const carColor = readLimitedOptionalString(
    payload.car?.color,
    MAX_TEXT_LENGTHS.carColor,
    "Color is too long.",
    errors,
  );
  const carModel = [carMake, carModelName, carYear].filter(Boolean).join(" ");
  const posterText = readLimitedOptionalString(
    payload.posterText,
    MAX_TEXT_LENGTHS.posterText,
    "Personal text is too long.",
    errors,
  );
  const posterNotes = readLimitedOptionalString(
    payload.posterNotes,
    MAX_TEXT_LENGTHS.posterNotes,
    "Special request is too long.",
    errors,
  );
  const photoInstructions = readLimitedOptionalString(
    payload.photoInstructions,
    MAX_TEXT_LENGTHS.photoInstructions,
    "Photo instructions are too long.",
    errors,
  );

  if (!orderRegion) errors.push("Choose where you are ordering from.");
  if (!offerType) errors.push("Choose a poster offer.");
  if (!design) errors.push("Choose a poster style.");
  if (!productType) errors.push("Choose a poster type.");
  if (!digitalTier) errors.push("Choose a digital tier.");

  if (
    orderRegion === "outside_ex_yu" &&
    productType === "physical" &&
    !outsideExYuPrintRequested
  ) {
    errors.push(OUTSIDE_EX_YU_PRINT_ERROR);
  }

  if (onlineCardPaymentRequested) {
    errors.push(ONLINE_CARD_PAYMENT_ERROR);
  }

  const customerName = readRequiredString(
    payload.customer?.name,
    "Enter your full name.",
    MAX_TEXT_LENGTHS.name,
    errors,
  );
  const customerEmail = readRequiredString(
    payload.customer?.email,
    "Enter your email address.",
    MAX_TEXT_LENGTHS.email,
    errors,
  );

  if (customerEmail && !isValidEmail(customerEmail)) {
    errors.push("Enter a valid email address.");
  }

  const customerPhone = readLimitedOptionalString(
    payload.customer?.phone,
    MAX_TEXT_LENGTHS.phone,
    "Phone number is too long.",
    errors,
  );
  const customerContactHandle = readLimitedOptionalString(
    payload.customer?.contactHandle,
    MAX_TEXT_LENGTHS.contactHandle,
    "Contact handle is too long.",
    errors,
  );
  const deliveryCountry = readLimitedOptionalString(
    payload.customer?.country,
    MAX_TEXT_LENGTHS.country,
    "Country is too long.",
    errors,
  );
  const deliveryCity = readLimitedOptionalString(
    payload.customer?.city,
    MAX_TEXT_LENGTHS.city,
    "City is too long.",
    errors,
  );
  const deliveryAddress = readLimitedOptionalString(
    payload.customer?.address,
    MAX_TEXT_LENGTHS.address,
    "Shipping address is too long.",
    errors,
  );
  const deliveryPostalCode = readLimitedOptionalString(
    payload.customer?.postalCode,
    MAX_TEXT_LENGTHS.postalCode,
    "Postal code is too long.",
    errors,
  );

  if (!deliveryCountry) {
    errors.push("Choose your country.");
  }

  const paymentMethod =
    productType === "physical"
      ? readPaymentMethod(payload.paymentMethod)
      : "manual_payment";

  if (
    productType === "physical" &&
    !paymentMethod &&
    !onlineCardPaymentRequested
  ) {
    errors.push("Choose a payment method.");
  }

  const material = printOption?.material ?? null;
  const size = printOption?.size ?? null;

  if (offerType === "print_ex_yu") {
    if (!printOption) errors.push("Choose a print option.");
    if (!customerPhone) errors.push("Enter your phone number for print requests.");
    if (!deliveryCity) errors.push("Enter the delivery city.");
    if (!deliveryAddress) errors.push("Enter the shipping address.");
    if (deliveryCountry && !isExYuOrManualReviewCountry(deliveryCountry)) {
      errors.push(
        "Print + Digital is available only for the listed Ex-YU/Balkan countries or manual review.",
      );
    }
  }

  if (paymentMethod === "manual_payment" && !paymentConfig.manualPaymentEnabled) {
    errors.push("Manual payment is not available right now.");
  }

  if (
    paymentMethod === "cash_on_delivery" &&
    !paymentConfig.cashOnDeliveryEnabled
  ) {
    errors.push("Cash on delivery is not available right now.");
  }

  if (paymentMethod === "stripe_card") {
    errors.push(ONLINE_CARD_PAYMENT_ERROR);
  }

  const uploadResult = normalizePosterUploads(payload.uploads);
  errors.push(...uploadResult.errors);

  if (uploadResult.references.length === 0 && !photoInstructions) {
    errors.push("Add at least one photo reference or paste a photo link/instructions.");
  }

  if (payload.licenseAccepted !== true) {
    errors.push("Confirm that you own or have permission to use the photo.");
  }

  if (
    errors.length > 0 ||
    !design ||
    !productType ||
    !quantity ||
    !carModel ||
    !digitalTier ||
    !customerName ||
    !customerEmail ||
    !paymentMethod
  ) {
    return { errors, order: null, spamDetected: false };
  }

  const kosovoManualReview =
    offerType === "print_ex_yu" && isKosovoManualReviewCountry(deliveryCountry);
  const totalPrice = calculatePosterOrderPrice({
    productType,
    digitalTier,
    printOptionValue: printOption?.value ?? null,
    quantity,
    manualReview: kosovoManualReview,
  });
  const payment = getPosterPaymentAction(paymentMethod, paymentConfig);

  return {
    errors,
    spamDetected: false,
    order: {
      orderId: createPosterOrderId(),
      createdAt: new Date().toISOString(),
      customer: {
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        contactHandle: customerContactHandle,
      },
      designSlug: design.slug,
      designTitle: design.title,
      productType,
      material,
      size,
      quantity,
      carModel,
      posterText,
      customerNotes: compactMultiline([
        posterNotes ? `Special request: ${posterNotes}` : null,
        photoInstructions ? `Photo instructions: ${photoInstructions}` : null,
        carTrim ? `Trim/version: ${carTrim}` : null,
        carColor ? `Color: ${carColor}` : null,
        deliveryPostalCode ? `Postal code: ${deliveryPostalCode}` : null,
        kosovoManualReview
          ? "Kosovo delivery: manual review / on request"
          : null,
        getCountryNotice(deliveryCountry),
      ]),
      uploadReferences: uploadResult.references,
      paymentMethod,
      paymentStatus: getPaymentStatus(paymentMethod, payment.status),
      orderStatus: "new",
      totalPrice,
      delivery: {
        country: deliveryCountry,
        city: deliveryCity,
        address: deliveryAddress,
      },
      source: "poster_order_form",
      rawPayload: sanitizeRawPayload(payload),
    },
  };
}

export function getPosterOrderResponseTimeframe() {
  return (
    process.env.POSTER_ORDER_RESPONSE_TIMEFRAME?.trim() ||
    DEFAULT_RESPONSE_TIMEFRAME
  );
}

export function getPosterOrderNextStep(order: PosterOrderRecord) {
  if (isKosovoManualReviewOrder(order)) {
    return "Kosovo is on request: pricing, delivery and payment method will be manually confirmed before any payment.";
  }

  if (order.paymentMethod === "stripe_card") {
    return "We will review the request first. Online checkout is not available for this request flow yet.";
  }

  if (order.paymentMethod === "cash_on_delivery") {
    return "We will review the print request and manually confirm whether cash on delivery is available for your address.";
  }

  return "We will review your brief, prepare a preview or follow-up instructions, then send manual payment instructions before final delivery.";
}

export function getPosterUploadNotice(order: PosterOrderRecord) {
  if (order.uploadReferences.length > 0) {
    return "We received your photo reference details. If original files are needed, we'll request them by email.";
  }

  return "No photo files were attached to this request. We'll use your photo instructions and request original files by email if needed.";
}

function isPosterOrderPayload(payload: unknown): payload is PosterOrderPayload {
  return typeof payload === "object" && payload !== null && !Array.isArray(payload);
}

function readDesignChoice(value: unknown): PosterDesignChoice | null {
  const normalized = readOptionalString(value);
  if (!normalized) return null;

  return (
    POSTER_DESIGN_CHOICES.find((choice) => choice.slug === normalized) ?? null
  );
}

function readOrderRegion(value: unknown): PosterOrderRegionValue | null {
  return value === "outside_ex_yu" || value === "ex_yu" ? value : null;
}

function readOfferType(value: unknown): PosterOfferTypeValue | null {
  const normalized = normalizeToken(value);

  if (normalized === "digital") return "digital";

  if (
    normalized === "print-ex-yu" ||
    normalized === "print" ||
    normalized === "print-digital" ||
    normalized === "print-plus-digital" ||
    normalized === "print-and-digital"
  ) {
    return "print_ex_yu";
  }

  return null;
}

function readDigitalTier(value: unknown): PosterDigitalTierValue | null {
  const normalized = readOptionalString(value);
  if (!normalized) return null;

  return POSTER_DIGITAL_TIER_OPTIONS.some((tier) => tier.value === normalized)
    ? (normalized as PosterDigitalTierValue)
    : null;
}

function readPrintOption(value: unknown) {
  const normalized = readOptionalString(value);
  if (!normalized) return null;

  return (
    POSTER_EX_YU_PRINT_OPTIONS.find((option) => option.value === normalized) ??
    null
  );
}

function readPaymentMethod(value: unknown): PosterPaymentMethod | null {
  const normalized = normalizeToken(value);

  if (normalized === "manual-payment") return "manual_payment";
  if (normalized === "cash-on-delivery") return "cash_on_delivery";

  return null;
}

function isExYuOrManualReviewCountry(value: string) {
  return POSTER_EX_YU_COUNTRY_OPTIONS.some(
    (country) => country.label === value || country.value === value,
  );
}

function getCountryNotice(value: string | null) {
  const country = POSTER_EX_YU_COUNTRY_OPTIONS.find(
    (item) => item.label === value || item.value === value,
  );

  return country?.status === "manual_review"
    ? "Country note: Kosovo is manual review / on request only."
    : null;
}

function isKosovoManualReviewCountry(value: string | null | undefined) {
  return normalizeToken(value).includes("kosovo");
}

export function isKosovoManualReviewOrder(order: PosterOrderRecord) {
  return (
    order.productType === "physical" &&
    isKosovoManualReviewCountry(
      order.delivery.country ?? order.rawPayload.customer?.country,
    )
  );
}

function hasRawPhysicalPosterSelection(payload: PosterOrderPayload) {
  const printOption = readOptionalString(payload.printOption);

  if (printOption) return true;

  return [
    payload.offerType,
    payload.productType,
    payload.material,
    payload.size,
  ].some(isPhysicalPosterIndicator);
}

function isPhysicalPosterIndicator(value: unknown) {
  const normalized = normalizeToken(value);

  if (!normalized) return false;

  return (
    normalized === "physical" ||
    normalized === "print" ||
    normalized === "print-ex-yu" ||
    normalized === "print-digital" ||
    normalized === "print-plus-digital" ||
    normalized === "print-and-digital" ||
    normalized.includes("print") ||
    normalized.includes("physical") ||
    normalized.includes("frame") ||
    normalized.includes("framed") ||
    normalized.includes("rolled") ||
    normalized.includes("vinyl")
  );
}

function isOnlineCardPaymentRequest(value: unknown) {
  const normalized = normalizeToken(value);

  if (!normalized) return false;

  return (
    normalized === "stripe-card" ||
    normalized === "stripe" ||
    normalized === "card" ||
    normalized === "online-card" ||
    normalized === "credit-card" ||
    normalized === "debit-card" ||
    normalized === "card-payment" ||
    normalized === "online-payment" ||
    normalized === "stripe-checkout" ||
    normalized.includes("stripe") ||
    normalized.includes("card")
  );
}

function readRequiredString(
  value: unknown,
  requiredMessage: string,
  maxLength: number,
  errors: string[],
) {
  const normalized = readOptionalString(value);
  if (!normalized) {
    errors.push(requiredMessage);
    return "";
  }

  if (normalized.length > maxLength) {
    errors.push(`${requiredMessage.replace(".", "")} - the text is too long.`);
  }

  return normalized;
}

function readLimitedOptionalString(
  value: unknown,
  maxLength: number,
  errorMessage: string,
  errors: string[],
) {
  const normalized = readOptionalString(value);
  if (!normalized) return null;

  if (normalized.length > maxLength) {
    errors.push(errorMessage);
  }

  return normalized;
}

function readOptionalString(value: unknown) {
  return typeof value === "string" ? value.trim() : null;
}

function normalizeToken(value: unknown) {
  return (
    readOptionalString(value)
      ?.toLowerCase()
      .replace(/&/g, " and ")
      .replace(/\+/g, " plus ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") ?? ""
  );
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function calculatePosterOrderPrice({
  productType,
  digitalTier,
  printOptionValue,
  quantity,
  manualReview,
}: {
  productType: PosterProductTypeValue;
  digitalTier: PosterDigitalTierValue;
  printOptionValue: string | null;
  quantity: number;
  manualReview?: boolean;
}): PosterMoney {
  if (productType === "digital") {
    const tier = POSTER_DIGITAL_TIER_OPTIONS.find(
      (option) => option.value === digitalTier,
    );

    return {
      amount: (tier?.price.amount ?? 0) * quantity,
      currency: tier?.price.currency ?? "USD",
    };
  }

  if (manualReview) {
    return { amount: 0, currency: "RSD" };
  }

  const printOption = POSTER_EX_YU_PRINT_OPTIONS.find(
    (option) => option.value === printOptionValue,
  );
  const amount = printOption?.price ? printOption.price.amount * quantity : 0;

  return { amount, currency: "RSD" };
}

function compactMultiline(values: readonly (string | null)[]) {
  const lines = values.filter((value): value is string => Boolean(value));
  return lines.length > 0 ? lines.join("\n") : null;
}

function getPaymentStatus(
  method: PosterPaymentMethod,
  actionStatus: ReturnType<typeof getPosterPaymentAction>["status"],
): PosterOrderPaymentStatus {
  if (method === "cash_on_delivery") return "cash_on_delivery_pending";
  if (method === "stripe_card" && actionStatus === "ready") return "checkout_pending";
  return "manual_pending";
}

function sanitizeRawPayload(payload: PosterOrderPayload): PosterOrderPayload {
  return {
    ...payload,
    antiSpam: undefined,
    website: undefined,
    customer: payload.customer
      ? {
          ...payload.customer,
          email: readOptionalString(payload.customer.email) ?? undefined,
        }
      : undefined,
  };
}

function createPosterOrderId() {
  const timestamp = Date.now().toString(36);
  const uuid =
    globalThis.crypto?.randomUUID?.().replace(/-/g, "").slice(0, 8) ??
    Math.random().toString(36).slice(2, 10);

  return `poster_${timestamp}_${uuid}`;
}
