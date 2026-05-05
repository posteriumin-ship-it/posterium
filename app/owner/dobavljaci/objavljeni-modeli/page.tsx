import Link from "next/link";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getPublishedModelProducts,
  type PublishedModelProductRecord,
  type PublishedModelProductStatus,
} from "@/lib/owner/published-model-products";
import {
  OwnerConfigNotice,
  OwnerMetricCard,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";

function countByStatus(
  overlays: PublishedModelProductRecord[],
  status: PublishedModelProductStatus,
) {
  return overlays.filter((overlay) => overlay.publicStatus === status).length;
}

function displayValue(value: string | number | null) {
  return value === null || value === "" ? "N/A" : value;
}

function PublicStatus({ status }: { status: string }) {
  return (
    <span className="inline-flex rounded-full border border-ivory/14 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/68">
      {status}
    </span>
  );
}

export default async function PublishedModelProductsPage() {
  const overlays = await getPublishedModelProducts();
  const databaseReady = hasOwnerDatabase();

  return (
    <OwnerShell
      title="Objavljeni modeli"
      description="Owner-only public overlay zapisi za buduće /modeli publish faze. Phase 17D.2 čuva podatke u bazi, ali ih još ne izlaže na public stranicama."
      pathname="/owner/dobavljaci/objavljeni-modeli"
    >
      <div className="space-y-6">
        {!databaseReady && <OwnerConfigNotice />}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <OwnerMetricCard
            label="Overlay modeli"
            value={overlays.length}
            helper="Ukupan broj zapisa u `published_model_products`."
          />
          <OwnerMetricCard
            label="Draft overlay"
            value={countByStatus(overlays, "draft_overlay")}
            helper="Sačuvani overlay zapisi koji još nisu public aktivni."
          />
          <OwnerMetricCard
            label="Active"
            value={countByStatus(overlays, "active")}
            helper="Status rezervisan za buduću public read integraciju."
          />
          <OwnerMetricCard
            label="Archived"
            value={countByStatus(overlays, "archived")}
            helper="Overlay zapisi povučeni iz budućeg public toka."
          />
        </div>

        <OwnerSection
          title="Public overlay zapisi"
          body="Lista čita samo `published_model_products`. Nema izmene file-backed kataloga, nema promene public /modeli čitanja i nema live supplier sync ponašanja."
        >
          {overlays.length === 0 ? (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
              <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
                Nema kreiranih public overlay zapisa za modele.
              </p>
              <Link
                href="/owner/dobavljaci/draft-proizvodi"
                className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
              >
                Otvori draft proizvode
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
                      Status
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Product
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Category / slug
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Vehicle
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Scale
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Source draft
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Detail
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {overlays.map((overlay) => (
                    <tr key={overlay.id}>
                      <td className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {formatOwnerDate(overlay.createdAt)}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4">
                        <PublicStatus status={overlay.publicStatus} />
                      </td>
                      <td className="min-w-[260px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        <Link
                          href={`/owner/dobavljaci/objavljeni-modeli/${overlay.id}`}
                          className="transition-colors duration-[120ms] hover:text-ivory"
                        >
                          {displayValue(overlay.title)}
                        </Link>
                        <span className="block font-mono text-[12px] text-ivory/46">
                          SKU: {displayValue(overlay.sku)}
                        </span>
                      </td>
                      <td className="min-w-[240px] border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                        {displayValue(overlay.category)}
                        <span className="block break-all text-ivory/40">
                          {displayValue(overlay.slug)}
                        </span>
                      </td>
                      <td className="min-w-[220px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {displayValue(overlay.vehicleBrand)}
                        <span className="block text-ivory/52">
                          {displayValue(overlay.vehicleModel)}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {displayValue(overlay.scale)}
                      </td>
                      <td className="min-w-[260px] border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                        <Link
                          href={`/owner/dobavljaci/draft-proizvodi/${overlay.sourceDraftId}`}
                          className="break-all transition-colors duration-[120ms] hover:text-ivory"
                        >
                          {overlay.sourceDraftId}
                        </Link>
                        <span className="block break-all text-ivory/40">
                          candidate: {displayValue(overlay.sourceCandidateId)}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4">
                        <Link
                          href={`/owner/dobavljaci/objavljeni-modeli/${overlay.id}`}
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
