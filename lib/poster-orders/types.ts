import type { PosterPaymentAction, PosterPaymentMethod } from "@/lib/payments";
import type {
  PosterDesignSlug,
  PosterDigitalTierValue,
  PosterOfferTypeValue,
  PosterOrderRegionValue,
  PosterMaterialValue,
  PosterMoney,
  PosterPrintOptionValue,
  PosterProductTypeValue,
  PosterSizeValue,
} from "@/lib/poster-start";

export interface PosterOrderCustomerPayload {
  name?: string;
  email?: string;
  phone?: string;
  contactHandle?: string;
  country?: string;
  city?: string;
  address?: string;
  postalCode?: string;
}

export interface PosterOrderUploadPayload {
  name?: string;
  size?: number;
  type?: string;
}

export interface PosterOrderPayload {
  orderRegion?: PosterOrderRegionValue;
  offerType?: PosterOfferTypeValue;
  designSlug?: string;
  designTitle?: string;
  digitalTier?: PosterDigitalTierValue;
  printOption?: PosterPrintOptionValue;
  productType?: "digital" | "physical";
  material?: string;
  size?: string;
  quantity?: number;
  carModel?: string;
  car?: {
    make?: string;
    model?: string;
    year?: string;
    trim?: string;
    color?: string;
  };
  posterText?: string;
  posterNotes?: string;
  photoInstructions?: string;
  licenseAccepted?: boolean;
  marketingConsent?: boolean;
  customer?: PosterOrderCustomerPayload;
  paymentMethod?: PosterPaymentMethod;
  uploads?: readonly PosterOrderUploadPayload[];
  antiSpam?: {
    website?: string;
  };
  website?: string;
}

export type PosterOrderStatus = "new";

export type PosterOrderPaymentStatus =
  | "manual_pending"
  | "cash_on_delivery_pending"
  | "checkout_pending";

export interface PosterOrderCustomer {
  name: string;
  email: string;
  phone: string | null;
  contactHandle: string | null;
}

export interface PosterOrderDelivery {
  country: string | null;
  city: string | null;
  address: string | null;
}

export interface PosterOrderUploadReference {
  name: string;
  size: number;
  type: string;
  url: string | null;
  storageProvider: "metadata_only";
  storageStatus: "metadata_only";
}

export interface PosterOrderRecord {
  orderId: string;
  createdAt: string;
  customer: PosterOrderCustomer;
  designSlug: PosterDesignSlug;
  designTitle: string;
  productType: PosterProductTypeValue;
  material: PosterMaterialValue | null;
  size: PosterSizeValue | null;
  quantity: number;
  carModel: string;
  posterText: string | null;
  customerNotes: string | null;
  uploadReferences: PosterOrderUploadReference[];
  paymentMethod: PosterPaymentMethod;
  paymentStatus: PosterOrderPaymentStatus;
  orderStatus: PosterOrderStatus;
  totalPrice: PosterMoney;
  delivery: PosterOrderDelivery;
  source: "poster_order_form";
  rawPayload: PosterOrderPayload;
}

export interface PosterOrderValidationResult {
  errors: string[];
  order: PosterOrderRecord | null;
  spamDetected: boolean;
}

export interface PosterOrderPublicResponse {
  ok: true;
  orderId: string;
  status: "received";
  orderStatus: PosterOrderStatus;
  payment: PosterPaymentAction;
  nextStep: string;
  responseTimeframe: string;
  uploadNotice: string;
}
