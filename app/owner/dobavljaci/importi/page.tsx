import Link from "next/link";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getSupplierImportBatches,
  type OwnerSupplierImportBatchRecord,
} from "@/lib/owner/supplier-imports";
import {
  OwnerConfigNotice,
  OwnerMetricCard,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";

function sumBatches(
  batches: OwnerSupplierImportBatchRecord[],
  key: keyof Pick<
    OwnerSupplierImportBatchRecord,
    | "totalRows"
    | "invalidRows"
    | "manualReviewRequired"
    | "newProductCandidates"
  >,
) {
  return batches.reduce((total, batch) => total + batch[key], 0);
}

function BatchCount({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <span className="block whitespace-nowrap">
      <span className="text-ivory/44">{label}: </span>
      <span className="text-ivory/78">{value}</span>
    </span>
  );
}

export default async function OwnerSupplierImportBatchesPage() {
  const batches = await getSupplierImportBatches();
  const databaseReady = hasOwnerDatabase();

  return (
    <OwnerShell
      title="Supplier import batches"
      description="Sačuvani preview rezultati iz supplier import workflow-a. Ovaj ekran je samo pregled za kasniji review; nema approve/reject akcija i nema izmene kataloga."
      pathname="/owner/dobavljaci/importi"
    >
      <div className="space-y-6">
        {!databaseReady && <OwnerConfigNotice />}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <OwnerMetricCard
            label="Sačuvani batch-evi"
            value={batches.length}
            helper="Preview rezultati koji su upisani u owner bazu radi kasnijeg pregleda."
          />
          <OwnerMetricCard
            label="Ukupno redova"
            value={sumBatches(batches, "totalRows")}
            helper="Svi supplier redovi sačuvani kroz import preview batch-eve."
          />
          <OwnerMetricCard
            label="Manual review"
            value={sumBatches(batches, "manualReviewRequired")}
            helper="Redovi koje matching sloj nije smeo da tretira kao siguran match."
          />
          <OwnerMetricCard
            label="Novi kandidati"
            value={sumBatches(batches, "newProductCandidates")}
            helper="Redovi koji trenutno izgledaju kao potencijalno novi proizvodi."
          />
        </div>

        <OwnerSection
          title="Sačuvani importi"
          body="Lista čita `supplier_import_batches` iz owner baze i prikazuje samo summary podatke. Detaljni review redova ostaje za narednu fazu."
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-[15px] leading-[1.56] text-ivory/64">
              Za novi test import prvo pokreni preview, pa ga sačuvaj kao review
              batch.
            </p>
            <Link
              href="/owner/dobavljaci/import-preview"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0]"
            >
              <span className="caption text-[12px] tracking-[0.22em]">
                Novi preview
              </span>
            </Link>
          </div>

          {batches.length === 0 ? (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
              <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
                Nema sačuvanih import batch-eva.
              </p>
              <Link
                href="/owner/dobavljaci/import-preview"
                className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
              >
                Otvori import preview
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-0">
                <thead>
                  <tr className="text-left">
                    <th className="border-b border-ivory/10 px-0 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Created
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Supplier
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Rows
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Matches
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Suggestions
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Row review
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Batch ID
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {batches.map((batch) => (
                    <tr key={batch.id}>
                      <td className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {formatOwnerDate(batch.createdAt)}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        {batch.supplierName}
                        <span className="block text-ivory/54">
                          {batch.sourceName}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5]">
                        <BatchCount label="total" value={batch.totalRows} />
                        <BatchCount
                          label="normalized"
                          value={batch.normalizedRows}
                        />
                        <BatchCount label="invalid" value={batch.invalidRows} />
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5]">
                        <BatchCount
                          label="high"
                          value={batch.highConfidenceMatches}
                        />
                        <BatchCount
                          label="medium"
                          value={batch.mediumConfidenceMatches}
                        />
                        <BatchCount
                          label="low"
                          value={batch.lowConfidenceMatches}
                        />
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5]">
                        <BatchCount
                          label="manual"
                          value={batch.manualReviewRequired}
                        />
                        <BatchCount
                          label="new"
                          value={batch.newProductCandidates}
                        />
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5]">
                        <BatchCount
                          label="pending"
                          value={batch.pendingReviewRows}
                        />
                        <BatchCount
                          label="approved"
                          value={batch.approvedReviewRows}
                        />
                        <BatchCount
                          label="rejected"
                          value={batch.rejectedReviewRows}
                        />
                        <BatchCount
                          label="ignored"
                          value={batch.ignoredReviewRows}
                        />
                        <BatchCount
                          label="progress"
                          value={`${batch.reviewProgressPercent}%`}
                        />
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                        {batch.id}
                        {batch.importBatchId ? (
                          <span className="block text-ivory/38">
                            {batch.importBatchId}
                          </span>
                        ) : null}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 text-right">
                        <Link
                          href={`/owner/dobavljaci/importi/${batch.id}`}
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
                        >
                          Detalj
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}
