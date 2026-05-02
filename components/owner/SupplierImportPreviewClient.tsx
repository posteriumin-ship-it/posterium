"use client";

import { useMemo, useState, useTransition } from "react";
import type {
  SupplierImportPreviewResult,
  SupplierImportPreviewRow,
  SupplierImportPreviewSummary,
} from "@/lib/suppliers/import-preview";

type ApiSuccess = {
  ok: true;
  supplierName: string;
  sourceName: string;
  preview: SupplierImportPreviewResult;
};

type ApiFailure = {
  ok: false;
  error: string;
};

type ApiResponse = ApiSuccess | ApiFailure;

const SUMMARY_ITEMS = [
  ["totalRows", "Rows"],
  ["normalizedRows", "Normalized"],
  ["invalidRows", "Invalid"],
  ["highConfidenceMatches", "High"],
  ["mediumConfidenceMatches", "Medium"],
  ["lowConfidenceMatches", "Low"],
  ["manualReviewRequired", "Manual"],
  ["newProductCandidates", "New"],
] as const satisfies readonly [keyof SupplierImportPreviewSummary, string][];

function getRowTitle(row: SupplierImportPreviewRow) {
  return (
    row.normalizedProduct?.title ||
    row.importedProduct?.title ||
    row.rawRow.Title ||
    row.rawRow.title ||
    row.rawRow.Name ||
    row.rawRow.name ||
    "—"
  );
}

function getRowSku(row: SupplierImportPreviewRow) {
  return (
    row.normalizedProduct?.originalSku ||
    row.normalizedProduct?.normalizedSku ||
    row.importedProduct?.sku ||
    row.importedProduct?.originalSku ||
    row.rawRow.SKU ||
    row.rawRow.sku ||
    "—"
  );
}

function getBestMatchTitle(row: SupplierImportPreviewRow) {
  return row.match?.catalogProduct?.title ?? "—";
}

function formatStatus(value: string) {
  return value.replace(/_/g, " ");
}

function getIssueText(row: SupplierImportPreviewRow) {
  if (row.issues.length === 0) return "—";

  return row.issues.map((issue) => issue.code).join(", ");
}

export function SupplierImportPreviewClient({
  sampleJson,
}: {
  sampleJson: string;
}) {
  const [jsonInput, setJsonInput] = useState(sampleJson);
  const [result, setResult] = useState<ApiSuccess | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const parsedRowCount = useMemo(() => {
    try {
      const payload = JSON.parse(jsonInput) as { rows?: unknown };
      return Array.isArray(payload.rows) ? payload.rows.length : null;
    } catch {
      return null;
    }
  }, [jsonInput]);

  function runPreview() {
    setError(null);
    setResult(null);

    let payload: unknown;
    try {
      payload = JSON.parse(jsonInput);
    } catch {
      setError("JSON nije validan.");
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch("/api/owner/supplier-import-preview", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
        const data = (await response.json()) as ApiResponse;

        if (!response.ok || !data.ok) {
          setError(data.ok ? "Preview nije uspeo." : data.error);
          return;
        }

        setResult(data);
      } catch (fetchError) {
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Preview request nije uspeo.",
        );
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.96fr)_minmax(360px,0.64fr)]">
        <section className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                JSON payload
              </p>
              <p className="mt-2 font-serif text-[15px] leading-[1.55] text-ivory/62">
                {parsedRowCount === null
                  ? "Rows nisu parsirani."
                  : `${parsedRowCount} rows u editoru.`}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setJsonInput(sampleJson);
                setError(null);
                setResult(null);
              }}
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-ivory/14 px-4 text-ivory transition-[transform,background-color,border-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/26 hover:bg-ivory/[0.04]"
            >
              <span className="caption text-[11px] tracking-[0.2em]">
                Vrati sample
              </span>
            </button>
          </div>

          <textarea
            value={jsonInput}
            onChange={(event) => setJsonInput(event.target.value)}
            spellCheck={false}
            className="mt-5 h-[520px] w-full resize-y rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-4 font-mono text-[13px] leading-[1.55] text-ivory/82 outline-none transition-colors duration-[120ms] focus:border-ivory/30"
          />

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={runPreview}
              disabled={isPending}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="caption text-[12px] tracking-[0.22em]">
                {isPending ? "Preview..." : "Run preview"}
              </span>
            </button>

            {error ? (
              <p className="font-serif text-[15px] leading-[1.5] text-amber-100">
                {error}
              </p>
            ) : null}
          </div>
        </section>

        <section className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
            Preview summary
          </p>

          {result ? (
            <>
              <p className="mt-3 font-serif text-[20px] leading-[1.2] text-ivory">
                {result.supplierName}
              </p>
              <p className="mt-2 font-serif text-[14px] leading-[1.5] text-ivory/56">
                {result.sourceName}
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3">
                {SUMMARY_ITEMS.map(([key, label]) => (
                  <div
                    key={key}
                    className="rounded-[3px] border border-ivory/10 bg-carbon-soft/68 p-4"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/38">
                      {label}
                    </dt>
                    <dd className="mt-3 font-serif text-[28px] leading-none text-ivory">
                      {result.preview.summary[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="mt-4 font-serif text-[16px] leading-[1.58] text-ivory/64">
              Pokreni preview da vidiš match summary i row-level signal.
            </p>
          )}
        </section>
      </div>

      {result ? (
        <section className="rounded-[3px] border border-ivory/10 bg-carbon-soft/88 p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                Row preview
              </p>
              <h2 className="mt-3 font-serif text-[30px] leading-[1.08] text-ivory">
                Import rezultat
              </h2>
            </div>
            <p className="font-serif text-[15px] leading-[1.5] text-ivory/58">
              {result.preview.rows.length} rows
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-[980px] border-separate border-spacing-0">
              <thead>
                <tr className="text-left">
                  {[
                    "#",
                    "Title",
                    "SKU",
                    "Status",
                    "Confidence",
                    "Best match",
                    "Issues",
                  ].map((header, index) => (
                    <th
                      key={header}
                      className={[
                        "border-b border-ivory/10 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40",
                        index === 0 ? "px-0" : "px-4",
                      ].join(" ")}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.preview.rows.map((row) => (
                  <tr key={`${row.rowIndex}-${getRowTitle(row)}`}>
                    <td className="border-b border-ivory/10 px-0 py-4 font-mono text-[13px] text-ivory/58">
                      {row.rowIndex + 1}
                    </td>
                    <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                      {getRowTitle(row)}
                    </td>
                    <td className="border-b border-ivory/10 px-4 py-4 font-mono text-[13px] text-ivory/62">
                      {getRowSku(row)}
                    </td>
                    <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] text-ivory/72">
                      {formatStatus(row.status)}
                    </td>
                    <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] text-ivory/72">
                      {row.match ? formatStatus(row.match.confidence) : "—"}
                    </td>
                    <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                      {getBestMatchTitle(row)}
                    </td>
                    <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[14px] leading-[1.5] text-ivory/62">
                      {getIssueText(row)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </div>
  );
}
