import Link from "next/link";
import { notFound } from "next/navigation";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getSupplierImportBatchById,
  type OwnerSupplierImportBatchRecord,
  type OwnerSupplierImportRowRecord,
} from "@/lib/owner/supplier-imports";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";
import { SupplierImportRowReviewActions } from "@/components/owner/SupplierImportRowReviewActions";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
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
  const catalogProduct = getRecord(row.match, "catalogProduct");

  return (
    getText(catalogProduct, "title") ??
    getText(catalogProduct, "name") ??
    getText(row.match, "catalogProductId") ??
    "Nema match-a"
  );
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
    </div>
  );
}

function ImportRowsTable({ rows }: { rows: OwnerSupplierImportRowRecord[] }) {
  if (rows.length === 0) {
    return (
      <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
        Ovaj batch nema sačuvane row zapise.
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
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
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
          <ImportRowsTable rows={detail.rows} />
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}
