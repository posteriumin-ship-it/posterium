import Link from "next/link";
import { getMergedCatalogDiagnosticsReport } from "@/lib/catalog/merged-products";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  OwnerConfigNotice,
  OwnerMetricCard,
  OwnerSection,
  OwnerShell,
} from "@/components/owner/OwnerShell";

function displayValue(value: string | number | null) {
  return value === null || value === "" ? "N/A" : value;
}

function DecisionBadge({ decision }: { decision: string }) {
  const tone =
    decision === "included"
      ? "border-emerald-200/24 bg-emerald-200/[0.08] text-emerald-50/82"
      : decision === "skipped"
        ? "border-amber-200/24 bg-amber-200/[0.08] text-amber-50/82"
        : "border-ivory/14 bg-ivory/[0.03] text-ivory/58";

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${tone}`}
    >
      {decision}
    </span>
  );
}

export default async function CatalogDiagnosticsPage() {
  const report = await getMergedCatalogDiagnosticsReport();
  const databaseReady = hasOwnerDatabase();
  const skippedOverlayCount = report.overlayDecisions.filter(
    (decision) => decision.decision === "skipped",
  ).length;

  return (
    <OwnerShell
      title="Catalog diagnostics"
      description="Owner-only report za budući merged catalog switch. Ovaj ekran pokazuje šta bi se desilo kada bi public /modeli kasnije čitao file-backed proizvode zajedno sa active overlay zapisima."
      pathname="/owner/dobavljaci/catalog-diagnostics"
    >
      <div className="space-y-6">
        {!databaseReady && <OwnerConfigNotice />}

        <div className="rounded-[3px] border border-amber-200/18 bg-amber-200/[0.06] p-5 text-amber-50">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-100/66">
            Owner-only diagnostics
          </p>
          <p className="mt-3 font-serif text-[16px] leading-[1.58] text-amber-50/82">
            Public /modeli i dalje koristi postojeći file-backed catalog. Ovaj
            ekran ne izlaže overlay proizvode javno i ne menja public routes,
            filtere, PDP ili inquiry flow.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <OwnerMetricCard
            label="File-backed"
            value={report.fileBackedProductCount}
            helper="Broj proizvoda iz postojećeg `content/models.ts` kataloga."
          />
          <OwnerMetricCard
            label="Active included"
            value={report.activeOverlayIncludedCount}
            helper="Active overlay zapisi koji bi ušli u merged catalog."
          />
          <OwnerMetricCard
            label="Draft ignored"
            value={report.draftOverlayIgnoredCount}
            helper="Draft overlay zapisi ignorisani u budućem public merge-u."
          />
          <OwnerMetricCard
            label="Archived ignored"
            value={report.archivedOverlayIgnoredCount}
            helper="Archived overlay zapisi ignorisani u budućem public merge-u."
          />
          <OwnerMetricCard
            label="Merged total"
            value={report.mergedProductCount}
            helper="File-backed proizvodi plus uključeni active overlay zapisi."
          />
          <OwnerMetricCard
            label="Slug collisions"
            value={report.skippedSlugCollisionCount}
            helper="Overlay zapisi preskočeni jer file-backed proizvod ima isti category + slug."
          />
          <OwnerMetricCard
            label="Skipped overlays"
            value={skippedOverlayCount}
            helper="Active overlay zapisi preskočeni zbog diagnostics problema."
          />
          <OwnerMetricCard
            label="Query failures"
            value={report.overlayQueryFailed ? "Yes" : "No"}
            helper="Ako DB query padne, merged helper se vraća na file-backed katalog."
          />
        </div>

        <OwnerSection
          title="Overlay decisions"
          body="Tabela prikazuje svaki overlay zapis koji je merged helper razmotrio: da li bi bio uključen, preskočen ili ignorisan i zašto."
        >
          {report.overlayDecisions.length === 0 ? (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
              <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
                Nema overlay zapisa za prikaz ili owner DB nije povezan.
              </p>
              <Link
                href="/owner/dobavljaci/objavljeni-modeli"
                className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
              >
                Otvori objavljene modele
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-0">
                <thead>
                  <tr className="text-left">
                    <th className="border-b border-ivory/10 px-0 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Product
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Category / family
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Public status
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Decision
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Reason
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Source
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {report.overlayDecisions.map((decision) => (
                    <tr key={decision.overlayId}>
                      <td className="min-w-[260px] border-b border-ivory/10 px-0 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        <Link
                          href={`/owner/dobavljaci/objavljeni-modeli/${decision.overlayId}`}
                          className="transition-colors duration-[120ms] hover:text-ivory"
                        >
                          {displayValue(decision.title)}
                        </Link>
                        <span className="block break-all font-mono text-[12px] text-ivory/46">
                          {displayValue(decision.slug)}
                        </span>
                      </td>
                      <td className="min-w-[220px] border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                        {displayValue(decision.category)}
                        <span className="block text-ivory/40">
                          {displayValue(decision.productFamily)}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                        {decision.publicStatus}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4">
                        <DecisionBadge decision={decision.decision} />
                      </td>
                      <td className="min-w-[320px] border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {decision.reason}
                        {decision.diagnosticCode ? (
                          <span className="block font-mono text-[12px] text-ivory/40">
                            {decision.diagnosticCode}
                          </span>
                        ) : null}
                      </td>
                      <td className="min-w-[260px] border-b border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.5] text-ivory/58">
                        <Link
                          href={`/owner/dobavljaci/objavljeni-modeli/${decision.overlayId}`}
                          className="break-all transition-colors duration-[120ms] hover:text-ivory"
                        >
                          {decision.overlayId}
                        </Link>
                        <span className="block break-all text-ivory/40">
                          draft: {decision.sourceDraftId}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </OwnerSection>

        <OwnerSection
          title="Diagnostics"
          body="Raw diagnostics koje vraća merged catalog helper. Ovi podaci služe samo za owner audit pre budućeg public switch-a."
        >
          {report.diagnostics.length === 0 ? (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
              <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
                Nema diagnostics upozorenja.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {report.diagnostics.map((diagnostic, index) => (
                <div
                  key={`${diagnostic.code}:${diagnostic.overlayId ?? index}`}
                  className="rounded-[3px] border border-ivory/10 bg-carbon p-4"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                    {diagnostic.code}
                  </p>
                  <p className="mt-3 font-serif text-[15px] leading-[1.58] text-ivory/76">
                    {diagnostic.message}
                  </p>
                  <p className="mt-3 break-all font-mono text-[12px] leading-[1.5] text-ivory/42">
                    overlay: {displayValue(diagnostic.overlayId)} · draft:{" "}
                    {displayValue(diagnostic.sourceDraftId)} · category:{" "}
                    {displayValue(diagnostic.category)} · slug:{" "}
                    {displayValue(diagnostic.slug)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}
