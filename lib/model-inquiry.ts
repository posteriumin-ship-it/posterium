import {
  KIT_INQUIRY_EXPERIENCE_OPTIONS,
  getModelHref,
  getModelInquiryAutoFields,
  type ModelInquiryIntentOption,
  type ModelProduct,
} from "@/content/models";

const SITE_ORIGIN = "https://posteriumin.com";

export interface ModelInquiryPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerExperience: string;
  intentValue: string;
  customerNote: string;
}

export function getTextValue(value: FormDataEntryValue | string | null) {
  return typeof value === "string" ? value.trim() : "";
}

export function getInquiryPayload(formData: FormData): ModelInquiryPayload {
  return {
    customerName: getTextValue(formData.get("customer_name")),
    customerEmail: getTextValue(formData.get("customer_email")),
    customerPhone: getTextValue(formData.get("customer_phone")),
    customerExperience: getTextValue(formData.get("customer_experience")),
    intentValue: getTextValue(formData.get("customer_intent")),
    customerNote: getTextValue(formData.get("customer_note")),
  };
}

export function buildInquiryMessage(
  product: ModelProduct,
  payload: ModelInquiryPayload,
  intentOptions: readonly ModelInquiryIntentOption[],
) {
  const selectedIntent =
    intentOptions.find((option) => option.value === payload.intentValue)?.label ??
    intentOptions[0]?.label ??
    "Upit za model";

  const lines: string[] = [
    "Posterium / modeli inquiry",
    "",
    "Kontakt",
    `- Ime: ${payload.customerName || "Nije ostavljeno"}`,
    `- E-mail: ${payload.customerEmail || "Nije ostavljeno"}`,
  ];

  if (payload.customerPhone) {
    lines.push(`- Telefon: ${payload.customerPhone}`);
  }

  lines.push("", "Proizvod");

  for (const field of getModelInquiryAutoFields(product)) {
    lines.push(`- ${field.label}: ${field.value}`);
  }

  lines.push("", "Kontekst upita", `- Namena: ${selectedIntent}`);

  if (product.category === "sklapanje") {
    const selectedExperience =
      KIT_INQUIRY_EXPERIENCE_OPTIONS.find(
        (option) => option.value === payload.customerExperience,
      )?.label ?? KIT_INQUIRY_EXPERIENCE_OPTIONS[0].label;

    lines.push(`- Nivo iskustva: ${selectedExperience}`);
  }

  lines.push(
    `- Napomena: ${
      payload.customerNote || "Nije ostavljena dodatna napomena."
    }`,
  );

  lines.push(
    "",
    "Ruta",
    `- Product page: ${SITE_ORIGIN}${getModelHref(product)}`,
    `- Inquiry page: ${SITE_ORIGIN}/modeli/upit/${product.category}/${product.slug}`,
    "",
    "Napomena",
    "- Ovaj brief je pripremljen kroz custom coded Posterium /modeli inquiry tok.",
  );

  return lines.join("\n");
}
