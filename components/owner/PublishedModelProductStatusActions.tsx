"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type {
  PublishedModelProductRecord,
  PublishedModelProductStatus,
} from "@/lib/owner/published-model-products";
import { cn } from "@/lib/utils/cn";

const STATUS_ACTIONS = [
  {
    status: "draft_overlay",
    label: "Mark as draft overlay",
    helper: "Created but not ready for future public merge.",
  },
  {
    status: "active",
    label: "Mark as active",
    helper: "Approved for future public merge, but still not public yet.",
  },
  {
    status: "archived",
    label: "Archive",
    helper: "Hidden from future public merge.",
  },
] as const satisfies readonly {
  status: PublishedModelProductStatus;
  label: string;
  helper: string;
}[];

type OverlayUpdateSuccess = {
  ok: true;
  overlay: PublishedModelProductRecord;
};

type OverlayUpdateFailure = {
  ok: false;
  error: string;
};

type OverlayUpdateResponse = OverlayUpdateSuccess | OverlayUpdateFailure;

export function PublishedModelProductStatusActions({
  overlay,
}: {
  overlay: PublishedModelProductRecord;
}) {
  const router = useRouter();
  const [pendingStatus, setPendingStatus] =
    useState<PublishedModelProductStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function updateStatus(publicStatus: PublishedModelProductStatus) {
    setPendingStatus(publicStatus);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch(
        `/api/owner/published-model-products/${encodeURIComponent(overlay.id)}`,
        {
          method: "PATCH",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ publicStatus }),
        },
      );
      const data = (await response.json()) as OverlayUpdateResponse;

      if (!response.ok || !data.ok) {
        setError(data.ok ? "Status update nije uspeo." : data.error);
        return;
      }

      setSuccessMessage(`Overlay status je promenjen u ${data.overlay.publicStatus}.`);
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Status update request nije uspeo.",
      );
    } finally {
      setPendingStatus(null);
    }
  }

  return (
    <div className="space-y-5">
      <p className="rounded-[3px] border border-amber-200/18 bg-amber-200/[0.06] p-4 font-serif text-[15px] leading-[1.58] text-amber-50/82">
        Changing status here does not make the product public until merged
        public reads are implemented.
      </p>

      <div className="grid gap-3 md:grid-cols-3">
        {STATUS_ACTIONS.map((action) => {
          const active = overlay.publicStatus === action.status;
          const pending = pendingStatus === action.status;

          return (
            <button
              key={action.status}
              type="button"
              onClick={() => updateStatus(action.status)}
              disabled={active || pendingStatus !== null}
              className={cn(
                "rounded-[3px] border p-4 text-left transition-[transform,background-color,border-color,color] duration-[120ms]",
                active
                  ? "border-ivory/28 bg-ivory text-carbon"
                  : "border-ivory/12 bg-carbon text-ivory hover:-translate-y-0.5 hover:border-ivory/24 hover:bg-ivory/[0.04]",
                pendingStatus !== null && !pending ? "opacity-55" : "",
              )}
            >
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em]">
                {pending ? "Updating" : action.label}
              </span>
              <span
                className={cn(
                  "mt-3 block font-serif text-[14px] leading-[1.5]",
                  active ? "text-carbon/70" : "text-ivory/58",
                )}
              >
                {action.helper}
              </span>
            </button>
          );
        })}
      </div>

      {successMessage ? (
        <p className="font-mono text-[12px] leading-[1.5] text-emerald-100/82">
          {successMessage}
        </p>
      ) : null}
      {error ? (
        <p className="font-serif text-[14px] leading-[1.5] text-amber-100">
          {error}
        </p>
      ) : null}
    </div>
  );
}
