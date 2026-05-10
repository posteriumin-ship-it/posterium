export type PosterOnlinePaymentProvider = "manual" | "stripe";

export type PosterPaymentMethod =
  | "stripe_card"
  | "manual_payment"
  | "cash_on_delivery";

export interface PosterPaymentConfig {
  provider: PosterOnlinePaymentProvider;
  stripeCheckoutEnabled: boolean;
  stripePublishableKeyConfigured: boolean;
  manualPaymentEnabled: boolean;
  cashOnDeliveryEnabled: boolean;
}

export interface PosterPaymentAction {
  method: PosterPaymentMethod;
  provider: PosterOnlinePaymentProvider;
  status: "ready" | "manual" | "placeholder";
  label: string;
  message: string;
}

function readBooleanEnv(value: string | undefined, fallback: boolean) {
  if (value === undefined) return fallback;
  return ["1", "true", "yes", "on"].includes(value.trim().toLowerCase());
}

function readProviderEnv(value: string | undefined): PosterOnlinePaymentProvider {
  return value?.trim().toLowerCase() === "stripe" ? "stripe" : "manual";
}

export function getPosterPaymentConfig(): PosterPaymentConfig {
  const provider = readProviderEnv(process.env.POSTER_PAYMENT_PROVIDER);
  const stripeCheckoutEnabled =
    provider === "stripe" &&
    readBooleanEnv(process.env.POSTER_STRIPE_CHECKOUT_ENABLED, false) &&
    Boolean(process.env.STRIPE_SECRET_KEY?.trim());

  return {
    provider,
    stripeCheckoutEnabled,
    stripePublishableKeyConfigured: Boolean(
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim(),
    ),
    manualPaymentEnabled: readBooleanEnv(
      process.env.POSTER_MANUAL_PAYMENT_ENABLED,
      true,
    ),
    cashOnDeliveryEnabled: readBooleanEnv(
      process.env.POSTER_CASH_ON_DELIVERY_ENABLED,
      true,
    ),
  };
}

export function getPosterPaymentAction(
  method: PosterPaymentMethod,
  config: PosterPaymentConfig,
): PosterPaymentAction {
  if (method === "stripe_card") {
    const ready =
      config.provider === "stripe" &&
      config.stripeCheckoutEnabled &&
      config.stripePublishableKeyConfigured;

    return {
      method,
      provider: "stripe",
      status: ready ? "ready" : "placeholder",
      label: "Online card",
      message: ready
        ? "Stripe Checkout is configured as the online payment provider for this request."
        : "Stripe is prepared as a provider, but checkout is not enabled for the MVP request flow.",
    };
  }

  if (method === "cash_on_delivery") {
    return {
      method,
      provider: "manual",
      status: "manual",
      label: "Cash on delivery request",
      message:
        "This print request requires manual confirmation. Cash on delivery is available only where we explicitly confirm it.",
    };
  }

  return {
    method: "manual_payment",
    provider: "manual",
    status: "manual",
    label: "Manual invoice / payment link",
    message:
      "No payment is required now. We review the request first, then send a payment link or manual invoice after the preview step.",
  };
}
