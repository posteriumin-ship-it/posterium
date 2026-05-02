import Link from "next/link";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getProductCandidates,
  type OwnerProductCandidateRecord,
} from "@/lib/owner/product-candidates";
import {
  OwnerConfigNotice,
  OwnerMetricCard,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";

function countByStatus(
  candidates: OwnerProductCandidateRecord[],
  status: OwnerProductCandidateRecord["candidateStatus"],
) {
  return candidates.filter((candidate) => candidate.candidateStatus === status)
    .length;
}

function displayValue(value: string | number | null) {
  return value === null || value === "" ? "N/A" : value;
}

function CandidateStatus({ status }: { status: string }) {
  return (
    <span className="inline-flex rounded-full border border-ivory/14 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/68">
      {status}
    </span>
  );
}

export default async function OwnerProductCandidatesPage() {
  const candidates = await getProductCandidates();
  const databaseReady = hasOwnerDatabase();

  return (
    <OwnerShell
      title="Product candidates"
      description="Interni draft kandidati nastali iz odobrenih supplier import redova. Ovo nije live product CRUD i ne objavljuje proizvode."
      pathname="/owner/dobavljaci/kandidati"
    >
      <div className="space-y-6">
        {!databaseReady && <OwnerConfigNotice />}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <OwnerMetricCard
            label="Kandidati"
            value={candidates.length}
            helper="Ukupan broj draft zapisa u `supplier_product_candidates`."
          />
          <OwnerMetricCard
            label="Draft"
            value={countByStatus(candidates, "draft")}
            helper="Kandidati koji još nisu spremni za product review detalj."
          />
          <OwnerMetricCard
            label="Needs review"
            value={countByStatus(candidates, "needs_review")}
            helper="Rezervisano za narednu fazu detaljnog uređivanja kandidata."
          />
          <OwnerMetricCard
            label="Ready"
            value={countByStatus(candidates, "ready_for_product")}
            helper="Status postoji, ali publishing workflow još nije implementiran."
          />
        </div>

        <OwnerSection
          title="Kandidati"
          body="Lista čita samo draft candidate zapise. Kandidati su snapshot sloj između supplier importa i budućeg ručnog product publishing workflow-a."
        >
          {candidates.length === 0 ? (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
              <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
                Nema sačuvanih product kandidata.
              </p>
              <Link
                href="/owner/dobavljaci/importi"
                className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
              >
                Otvori import batch-eve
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
                      Product
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Vehicle
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Scale
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Status
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Source
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {candidates.map((candidate) => (
                    <tr key={candidate.id}>
                      <td className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {formatOwnerDate(candidate.createdAt)}
                      </td>
                      <td className="min-w-[260px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        {displayValue(candidate.title)}
                        <span className="block font-mono text-[12px] text-ivory/46">
                          SKU: {displayValue(candidate.sku)}
                        </span>
                      </td>
                      <td className="min-w-[220px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {displayValue(candidate.vehicleBrand)}
                        <span className="block text-ivory/52">
                          {displayValue(candidate.vehicleModel)}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {displayValue(candidate.scale)}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4">
                        <CandidateStatus status={candidate.candidateStatus} />
                      </td>
                      <td className="min-w-[260px] border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                        batch: {candidate.sourceBatchId}
                        <span className="block break-all text-ivory/40">
                          row: {candidate.sourceRowId}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 text-right">
                        <Link
                          href={`/owner/dobavljaci/kandidati/${candidate.id}`}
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
