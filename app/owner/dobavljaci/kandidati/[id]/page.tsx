import Link from "next/link";
import { notFound } from "next/navigation";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getProductCandidateById,
  type OwnerProductCandidateRecord,
} from "@/lib/owner/product-candidates";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";
import { ProductCandidateEditForm } from "@/components/owner/ProductCandidateEditForm";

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

function SummaryGrid({
  candidate,
}: {
  candidate: OwnerProductCandidateRecord;
}) {
  return (
    <dl className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <MetaRow label="Candidate ID" value={candidate.id} />
      <MetaRow label="Status" value={candidate.candidateStatus} />
      <MetaRow label="Created" value={formatOwnerDate(candidate.createdAt)} />
      <MetaRow label="Updated" value={formatOwnerDate(candidate.updatedAt)} />
      <MetaRow label="Source batch" value={candidate.sourceBatchId} />
      <MetaRow label="Source row" value={candidate.sourceRowId} />
      <MetaRow label="Title" value={displayValue(candidate.title)} />
      <MetaRow label="SKU" value={displayValue(candidate.sku)} />
    </dl>
  );
}

export default async function OwnerProductCandidateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const databaseReady = hasOwnerDatabase();

  if (!databaseReady) {
    return (
      <OwnerShell
        title="Product candidate"
        description="Owner detail/edit ekran za interni draft candidate zapis."
        pathname="/owner/dobavljaci/kandidati"
      >
        <OwnerConfigNotice />
      </OwnerShell>
    );
  }

  const candidate = await getProductCandidateById(id);
  if (!candidate) notFound();

  return (
    <OwnerShell
      title={candidate.title ?? "Product candidate"}
      description="Review i edit internih candidate polja. Ovaj ekran ne objavljuje proizvod i ne menja live katalog."
      pathname="/owner/dobavljaci/kandidati"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-4">
          <Link
            href="/owner/dobavljaci/kandidati"
            className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
          >
            Nazad na kandidate
          </Link>
          <Link
            href={`/owner/dobavljaci/importi/${candidate.sourceBatchId}`}
            className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
          >
            Otvori source batch
          </Link>
        </div>

        <OwnerSection
          title="Candidate summary"
          body="Sažetak čita jedan zapis iz `supplier_product_candidates`. Source snapshot ostaje vezan za odobren supplier import row."
        >
          <SummaryGrid candidate={candidate} />
        </OwnerSection>

        <OwnerSection
          title="Edit candidate"
          body="Izmene se upisuju samo u `supplier_product_candidates`: status, naziv, SKU, taxonomy i osnovni model metadata. Nema live product publish akcije."
        >
          <ProductCandidateEditForm candidate={candidate} />
        </OwnerSection>

        <OwnerSection
          title="Snapshots"
          body="JSON snapshoti služe za audit i poređenje sa supplier import redom. Forma iznad ne menja source snapshot."
        >
          <div className="space-y-4">
            <JsonDetails title="Raw candidate JSON" value={candidate.rawCandidate} />
            <JsonDetails
              title="Source snapshot JSON"
              value={candidate.sourceSnapshot}
            />
          </div>
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}
