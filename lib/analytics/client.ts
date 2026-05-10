import type { OwnerEventInput } from "@/lib/owner/types";

const UTM_STORAGE_KEY = "posterium:owner-analytics:utm";
const UTM_PARAM_MAP = {
  utm_source: "utmSource",
  utm_medium: "utmMedium",
  utm_campaign: "utmCampaign",
  utm_content: "utmContent",
  utm_term: "utmTerm",
} as const;

type UtmPayload = Pick<
  OwnerEventInput,
  "utmSource" | "utmMedium" | "utmCampaign" | "utmContent" | "utmTerm"
>;

function normalizeAttributionValue(value: string | null | undefined) {
  const normalized = value?.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  return normalized ? normalized.slice(0, 160) : undefined;
}

function readStoredUtmPayload(): UtmPayload {
  try {
    const value = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!value) return {};

    const parsed = JSON.parse(value) as Partial<Record<keyof UtmPayload, unknown>>;

    return {
      utmSource:
        typeof parsed.utmSource === "string"
          ? normalizeAttributionValue(parsed.utmSource)
          : undefined,
      utmMedium:
        typeof parsed.utmMedium === "string"
          ? normalizeAttributionValue(parsed.utmMedium)
          : undefined,
      utmCampaign:
        typeof parsed.utmCampaign === "string"
          ? normalizeAttributionValue(parsed.utmCampaign)
          : undefined,
      utmContent:
        typeof parsed.utmContent === "string"
          ? normalizeAttributionValue(parsed.utmContent)
          : undefined,
      utmTerm:
        typeof parsed.utmTerm === "string"
          ? normalizeAttributionValue(parsed.utmTerm)
          : undefined,
    };
  } catch {
    return {};
  }
}

function readUtmPayload(): UtmPayload {
  const params = new URLSearchParams(window.location.search);
  const current: UtmPayload = {};

  for (const [param, field] of Object.entries(UTM_PARAM_MAP)) {
    current[field] = normalizeAttributionValue(params.get(param));
  }

  const hasCurrentUtm = Object.values(current).some(Boolean);
  if (!hasCurrentUtm) {
    return readStoredUtmPayload();
  }

  try {
    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Attribution is useful but never required for the request flow.
  }

  return current;
}

export function recordClientEvent(
  input: Omit<OwnerEventInput, "route"> & { route?: string },
) {
  if (typeof window === "undefined") return;

  const payload = JSON.stringify({
    ...input,
    ...readUtmPayload(),
    route: input.route ?? window.location.pathname,
    referrer: document.referrer || undefined,
  });

  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    const body = new Blob([payload], { type: "application/json" });
    navigator.sendBeacon("/api/owner-events", body);
    return;
  }

  void fetch("/api/owner-events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  });
}
