import Link from "next/link";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getOwnerProductDrafts,
  type OwnerProductDraftRecord,
  type OwnerProductDraftStatus,
} from "@/lib/owner/product-drafts";
import {
  OwnerConfigNotice,
  OwnerMetricCard,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";

function countByStatus(
  drafts: OwnerProductDraftRecord[],
  status: OwnerProductDraftStatus,
) {
  return drafts.filter((draft) => draft.draftStatus === status).length;
}

function displayValue(value: string | number | null) {
  return value === null || value === "" ? "N/A" : value;
}

function DraftStatus({ status }: { status: string }) {
  return (
    <span className="inline-flex rounded-full border border-ivory/14 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/68">
      {status}
    </span>
  );
}

export default async function OwnerProductDraftsPage() {
  const drafts = await getOwnerProductDrafts();
  const databaseReady = hasOwnerDatabase();

  return (
    <OwnerShell
      title="Draft proizvodi"
      description="Owner-only interni product draft zapisi kreirani iz ready_for_product kandidata. Ovi proizvodi nisu objavljeni i ne čitaju se na public /modeli stranicama."
      pathname="/owner/dobavljaci/draft-proizvodi"
    >
      <div className="space-y-6">
        {!databaseReady && <OwnerConfigNotice />}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <OwnerMetricCard
            label="Draft proizvodi"
            value={drafts.length}
            helper="Ukupan broj zapisa u `owner_product_drafts`."
          />
          <OwnerMetricCard
            label="Draft"
            value={countByStatus(drafts, "draft")}
            helper="Interni proizvodi koji još nisu prošli detaljan review."
          />
          <OwnerMetricCard
            label="Needs review"
            value={countByStatus(drafts, "needs_review")}
            helper="Status rezervisan za Phase 17C draft review workflow."
          />
          <OwnerMetricCard
            label="Ready"
            value={countByStatus(drafts, "ready_for_publish")}
            helper="Nije public publish. Samo budući interni readiness status."
          />
        </div>

        <OwnerSection
          title="Interni draft proizvodi"
          body="Lista čita samo owner draft tabelu. Nema publish akcije, nema izmene public kataloga i nema povezivanja sa live /modeli rutama."
        >
          {drafts.length === 0 ? (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
              <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
                Nema kreiranih internih draft proizvoda.
              </p>
              <Link
                href="/owner/dobavljaci/kandidati"
                className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
              >
                Otvori product kandidate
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
                      Source candidate
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Draft detail
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {drafts.map((draft) => (
                    <tr key={draft.id}>
                      <td className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {formatOwnerDate(draft.createdAt)}
                      </td>
                      <td className="min-w-[260px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        {displayValue(draft.title)}
                        <span className="block font-mono text-[12px] text-ivory/46">
                          SKU: {displayValue(draft.sku)}
                        </span>
                      </td>
                      <td className="min-w-[220px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {displayValue(draft.vehicleBrand)}
                        <span className="block text-ivory/52">
                          {displayValue(draft.vehicleModel)}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {displayValue(draft.scale)}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4">
                        <DraftStatus status={draft.draftStatus} />
                      </td>
                      <td className="min-w-[260px] border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                        {draft.sourceCandidateId ? (
                          <Link
                            href={`/owner/dobavljaci/kandidati/${draft.sourceCandidateId}`}
                            className="break-all transition-colors duration-[120ms] hover:text-ivory"
                          >
                            {draft.sourceCandidateId}
                          </Link>
                        ) : (
                          "N/A"
                        )}
                        <span className="block break-all text-ivory/40">
                          row: {displayValue(draft.sourceRowId)}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4">
                        <Link
                          href={`/owner/dobavljaci/draft-proizvodi?draft=${draft.id}`}
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/38 transition-colors duration-[120ms] hover:text-ivory/62"
                          aria-label={`Draft detail placeholder for ${draft.id}`}
                        >
                          Phase 17C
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
