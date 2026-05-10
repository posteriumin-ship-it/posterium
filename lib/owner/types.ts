export type OwnerInquiryStatus = "new" | "in_progress" | "answered" | "closed";

export type OwnerEventName =
  | "page_view"
  | "product_view"
  | "inquiry_view"
  | "inquiry_submit"
  | "handoff_click"
  | "contact_click"
  | "poster_cta_click"
  | "poster_order_view"
  | "poster_form_start"
  | "poster_region_select"
  | "poster_offer_select"
  | "poster_digital_tier_select"
  | "poster_print_option_select"
  | "poster_payment_preference_select"
  | "poster_photo_info_added"
  | "poster_request_submit_attempt"
  | "poster_request_submit_success"
  | "poster_request_submit_error"
  | "poster_info_link_click";

export interface ModelInquiryRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  ownerStatus: OwnerInquiryStatus;
  ownerNote: string | null;
  sourceRoute: string;
  productId: string;
  productSlug: string;
  productName: string;
  productCategory: string;
  productScale: string;
  productAvailability: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string | null;
  customerExperience: string | null;
  intentValue: string;
  intentLabel: string;
  customerNote: string | null;
  preparedMessage: string;
}

export interface ProductStatusOverrideRecord {
  productId: string;
  status: "available" | "inquiry" | "sold-out";
  note: string | null;
  updatedAt: string;
}

export interface OwnerProductMetaRecord {
  productId: string;
  stockNote: string | null;
  incomingNote: string | null;
  ownerNote: string | null;
  updatedAt: string;
}

export interface OwnerEventRecord {
  id: number;
  eventName: OwnerEventName;
  route: string;
  productId: string | null;
  productSlug: string | null;
  href: string | null;
  surface: string;
  countryCode: string | null;
  region: string | null;
  locale: string | null;
  referrer: string | null;
  source: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  occurredAt: string;
}

export interface OwnerEventInput {
  eventName: OwnerEventName;
  route: string;
  productId?: string | null;
  productSlug?: string | null;
  href?: string | null;
  surface: string;
  countryCode?: string | null;
  region?: string | null;
  locale?: string | null;
  referrer?: string | null;
  source?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  utmTerm?: string | null;
}

export interface ModelInquiryCreateInput {
  sourceRoute: string;
  productId: string;
  productSlug: string;
  productName: string;
  productCategory: string;
  productScale: string;
  productAvailability: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string | null;
  customerExperience?: string | null;
  intentValue: string;
  intentLabel: string;
  customerNote?: string | null;
  preparedMessage: string;
}

export interface AnalyticsSummaryMetric {
  eventName: OwnerEventName;
  total: number;
}

export interface AnalyticsRouteMetric {
  route: string;
  total: number;
}

export interface AnalyticsLinkMetric {
  href: string;
  total: number;
}

export interface AnalyticsProductMetric {
  productId: string;
  productSlug: string | null;
  productName: string;
  categoryLabel: string;
  productViews: number;
  inquiryViews: number;
  inquirySubmits: number;
}

export interface AnalyticsCountryMetric {
  countryCode: string | null;
  countryLabel: string;
  total: number;
}

export interface AnalyticsCountryConversionMetric {
  countryCode: string | null;
  countryLabel: string;
  productViews: number;
  inquirySubmits: number;
  submitRate: number | null;
}
