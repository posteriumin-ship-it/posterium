import type { OwnerEventInput } from "@/lib/owner/types";

export function recordClientEvent(
  input: Omit<OwnerEventInput, "route"> & { route?: string },
) {
  if (typeof window === "undefined") return;

  const payload = JSON.stringify({
    ...input,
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
