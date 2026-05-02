import Link from "next/link";
import { notFound } from "next/navigation";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getSupplierImportBatchById,
  type OwnerSupplierImportBatchRecord,
  type OwnerSupplierImportRowRecord,
  type SupplierImportRowReviewStatus,
} from "@/lib/owner/supplier-imports";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";
import { ProductCandidateCreateButton } from "@/components/owner/ProductCandidateCreateButton";
import { SupplierImportBulkReviewActions } from "@/components/owner/SupplierImportBulkReviewActions";
import { SupplierImportRowReviewActions } from "@/components/owner/SupplierImportRowReviewActions";

const REVIEW_STATUS_FILTERS = [
  "all",
  "pending",
  "approved",
  "rejected",
  "ignored",
] as const;

const ROW_STATUS_FILTERS = [
  "all",
  "invalid",
  "matched_high",
  "matched_medium",
  "matched_low",
  "manual_review_required",
  "new_product_candidate",
] as const;

const CONFIDENCE_FILTERS = [
  "all",
  "high",
  "medium",
  "low",
  "manual_review_required",
] as const;

const ISSUE_FILTERS = [
  "all",
  "has_issues",
  "missing_sku",
  "missing_scale",
  "low_confidence_match",
  "manual_review_required",
  "competing_match_candidates",
] as const;

type ReviewStatusFilter = (typeof REVIEW_STATUS_FILTERS)[number];
type RowStatusFilter = (typeof ROW_STATUS_FILTERS)[number];
type ConfidenceFilter = (typeof CONFIDENCE_FILTERS)[number];
type IssueFilter = (typeof ISSUE_FILTERS)[number];

type BatchDetailSearchParams = Record<string, string | string[] | undefined>;

interface BatchDetailFilters {
  reviewStatus: ReviewStatusFilter;
  rowStatus: RowStatusFilter;
  confidence: ConfidenceFilter;
  issue: IssueFilter;
  search: string;
}

const REVIEW_STATUS_OPTIONS = [
  ["all", "All"],
  ["pending", "Pending"],
  ["approved", "Approved"],
  ["rejected", "Rejected"],
  ["ignored", "Ignored"],
] as const satisfies readonly [ReviewStatusFilter, string][];

const ROW_STATUS_OPTIONS = [
  ["all", "All"],
  ["invalid", "Invalid"],
  ["matched_high", "Matched high"],
  ["matched_medium", "Matched medium"],
  ["matched_low", "Matched low"],
  ["manual_review_required", "Manual review required"],
  ["new_product_candidate", "New product candidate"],
] as const satisfies readonly [RowStatusFilter, string][];

const CONFIDENCE_OPTIONS = [
  ["all", "All"],
  ["high", "High"],
  ["medium", "Medium"],
  ["low", "Low"],
  ["manual_review_required", "Manual review required"],
] as const satisfies readonly [ConfidenceFilter, string][];

const ISSUE_OPTIONS = [
  ["all", "All"],
  ["has_issues", "Has issues"],
  ["missing_sku", "Missing SKU"],
  ["missing_scale", "Missing scale"],
  ["low_confidence_match", "Low confidence"],
  ["manual_review_required", "Manual review required"],
  ["competing_match_candidates", "Competing candidates"],
] as const satisfies readonly [IssueFilter, string][];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getSearchParam(params: BatchDetailSearchParams, key: string) {
  const value = params[key];
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function getOptionValue<T extends readonly string[]>(
  params: BatchDetailSearchParams,
  key: string,
  allowedValues: T,
): T[number] {
  const value = getSearchParam(params, key);
  return allowedValues.some((allowedValue) => allowedValue === value)
    ? (value as T[number])
    : allowedValues[0];
}

function getFilters(params: BatchDetailSearchParams): BatchDetailFilters {
  return {
    reviewStatus: getOptionValue(
      params,
      "reviewStatus",
      REVIEW_STATUS_FILTERS,
    ),
    rowStatus: getOptionValue(params, "rowStatus", ROW_STATUS_FILTERS),
    confidence: getOptionValue(params, "confidence", CONFIDENCE_FILTERS),
    issue: getOptionValue(params, "issue", ISSUE_FILTERS),
    search: getSearchParam(params, "search").trim(),
  };
}

function hasActiveFilters(filters: BatchDetailFilters) {
  return (
    filters.reviewStatus !== "all" ||
    filters.rowStatus !== "all" ||
    filters.confidence !== "all" ||
    filters.issue !== "all" ||
    filters.search.length > 0
  );
}

function getText(record: unknown, key: string) {
  if (!isRecord(record)) return null;

  const value = record[key];
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed ? trimmed : null;
  }

  if (typeof value === "number") return String(value);

  return null;
}

function getRecord(record: unknown, key: string) {
  if (!isRecord(record)) return null;
  const value = record[key];
  return isRecord(value) ? value : null;
}

function getArrayLength(value: unknown) {
  return Array.isArray(value) ? value.length : 0;
}

function getJsonPreview(value: unknown) {
  return JSON.stringify(value ?? null, null, 2);
}

function getRawRowText(row: OwnerSupplierImportRowRecord, keys: string[]) {
  if (!isRecord(row.rawRow)) return null;

  for (const key of keys) {
    const directValue = getText(row.rawRow, key);
    if (directValue) return directValue;

    const matchingKey = Object.keys(row.rawRow).find(
      (rowKey) => rowKey.toLowerCase() === key.toLowerCase(),
    );
    if (matchingKey) {
      const value = getText(row.rawRow, matchingKey);
      if (value) return value;
    }
  }

  return null;
}

function getRowTitle(row: OwnerSupplierImportRowRecord) {
  return (
    getText(row.importedProduct, "title") ??
    getText(row.normalizedProduct, "title") ??
    getRawRowText(row, ["title", "name", "productName", "naziv"]) ??
    "Bez naslova"
  );
}

function getRowSku(row: OwnerSupplierImportRowRecord) {
  return (
    getText(row.importedProduct, "sku") ??
    getText(row.importedProduct, "originalSku") ??
    getText(row.normalizedProduct, "originalSku") ??
    getText(row.normalizedProduct, "normalizedSku") ??
    getRawRowText(row, ["sku", "originalSku", "code", "sifra"]) ??
    "N/A"
  );
}

function getMatchConfidence(row: OwnerSupplierImportRowRecord) {
  return getText(row.match, "confidence") ?? "N/A";
}

function getBestMatchTitle(row: OwnerSupplierImportRowRecord) {
  return getBestMatchTitleValue(row) ?? "Nema match-a";
}

function getBestMatchTitleValue(row: OwnerSupplierImportRowRecord) {
  const catalogProduct = getRecord(row.match, "catalogProduct");

  return (
    getText(catalogProduct, "title") ??
    getText(catalogProduct, "name")
  );
}

function getVehicleBrand(row: OwnerSupplierImportRowRecord) {
  const catalogProduct = getRecord(row.match, "catalogProduct");

  return (
    getText(row.normalizedProduct, "vehicleBrand") ??
    getText(row.importedProduct, "vehicleBrand") ??
    getText(catalogProduct, "vehicleBrand") ??
    getRawRowText(row, ["vehicleBrand", "vehicle_brand", "brand", "marka"])
  );
}

function getVehicleModel(row: OwnerSupplierImportRowRecord) {
  const catalogProduct = getRecord(row.match, "catalogProduct");

  return (
    getText(row.normalizedProduct, "vehicleModel") ??
    getText(row.importedProduct, "vehicleModel") ??
    getText(catalogProduct, "vehicleModel") ??
    getRawRowText(row, ["vehicleModel", "vehicle_model", "model"])
  );
}

function getRowIssueCodes(row: OwnerSupplierImportRowRecord) {
  if (!Array.isArray(row.issues)) return [];

  return row.issues
    .map((issue) => getText(issue, "code"))
    .filter((code): code is string => Boolean(code));
}

function normalizeForSearch(value: string) {
  return value.trim().toLowerCase();
}

function rowMatchesSearch(row: OwnerSupplierImportRowRecord, search: string) {
  if (!search) return true;

  const needle = normalizeForSearch(search);
  const searchableText = [
    getRowTitle(row),
    getRowSku(row),
    getVehicleBrand(row),
    getVehicleModel(row),
    getBestMatchTitleValue(row),
  ]
    .filter(Boolean)
    .join(" ");

  return normalizeForSearch(searchableText).includes(needle);
}

function rowMatchesIssue(row: OwnerSupplierImportRowRecord, issue: IssueFilter) {
  if (issue === "all") return true;

  const issueCodes = getRowIssueCodes(row);
  if (issue === "has_issues") return issueCodes.length > 0;

  return issueCodes.some((issueCode) => issueCode === issue);
}

function filterRows(
  rows: readonly OwnerSupplierImportRowRecord[],
  filters: BatchDetailFilters,
) {
  return rows.filter((row) => {
    if (
      filters.reviewStatus !== "all" &&
      row.reviewStatus !== (filters.reviewStatus as SupplierImportRowReviewStatus)
    ) {
      return false;
    }

    if (filters.rowStatus !== "all" && row.status !== filters.rowStatus) {
      return false;
    }

    if (
      filters.confidence !== "all" &&
      getMatchConfidence(row) !== filters.confidence
    ) {
      return false;
    }

    return rowMatchesIssue(row, filters.issue) &&
      rowMatchesSearch(row, filters.search);
  });
}

function getRowIssues(row: OwnerSupplierImportRowRecord) {
  if (!Array.isArray(row.issues)) return [];

  return row.issues
    .map((issue) => {
      if (!isRecord(issue)) return null;

      const message = getText(issue, "message");
      const code = getText(issue, "code");
      const severity = getText(issue, "severity");

      if (message && severity) return `${severity}: ${message}`;
      if (message) return message;
      return code;
    })
    .filter((issue): issue is string => Boolean(issue));
}

function SummaryItem({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-[3px] border border-ivory/10 bg-carbon p-4">
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
        {label}
      </dt>
      <dd className="mt-3 break-words font-serif text-[15px] leading-[1.56] text-ivory/76">
        {value}
      </dd>
    </div>
  );
}

function SummaryGrid({ batch }: { batch: OwnerSupplierImportBatchRecord }) {
  return (
    <dl className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <SummaryItem label="Batch ID" value={batch.id} />
      <SummaryItem label="Created" value={formatOwnerDate(batch.createdAt)} />
      <SummaryItem label="Supplier" value={batch.supplierName} />
      <SummaryItem label="Source" value={batch.sourceName} />
      <SummaryItem
        label="Review progress"
        value={`${batch.reviewProgressPercent}%`}
      />
      <SummaryItem label="Pending review" value={batch.pendingReviewRows} />
      <SummaryItem label="Approved review" value={batch.approvedReviewRows} />
      <SummaryItem label="Rejected review" value={batch.rejectedReviewRows} />
      <SummaryItem label="Ignored review" value={batch.ignoredReviewRows} />
      <SummaryItem
        label="Reviewed rows"
        value={`${batch.reviewedRows}/${batch.reviewTotalRows}`}
      />
      <SummaryItem label="Total rows" value={batch.totalRows} />
      <SummaryItem label="Normalized rows" value={batch.normalizedRows} />
      <SummaryItem label="Invalid rows" value={batch.invalidRows} />
      <SummaryItem label="High confidence" value={batch.highConfidenceMatches} />
      <SummaryItem
        label="Medium confidence"
        value={batch.mediumConfidenceMatches}
      />
      <SummaryItem label="Low confidence" value={batch.lowConfidenceMatches} />
      <SummaryItem
        label="Manual review"
        value={batch.manualReviewRequired}
      />
      <SummaryItem
        label="New candidates"
        value={batch.newProductCandidates}
      />
    </dl>
  );
}

function JsonDetails({ title, value }: { title: string; value: unknown }) {
  return (
    <details className="rounded-[3px] border border-ivory/10 bg-carbon-soft/70">
      <summary className="cursor-pointer px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/50">
        {title}
      </summary>
      <pre className="max-h-72 overflow-auto border-t border-ivory/10 px-3 py-3 font-mono text-[12px] leading-[1.55] text-ivory/72">
        {getJsonPreview(value)}
      </pre>
    </details>
  );
}

function RowIssues({ issues }: { issues: string[] }) {
  if (issues.length === 0) {
    return <span className="text-ivory/42">Nema issue-a</span>;
  }

  return (
    <span className="block space-y-1">
      {issues.map((issue, index) => (
        <span key={`${issue}-${index}`} className="block text-ivory/72">
          {issue}
        </span>
      ))}
    </span>
  );
}

function RowReview({ row }: { row: OwnerSupplierImportRowRecord }) {
  return (
    <div className="space-y-3">
      <div>
        <p className="font-serif text-[15px] leading-[1.5] text-ivory/82">
          {row.reviewStatus}
        </p>
        {row.reviewedAt ? (
          <p className="mt-1 font-serif text-[13px] leading-[1.45] text-ivory/54">
            {formatOwnerDate(row.reviewedAt)}
          </p>
        ) : null}
        {row.reviewedBy ? (
          <p className="mt-1 font-mono text-[11px] leading-[1.45] text-ivory/42">
            {row.reviewedBy}
          </p>
        ) : null}
      </div>

      {row.reviewNote ? (
        <p className="rounded-[3px] border border-ivory/10 bg-carbon-soft/70 p-3 font-serif text-[13px] leading-[1.45] text-ivory/64">
          {row.reviewNote}
        </p>
      ) : null}

      <SupplierImportRowReviewActions
        rowId={row.id}
        currentStatus={row.reviewStatus}
        reviewNote={row.reviewNote}
      />

      {row.reviewStatus === "approved" ? (
        <ProductCandidateCreateButton
          rowId={row.id}
          candidateId={row.productCandidateId}
          candidateStatus={row.productCandidateStatus}
        />
      ) : null}
    </div>
  );
}

function FilterSelect<T extends string>({
  label,
  name,
  value,
  options,
}: {
  label: string;
  name: string;
  value: T;
  options: readonly [T, string][];
}) {
  return (
    <label>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
        {label}
      </span>
      <select
        name={name}
        defaultValue={value}
        className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] focus:border-ivory/30"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}

function ImportRowFilters({
  batchId,
  filters,
  visibleRows,
  totalRows,
}: {
  batchId: string;
  filters: BatchDetailFilters;
  visibleRows: number;
  totalRows: number;
}) {
  return (
    <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
      <form
        action={`/owner/dobavljaci/importi/${batchId}`}
        className="space-y-5"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          <FilterSelect
            label="Review status"
            name="reviewStatus"
            value={filters.reviewStatus}
            options={REVIEW_STATUS_OPTIONS}
          />
          <FilterSelect
            label="Row status"
            name="rowStatus"
            value={filters.rowStatus}
            options={ROW_STATUS_OPTIONS}
          />
          <FilterSelect
            label="Confidence"
            name="confidence"
            value={filters.confidence}
            options={CONFIDENCE_OPTIONS}
          />
          <FilterSelect
            label="Issue"
            name="issue"
            value={filters.issue}
            options={ISSUE_OPTIONS}
          />
          <label>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
              Search
            </span>
            <input
              name="search"
              defaultValue={filters.search}
              placeholder="title, SKU, brand, model"
              className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory outline-none transition-colors duration-[120ms] placeholder:text-ivory/34 focus:border-ivory/30"
            />
          </label>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-[15px] leading-[1.56] text-ivory/64">
            Prikazano {visibleRows} od {totalRows} redova.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-ivory px-4 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0]"
            >
              <span className="caption text-[11px] tracking-[0.2em]">
                Filter
              </span>
            </button>
            <Link
              href={`/owner/dobavljaci/importi/${batchId}`}
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-ivory/14 px-4 text-ivory transition-[transform,background-color,border-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:border-ivory/26 hover:bg-ivory/[0.04]"
            >
              <span className="caption text-[11px] tracking-[0.2em]">
                Clear
              </span>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

function ImportRowsTable({
  rows,
  totalRows,
}: {
  rows: OwnerSupplierImportRowRecord[];
  totalRows: number;
}) {
  if (rows.length === 0) {
    return (
      <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
        {totalRows === 0
          ? "Ovaj batch nema sačuvane row zapise."
          : "Nema redova za izabrane filtere."}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-separate border-spacing-0">
        <thead>
          <tr className="text-left">
            <th className="border-b border-ivory/10 px-0 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Row
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Title
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              SKU
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Status
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Confidence
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Best match
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Issues
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Review
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Changes
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="align-top">
              <td className="border-b border-ivory/10 px-0 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                {row.rowIndex}
              </td>
              <td className="min-w-[220px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                {getRowTitle(row)}
              </td>
              <td className="border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/62">
                {getRowSku(row)}
              </td>
              <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                {row.status}
              </td>
              <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                {getMatchConfidence(row)}
              </td>
              <td className="min-w-[220px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                {getBestMatchTitle(row)}
              </td>
              <td className="min-w-[260px] border-b border-ivory/10 px-4 py-4 font-serif text-[14px] leading-[1.45]">
                <RowIssues issues={getRowIssues(row)} />
              </td>
              <td className="min-w-[320px] border-b border-ivory/10 px-4 py-4">
                <RowReview row={row} />
              </td>
              <td className="min-w-[320px] border-b border-ivory/10 px-4 py-4">
                <p className="mb-3 font-serif text-[15px] leading-[1.5] text-ivory/72">
                  {getArrayLength(row.changes)}
                </p>
                <div className="space-y-2">
                  <JsonDetails title="Raw row JSON" value={row.rawRow} />
                  <JsonDetails
                    title="Normalized product JSON"
                    value={row.normalizedProduct}
                  />
                  <JsonDetails title="Match JSON" value={row.match} />
                  <JsonDetails title="Changes JSON" value={row.changes} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function OwnerSupplierImportBatchDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<BatchDetailSearchParams>;
}) {
  const { id } = await params;
  const filters = getFilters(await searchParams);
  const databaseReady = hasOwnerDatabase();

  if (!databaseReady) {
    return (
      <OwnerShell
        title="Supplier import batch"
        description="Read-only pregled jednog sačuvanog supplier import batch-a."
        pathname="/owner/dobavljaci/importi"
      >
        <OwnerConfigNotice />
      </OwnerShell>
    );
  }

  const detail = await getSupplierImportBatchById(id);
  if (!detail) notFound();
  const filteredRows = filterRows(detail.rows, filters);

  return (
    <OwnerShell
      title={`Import batch · ${detail.batch.supplierName}`}
      description="Sačuvani preview rezultat prikazan za ručni pregled. Ovaj ekran ne menja katalog, cene, stock, statuse ili supplier podatke."
      pathname="/owner/dobavljaci/importi"
    >
      <div className="space-y-6">
        <Link
          href="/owner/dobavljaci/importi"
          className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
        >
          Nazad na importe
        </Link>

        <OwnerSection
          title="Batch summary"
          body="Ovo su snapshot podaci sačuvani u `supplier_import_batches`; služe samo za pregled pre budućeg admin review workflow-a."
        >
          <SummaryGrid batch={detail.batch} />
        </OwnerSection>

        <OwnerSection
          title="Sačuvani redovi"
          body="Redovi su učitani iz `supplier_import_rows`, sortirani po `row_index`, sa originalnim JSON snapshotima iz preview rezultata."
        >
          <div className="space-y-5">
            <ImportRowFilters
              batchId={id}
              filters={filters}
              visibleRows={filteredRows.length}
              totalRows={detail.rows.length}
            />
            <SupplierImportBulkReviewActions
              hasActiveFilters={hasActiveFilters(filters)}
              rowIds={filteredRows.map((row) => row.id)}
            />
            <ImportRowsTable rows={filteredRows} totalRows={detail.rows.length} />
          </div>
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}
