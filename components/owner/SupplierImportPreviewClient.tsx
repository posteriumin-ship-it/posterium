"use client";

import { useMemo, useState } from "react";
import {
  getSupplierCsvDelimiterLabel,
  parseSupplierCsvRows,
  type SupplierCsvDelimiterOption,
} from "@/lib/suppliers/csv";
import type {
  SupplierImportPreviewResult,
  SupplierImportPreviewRow,
  SupplierImportPreviewSummary,
} from "@/lib/suppliers/import-preview";

type PreviewMode = "json" | "csv";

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

type SaveApiSuccess = {
  ok: true;
  batchId: string;
};

type SaveApiResponse = SaveApiSuccess | ApiFailure;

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

const CSV_DELIMITER_OPTIONS = [
  ["auto", "Auto"],
  ["comma", "Comma"],
  ["semicolon", "Semicolon"],
  ["tab", "Tab"],
] as const satisfies readonly [SupplierCsvDelimiterOption, string][];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function formatCsvCell(value: unknown) {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function getSamplePayload(sampleJson: string) {
  try {
    const payload = JSON.parse(sampleJson);
    return isRecord(payload) ? payload : {};
  } catch {
    return {};
  }
}

function getSampleTextValue(
  payload: Record<string, unknown>,
  key: "supplierName" | "sourceName",
  fallback: string,
) {
  return typeof payload[key] === "string" && payload[key].trim()
    ? payload[key].trim()
    : fallback;
}

function getSampleColumnMappingJson(sampleJson: string) {
  const payload = getSamplePayload(sampleJson);
  return isRecord(payload.columnMapping)
    ? JSON.stringify(payload.columnMapping, null, 2)
    : "";
}

function getSampleCsv(sampleJson: string) {
  const payload = getSamplePayload(sampleJson);
  const rows = Array.isArray(payload.rows) ? payload.rows : [];
  const firstRow = rows.find(isRecord);
  if (!firstRow) return "";

  const headers = Object.keys(firstRow);
  const csvRows = rows
    .filter(isRecord)
    .map((row) => headers.map((header) => formatCsvCell(row[header])).join(","));

  return [headers.map(formatCsvCell).join(","), ...csvRows].join("\n");
}

function parseColumnMappingInput(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return undefined;

  const parsed = JSON.parse(trimmed);
  if (!isRecord(parsed)) {
    throw new Error("Column mapping mora biti JSON objekat.");
  }

  return parsed;
}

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
  const samplePayload = useMemo(() => getSamplePayload(sampleJson), [sampleJson]);
  const [mode, setMode] = useState<PreviewMode>("json");
  const [jsonInput, setJsonInput] = useState(sampleJson);
  const [csvInput, setCsvInput] = useState(() => getSampleCsv(sampleJson));
  const [csvSupplierName, setCsvSupplierName] = useState(() =>
    getSampleTextValue(samplePayload, "supplierName", "Developer Test Supplier"),
  );
  const [csvSourceName, setCsvSourceName] = useState(() =>
    getSampleTextValue(samplePayload, "sourceName", "CSV Paste Preview"),
  );
  const [csvColumnMapping, setCsvColumnMapping] = useState(() =>
    getSampleColumnMappingJson(sampleJson),
  );
  const [csvDelimiter, setCsvDelimiter] =
    useState<SupplierCsvDelimiterOption>("auto");
  const [result, setResult] = useState<ApiSuccess | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedBatchId, setSavedBatchId] = useState<string | null>(null);

  const parsedJsonRowCount = useMemo(() => {
    try {
      const payload = JSON.parse(jsonInput) as { rows?: unknown };
      return Array.isArray(payload.rows) ? payload.rows.length : null;
    } catch {
      return null;
    }
  }, [jsonInput]);

  const parsedCsvInfo = useMemo(() => {
    try {
      const parsedCsv = parseSupplierCsvRows(csvInput, {
        delimiter: csvDelimiter,
      });

      return {
        rowCount: parsedCsv.rows.length,
        delimiter: parsedCsv.delimiter,
      };
    } catch {
      return null;
    }
  }, [csvDelimiter, csvInput]);

  function resetSample() {
    setJsonInput(sampleJson);
    setCsvInput(getSampleCsv(sampleJson));
    setCsvSupplierName(
      getSampleTextValue(samplePayload, "supplierName", "Developer Test Supplier"),
    );
    setCsvSourceName(
      getSampleTextValue(samplePayload, "sourceName", "CSV Paste Preview"),
    );
    setCsvColumnMapping(getSampleColumnMappingJson(sampleJson));
    setCsvDelimiter("auto");
    setError(null);
    setResult(null);
    setSaveError(null);
    setSavedBatchId(null);
  }

  function buildRequestPayload() {
    if (mode === "json") {
      try {
        return JSON.parse(jsonInput);
      } catch {
        throw new Error("JSON nije validan.");
      }
    }

    let columnMapping: Record<string, unknown> | undefined;
    try {
      columnMapping = parseColumnMappingInput(csvColumnMapping);
    } catch (mappingError) {
      throw new Error(
        mappingError instanceof Error
          ? mappingError.message
          : "Column mapping nije validan JSON.",
      );
    }

    try {
      const parsedCsv = parseSupplierCsvRows(csvInput, {
        delimiter: csvDelimiter,
      });

      return {
        supplierName: csvSupplierName.trim() || "CSV paste supplier",
        sourceName: csvSourceName.trim() || "CSV paste preview",
        rows: parsedCsv.rows,
        ...(columnMapping ? { columnMapping } : {}),
      };
    } catch (csvError) {
      throw new Error(
        csvError instanceof Error ? csvError.message : "CSV nije validan.",
      );
    }
  }

  async function runPreview() {
    setError(null);
    setResult(null);
    setSaveError(null);
    setSavedBatchId(null);

    let payload: unknown;
    try {
      payload = buildRequestPayload();
    } catch (buildError) {
      setError(
        buildError instanceof Error
          ? buildError.message
          : "Preview payload nije validan.",
      );
      return;
    }

    setIsSubmitting(true);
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
    } finally {
      setIsSubmitting(false);
    }
  }

  async function saveReviewBatch() {
    if (!result) return;

    setSaveError(null);
    setSavedBatchId(null);
    setIsSaving(true);

    try {
      const response = await fetch("/api/owner/supplier-import-batches", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          supplierName: result.supplierName,
          sourceName: result.sourceName,
          preview: result.preview,
        }),
      });
      const data = (await response.json()) as SaveApiResponse;

      if (!response.ok || !data.ok) {
        setSaveError(data.ok ? "Batch nije sačuvan." : data.error);
        return;
      }

      setSavedBatchId(data.batchId);
    } catch (saveRequestError) {
      setSaveError(
        saveRequestError instanceof Error
          ? saveRequestError.message
          : "Save request nije uspeo.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.96fr)_minmax(360px,0.64fr)]">
        <section className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                Import input
              </p>
              <p className="mt-2 font-serif text-[15px] leading-[1.55] text-ivory/62">
                {mode === "json"
                  ? parsedJsonRowCount === null
                    ? "Rows nisu parsirani."
                    : `${parsedJsonRowCount} rows u JSON editoru.`
                  : parsedCsvInfo === null
                    ? "CSV rows nisu parsirani."
                    : `${parsedCsvInfo.rowCount} rows u CSV editoru.`}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex rounded-full border border-ivory/14 p-1">
                {[
                  ["json", "JSON"],
                  ["csv", "CSV"],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setMode(value as PreviewMode);
                      setError(null);
                      setResult(null);
                    }}
                    className={[
                      "inline-flex min-h-8 items-center rounded-full px-3",
                      "caption text-[11px] tracking-[0.18em]",
                      mode === value
                        ? "bg-ivory text-carbon"
                        : "text-ivory/66 hover:text-ivory",
                    ].join(" ")}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={resetSample}
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-ivory/14 px-4 text-ivory transition-[transform,background-color,border-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/26 hover:bg-ivory/[0.04]"
              >
                <span className="caption text-[11px] tracking-[0.2em]">
                  Vrati sample
                </span>
              </button>
            </div>
          </div>

          {mode === "json" ? (
            <textarea
              value={jsonInput}
              onChange={(event) => setJsonInput(event.target.value)}
              spellCheck={false}
              className="mt-5 h-[520px] w-full resize-y rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-4 font-mono text-[13px] leading-[1.55] text-ivory/82 outline-none transition-colors duration-[120ms] focus:border-ivory/30"
            />
          ) : (
            <div className="mt-5 space-y-5">
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                <label>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                    Supplier name
                  </span>
                  <input
                    value={csvSupplierName}
                    onChange={(event) => setCsvSupplierName(event.target.value)}
                    className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
                  />
                </label>

                <label>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                    Source name
                  </span>
                  <input
                    value={csvSourceName}
                    onChange={(event) => setCsvSourceName(event.target.value)}
                    className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
                  />
                </label>

                <label>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                    Delimiter
                  </span>
                  <select
                    value={csvDelimiter}
                    onChange={(event) =>
                      setCsvDelimiter(
                        event.target.value as SupplierCsvDelimiterOption,
                      )
                    }
                    className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
                  >
                    {CSV_DELIMITER_OPTIONS.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                  Column mapping JSON optional
                </span>
                <textarea
                  value={csvColumnMapping}
                  onChange={(event) => setCsvColumnMapping(event.target.value)}
                  spellCheck={false}
                  className="mt-3 h-40 w-full resize-y rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-4 font-mono text-[13px] leading-[1.55] text-ivory/82 outline-none transition-colors duration-[120ms] focus:border-ivory/30"
                />
              </label>

              <label>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                  CSV rows
                </span>
                <span className="mt-2 block font-serif text-[14px] leading-[1.5] text-ivory/56">
                  {parsedCsvInfo
                    ? `Detected delimiter: ${getSupplierCsvDelimiterLabel(parsedCsvInfo.delimiter)}`
                    : "Detected delimiter: —"}
                </span>
                <textarea
                  value={csvInput}
                  onChange={(event) => setCsvInput(event.target.value)}
                  spellCheck={false}
                  className="mt-3 h-[360px] w-full resize-y rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-4 font-mono text-[13px] leading-[1.55] text-ivory/82 outline-none transition-colors duration-[120ms] focus:border-ivory/30"
                />
              </label>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={runPreview}
              disabled={isSubmitting}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="caption text-[12px] tracking-[0.22em]">
                {isSubmitting ? "Preview..." : "Run preview"}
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

              <div className="mt-5 rounded-[3px] border border-ivory/10 bg-carbon-soft/68 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                  Review batch
                </p>
                <p className="mt-3 font-serif text-[14px] leading-[1.55] text-ivory/64">
                  Save stores this preview snapshot for later review. It does
                  not update catalog products.
                </p>
                <button
                  type="button"
                  onClick={saveReviewBatch}
                  disabled={isSaving || Boolean(savedBatchId)}
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-ivory px-4 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="caption text-[11px] tracking-[0.2em]">
                    {isSaving
                      ? "Saving..."
                      : savedBatchId
                        ? "Saved"
                        : "Save review batch"}
                  </span>
                </button>

                {savedBatchId ? (
                  <p className="mt-3 font-mono text-[12px] leading-[1.5] text-emerald-100/82">
                    Saved batch: {savedBatchId}
                  </p>
                ) : null}

                {saveError ? (
                  <p className="mt-3 font-serif text-[14px] leading-[1.5] text-amber-100">
                    {saveError}
                  </p>
                ) : null}
              </div>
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
