"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const MAX_BULK_REVIEW_ROWS = 500;

type SupplierImportRowReviewStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "ignored";

type BulkReviewApiSuccess = {
  ok: true;
  requestedCount: number;
  updatedCount: number;
  status: SupplierImportRowReviewStatus;
};

type BulkReviewApiFailure = {
  ok: false;
  error: string;
};

type BulkReviewApiResponse = BulkReviewApiSuccess | BulkReviewApiFailure;

const BULK_REVIEW_ACTIONS = [
  { status: "ignored", label: "Mark filtered as ignored" },
  { status: "rejected", label: "Mark filtered as rejected" },
  { status: "pending", label: "Reset filtered to pending" },
  { status: "approved", label: "Mark filtered as approved" },
] as const satisfies readonly {
  status: SupplierImportRowReviewStatus;
  label: string;
}[];

export function SupplierImportBulkReviewActions({
  hasActiveFilters,
  rowIds,
}: {
  hasActiveFilters: boolean;
  rowIds: readonly string[];
}) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [pendingStatus, setPendingStatus] =
    useState<SupplierImportRowReviewStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const uniqueRowIds = Array.from(new Set(rowIds));
  const filteredCount = uniqueRowIds.length;
  const tooManyRows = filteredCount > MAX_BULK_REVIEW_ROWS;
  const canSubmit =
    hasActiveFilters &&
    filteredCount > 0 &&
    !tooManyRows &&
    pendingStatus === null;

  async function updateFilteredRows(status: SupplierImportRowReviewStatus) {
    setError(null);
    setSuccessMessage(null);

    if (!canSubmit) return;

    const confirmed = window.confirm(
      [
        `Apply ${status} review status to ${filteredCount} filtered rows?`,
        "This only updates saved import row review status.",
        "It does not create, publish, price, stock, or update products.",
      ].join("\n"),
    );

    if (!confirmed) return;

    setPendingStatus(status);

    try {
      const response = await fetch(
        "/api/owner/supplier-import-rows/bulk-review",
        {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            rowIds: uniqueRowIds,
            status,
            note,
          }),
        },
      );
      const data = (await response.json()) as BulkReviewApiResponse;

      if (!response.ok || !data.ok) {
        setError(data.ok ? "Bulk review update nije uspeo." : data.error);
        return;
      }

      setSuccessMessage(
        `Updated ${data.updatedCount} of ${data.requestedCount} filtered rows.`,
      );
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Bulk review request nije uspeo.",
      );
    } finally {
      setPendingStatus(null);
    }
  }

  return (
    <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div className="max-w-[58ch]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Bulk row review
          </p>
          <p className="mt-3 font-serif text-[15px] leading-[1.58] text-ivory/66">
            Apply to {filteredCount} filtered rows. Approval here only marks
            review status; it does not apply product changes.
          </p>
          {!hasActiveFilters ? (
            <p className="mt-3 font-serif text-[14px] leading-[1.5] text-amber-100">
              Choose a filter or search before applying a bulk action.
            </p>
          ) : null}
          {tooManyRows ? (
            <p className="mt-3 font-serif text-[14px] leading-[1.5] text-amber-100">
              Bulk review is limited to {MAX_BULK_REVIEW_ROWS} rows. Narrow the
              filters before applying a bulk action.
            </p>
          ) : null}
        </div>

        <label className="w-full xl:max-w-[360px]">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Bulk note optional
          </span>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            className="mt-3 w-full resize-y rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[14px] leading-[1.45] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          />
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {BULK_REVIEW_ACTIONS.map((action) => {
          const pending = pendingStatus === action.status;

          return (
            <button
              key={action.status}
              type="button"
              onClick={() => updateFilteredRows(action.status)}
              disabled={!canSubmit}
              className={[
                "inline-flex min-h-9 items-center justify-center rounded-full px-3",
                "font-mono text-[10px] uppercase tracking-[0.14em]",
                "transition-[transform,background-color,border-color,color] duration-[var(--duration-short)]",
                "[transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5",
                "disabled:cursor-not-allowed disabled:opacity-60",
                action.status === "approved"
                  ? "border border-ivory/18 text-ivory/76 hover:border-ivory/30 hover:bg-ivory/[0.04] hover:text-ivory"
                  : "bg-ivory text-carbon hover:bg-[#e7dcc0]",
              ].join(" ")}
            >
              {pending ? "Saving..." : action.label}
            </button>
          );
        })}
      </div>

      {successMessage ? (
        <p className="mt-4 font-mono text-[12px] leading-[1.5] text-emerald-100/82">
          {successMessage}
        </p>
      ) : null}

      {error ? (
        <p className="mt-4 font-serif text-[14px] leading-[1.5] text-amber-100">
          {error}
        </p>
      ) : null}
    </div>
  );
}
