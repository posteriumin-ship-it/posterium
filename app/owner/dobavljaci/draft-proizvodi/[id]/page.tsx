import Link from "next/link";
import { notFound } from "next/navigation";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getOwnerProductDraftById,
  type OwnerProductDraftRecord,
} from "@/lib/owner/product-drafts";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";
import { ProductDraftEditForm } from "@/components/owner/ProductDraftEditForm";

function displayValue(value: string | number | null) {
  return value === null || value === "" ? "N/A" : String(value);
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

function SummaryGrid({ draft }: { draft: OwnerProductDraftRecord }) {
  return (
    <dl className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <MetaRow label="Draft ID" value={draft.id} />
      <MetaRow label="Draft status" value={draft.draftStatus} />
      <MetaRow label="Created" value={formatOwnerDate(draft.createdAt)} />
      <MetaRow label="Updated" value={formatOwnerDate(draft.updatedAt)} />
      <MetaRow
        label="Source candidate"
        value={displayValue(draft.sourceCandidateId)}
      />
      <MetaRow label="Source row" value={displayValue(draft.sourceRowId)} />
      <MetaRow label="Source batch" value={displayValue(draft.sourceBatchId)} />
      <MetaRow label="Slug" value={displayValue(draft.slug)} />
      <MetaRow label="Title" value={displayValue(draft.title)} />
      <MetaRow label="SKU" value={displayValue(draft.sku)} />
      <MetaRow
        label="Vehicle"
        value={`${displayValue(draft.vehicleBrand)} / ${displayValue(
          draft.vehicleModel,
        )}`}
      />
      <MetaRow label="Scale" value={displayValue(draft.scale)} />
    </dl>
  );
}

export default async function OwnerProductDraftDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const databaseReady = hasOwnerDatabase();

  if (!databaseReady) {
    return (
      <OwnerShell
        title="Draft product"
        description="Owner detail/edit ekran za interni owner-only product draft zapis."
        pathname="/owner/dobavljaci/draft-proizvodi"
      >
        <OwnerConfigNotice />
      </OwnerShell>
    );
  }

  const draft = await getOwnerProductDraftById(id);
  if (!draft) notFound();

  return (
    <OwnerShell
      title={draft.title ?? "Draft product"}
      description="Review i edit owner-only draft product polja. Ovaj ekran ne objavljuje proizvod, ne menja public katalog i ne povezuje draft sa /modeli."
      pathname="/owner/dobavljaci/draft-proizvodi"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-4">
          <Link
            href="/owner/dobavljaci/draft-proizvodi"
            className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
          >
            Nazad na draft proizvode
          </Link>
          {draft.sourceCandidateId ? (
            <Link
              href={`/owner/dobavljaci/kandidati/${draft.sourceCandidateId}`}
              className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
            >
              Otvori source candidate
            </Link>
          ) : null}
          {draft.sourceBatchId ? (
            <Link
              href={`/owner/dobavljaci/importi/${draft.sourceBatchId}`}
              className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
            >
              Otvori source batch
            </Link>
          ) : null}
        </div>

        <OwnerSection
          title="Draft summary"
          body="Sažetak čita jedan zapis iz `owner_product_drafts`. Draft je owner-only i nije uključen u public /modeli katalog."
        >
          <SummaryGrid draft={draft} />
        </OwnerSection>

        <OwnerSection
          title="Edit draft"
          body="Izmene se upisuju samo u `owner_product_drafts`: status, taxonomy, title, slug, SKU, vehicle/model metadata, price i SEO polja. Nema publish akcije."
        >
          <ProductDraftEditForm draft={draft} />
        </OwnerSection>

        <OwnerSection
          title="Validation and source snapshots"
          body="JSON blokovi služe za audit početne konverzije i poređenje sa source kandidat podacima. Edit forma iznad ne menja ove snapshot zapise."
        >
          <div className="space-y-4">
            <JsonDetails
              title="Validation issues JSON"
              value={draft.validationIssues}
            />
            <JsonDetails title="Warnings JSON" value={draft.warnings} />
            <JsonDetails title="Raw proposal JSON" value={draft.rawProposal} />
            <JsonDetails
              title="Source snapshot JSON"
              value={draft.sourceSnapshot}
            />
          </div>
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}
