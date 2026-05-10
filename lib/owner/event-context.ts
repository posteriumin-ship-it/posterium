function normalizeTextValue(value: string | null | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function normalizeAttributionValue(value: string | null | undefined) {
  const normalized = value?.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  return normalized ? normalized.slice(0, 160) : null;
}

function getHeaderValue(headers: Headers, names: string[]) {
  for (const name of names) {
    const value = normalizeTextValue(headers.get(name));
    if (value) {
      return value;
    }
  }

  return null;
}

function normalizeCountryCode(value: string | null) {
  if (!value) return null;

  const normalized = value.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(normalized) ? normalized : null;
}

function getRequestOrigin(headers: Headers) {
  const host = getHeaderValue(headers, ["x-forwarded-host", "host"]);
  if (!host) return null;

  const protocol =
    getHeaderValue(headers, ["x-forwarded-proto"]) ??
    (host.startsWith("localhost") ? "http" : "https");

  return `${protocol}://${host}`;
}

function getPreferredLocale(acceptLanguage: string | null) {
  const value = normalizeTextValue(acceptLanguage);
  if (!value) return null;

  const [firstEntry] = value.split(",");
  const [locale] = firstEntry.split(";");
  return normalizeTextValue(locale);
}

const SEARCH_HOSTS = [
  "google.com",
  "bing.com",
  "duckduckgo.com",
  "search.yahoo.com",
  "yandex.com",
] as const;

const SOCIAL_HOSTS = [
  "instagram.com",
  "facebook.com",
  "m.facebook.com",
  "l.facebook.com",
  "t.co",
  "twitter.com",
  "x.com",
  "linkedin.com",
  "youtube.com",
  "tiktok.com",
  "pinterest.com",
] as const;

function hostnameMatches(hostname: string, targets: readonly string[]) {
  return targets.some(
    (target) => hostname === target || hostname.endsWith(`.${target}`),
  );
}

function classifySource(referrer: string | null, requestOrigin: string | null) {
  if (!referrer) {
    return "direct";
  }

  try {
    const referrerUrl = new URL(referrer);

    if (requestOrigin && referrerUrl.origin === requestOrigin) {
      return "internal";
    }

    const hostname = referrerUrl.hostname.replace(/^www\./, "").toLowerCase();

    if (hostnameMatches(hostname, SEARCH_HOSTS)) {
      return "search";
    }

    if (hostnameMatches(hostname, SOCIAL_HOSTS)) {
      return "social";
    }

    return "referral";
  } catch {
    return "unknown";
  }
}

export function buildOwnerEventContext(input: {
  headers: Headers;
  referrer?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  utmTerm?: string | null;
}) {
  const requestOrigin = getRequestOrigin(input.headers);
  const referrer = normalizeTextValue(input.referrer);

  return {
    countryCode: normalizeCountryCode(
      getHeaderValue(input.headers, ["x-vercel-ip-country", "cf-ipcountry"]),
    ),
    region: getHeaderValue(input.headers, [
      "x-vercel-ip-country-region",
      "x-region",
    ]),
    locale: getPreferredLocale(input.headers.get("accept-language")),
    referrer,
    source: classifySource(referrer, requestOrigin),
    utmSource: normalizeAttributionValue(input.utmSource),
    utmMedium: normalizeAttributionValue(input.utmMedium),
    utmCampaign: normalizeAttributionValue(input.utmCampaign),
    utmContent: normalizeAttributionValue(input.utmContent),
    utmTerm: normalizeAttributionValue(input.utmTerm),
  };
}
