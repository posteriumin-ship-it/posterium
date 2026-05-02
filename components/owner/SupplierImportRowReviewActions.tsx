"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type SupplierImportRowReviewStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "ignored";

type ReviewApiSuccess = {
  ok: true;
  review: {
    id: string;
    batchId: string;
    reviewStatus: SupplierImportRowReviewStatus;
    reviewedAt: string | null;
    reviewedBy: string | null;
    reviewNote: string | null;
  };
};

type ReviewApiFailure = {
  ok: false;
  error: string;
};

type ReviewApiResponse = ReviewApiSuccess | ReviewApiFailure;

const REVIEW_ACTIONS = [
  { status: "approved", label: "Mark approved" },
  { status: "rejected", label: "Mark rejected" },
  { status: "ignored", label: "Ignore" },
  { status: "pending", label: "Reset pending" },
] as const satisfies readonly {
  status: SupplierImportRowReviewStatus;
  label: string;
}[];

export function SupplierImportRowReviewActions({
  rowId,
  currentStatus,
  reviewNote,
}: {
  rowId: string;
  currentStatus: SupplierImportRowReviewStatus;
  reviewNote: string | null;
}) {
  const router = useRouter();
  const [note, setNote] = useState(reviewNote ?? "");
  const [pendingStatus, setPendingStatus] =
    useState<SupplierImportRowReviewStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function updateReview(status: SupplierImportRowReviewStatus) {
    setError(null);
    setPendingStatus(status);

    try {
      const response = await fetch(
        `/api/owner/supplier-import-rows/${encodeURIComponent(rowId)}/review`,
        {
          method: "PATCH",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status,
            note,
          }),
        },
      );
      const data = (await response.json()) as ReviewApiResponse;

      if (!response.ok || !data.ok) {
        setError(data.ok ? "Review update nije uspeo." : data.error);
        return;
      }

      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Review request nije uspeo.",
      );
    } finally {
      setPendingStatus(null);
    }
  }

  return (
    <div className="space-y-3">
      <label className="block">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/38">
          Review note
        </span>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          rows={3}
          className="mt-2 w-full resize-y rounded-[3px] border border-ivory/12 bg-carbon-soft px-3 py-2 font-serif text-[14px] leading-[1.45] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
        />
      </label>

      <div className="flex flex-wrap gap-2">
        {REVIEW_ACTIONS.map((action) => {
          const active = action.status === currentStatus;
          const pending = pendingStatus === action.status;

          return (
            <button
              key={action.status}
              type="button"
              onClick={() => updateReview(action.status)}
              disabled={Boolean(pendingStatus)}
              className={[
                "inline-flex min-h-8 items-center justify-center rounded-full px-3",
                "font-mono text-[10px] uppercase tracking-[0.14em]",
                "transition-[transform,background-color,border-color,color] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
                "disabled:cursor-not-allowed disabled:opacity-60",
                active
                  ? "bg-ivory text-carbon"
                  : "border border-ivory/14 text-ivory/68 hover:border-ivory/26 hover:bg-ivory/[0.04] hover:text-ivory",
              ].join(" ")}
            >
              {pending ? "Saving..." : action.label}
            </button>
          );
        })}
      </div>

      {error ? (
        <p className="font-serif text-[13px] leading-[1.45] text-amber-100">
          {error}
        </p>
      ) : null}
    </div>
  );
}
