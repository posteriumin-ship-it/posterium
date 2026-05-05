import Link from "next/link";
import { notFound } from "next/navigation";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getPublishedModelProductById,
  type PublishedModelProductRecord,
} from "@/lib/owner/published-model-products";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";
import { PublishedModelProductStatusActions } from "@/components/owner/PublishedModelProductStatusActions";

function displayValue(value: string | number | null) {
  return value === null || value === "" ? "N/A" : String(value);
}

function displayDate(value: string | null) {
  return value ? formatOwnerDate(value) : "N/A";
}

function JsonDetails({ title, value }: { title: string; value: unknown }) {
  return (
    <details className="rounded-[3px] border border-ivory/10 bg-carbon">
      <summary className="cursor-pointer px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/50">
        {title}
      </summary>
      <pre className="max-h-[520px] overflow-auto border-t border-ivory/10 px-4 py-4 font-mono text-[12px] leading-[1.55] text-ivory/72">
        {JSON.stringify(value ?? null, null, 2)}
      </pre>
    </details>
  );
}

function MetaRow({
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

function SummaryGrid({ overlay }: { overlay: PublishedModelProductRecord }) {
  return (
    <dl className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <MetaRow label="Overlay ID" value={overlay.id} />
      <MetaRow label="Public status" value={overlay.publicStatus} />
      <MetaRow label="Created" value={formatOwnerDate(overlay.createdAt)} />
      <MetaRow label="Updated" value={formatOwnerDate(overlay.updatedAt)} />
      {overlay.publishedAt ? (
        <MetaRow label="Published" value={displayDate(overlay.publishedAt)} />
      ) : null}
      {overlay.archivedAt ? (
        <MetaRow label="Archived" value={displayDate(overlay.archivedAt)} />
      ) : null}
      <MetaRow label="Source draft" value={overlay.sourceDraftId} />
      <MetaRow
        label="Source candidate"
        value={displayValue(overlay.sourceCandidateId)}
      />
      <MetaRow label="Source row" value={displayValue(overlay.sourceRowId)} />
      <MetaRow label="Source batch" value={displayValue(overlay.sourceBatchId)} />
      <MetaRow label="Category" value={displayValue(overlay.category)} />
      <MetaRow label="Target path" value={displayValue(overlay.targetPath)} />
      <MetaRow label="Slug" value={displayValue(overlay.slug)} />
      <MetaRow label="Title" value={displayValue(overlay.title)} />
      <MetaRow label="SKU" value={displayValue(overlay.sku)} />
      <MetaRow
        label="Vehicle"
        value={`${displayValue(overlay.vehicleBrand)} / ${displayValue(
          overlay.vehicleModel,
        )}`}
      />
      <MetaRow label="Scale" value={displayValue(overlay.scale)} />
      <MetaRow label="SEO title" value={displayValue(overlay.seoTitle)} />
      <MetaRow
        label="SEO description"
        value={displayValue(overlay.seoDescription)}
      />
    </dl>
  );
}

export default async function PublishedModelProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const databaseReady = hasOwnerDatabase();

  if (!databaseReady) {
    return (
      <OwnerShell
        title="Objavljeni model"
        description="Owner detail ekran za public overlay model zapis."
        pathname="/owner/dobavljaci/objavljeni-modeli"
      >
        <OwnerConfigNotice />
      </OwnerShell>
    );
  }

  const overlay = await getPublishedModelProductById(id);
  if (!overlay) notFound();

  return (
    <OwnerShell
      title={overlay.title ?? "Objavljeni model"}
      description="Owner-only overlay detail i status management. Ovaj ekran ne menja public /modeli čitanje i ne objavljuje proizvod samostalno."
      pathname="/owner/dobavljaci/objavljeni-modeli"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-4">
          <Link
            href="/owner/dobavljaci/objavljeni-modeli"
            className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
          >
            Nazad na objavljene modele
          </Link>
          <Link
            href={`/owner/dobavljaci/draft-proizvodi/${overlay.sourceDraftId}`}
            className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
          >
            Otvori source draft
          </Link>
          {overlay.sourceCandidateId ? (
            <Link
              href={`/owner/dobavljaci/kandidati/${overlay.sourceCandidateId}`}
              className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
            >
              Otvori source candidate
            </Link>
          ) : null}
          {overlay.sourceBatchId ? (
            <Link
              href={`/owner/dobavljaci/importi/${overlay.sourceBatchId}`}
              className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
            >
              Otvori source batch
            </Link>
          ) : null}
        </div>

        <OwnerSection
          title="Overlay summary"
          body="Sažetak čita jedan zapis iz `published_model_products`. Status može označiti spremnost za budući merge, ali zapis i dalje nije deo public /modeli kataloga."
        >
          <SummaryGrid overlay={overlay} />
        </OwnerSection>

        <OwnerSection
          title="Status management"
          body="Status update menja samo overlay zapis: `public_status`, `updated_at` i `archived_at`. Ne dira file-backed katalog, public routes, listing stranice ili PDP."
        >
          <PublishedModelProductStatusActions overlay={overlay} />
        </OwnerSection>

        <OwnerSection
          title="Validation and payload snapshots"
          body="JSON blokovi služe za audit public overlay payload-a, publish contract rezultata i source snapshot podataka."
        >
          <div className="space-y-4">
            <JsonDetails
              title="Validation issues JSON"
              value={overlay.validationIssues}
            />
            <JsonDetails title="Warnings JSON" value={overlay.warnings} />
            <JsonDetails
              title="Public payload JSON"
              value={overlay.publicPayload}
            />
            <JsonDetails title="Raw proposal JSON" value={overlay.rawProposal} />
            <JsonDetails
              title="Source snapshot JSON"
              value={overlay.sourceSnapshot}
            />
          </div>
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}
