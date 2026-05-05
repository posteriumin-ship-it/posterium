import Link from "next/link";
import { notFound } from "next/navigation";
import { hasOwnerDatabase } from "@/lib/owner/db";
import {
  getProductCandidateById,
  type OwnerProductCandidateRecord,
} from "@/lib/owner/product-candidates";
import { getOwnerProductDraftBySourceCandidateId } from "@/lib/owner/product-drafts";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
} from "@/components/owner/OwnerShell";
import { ProductCandidateEditForm } from "@/components/owner/ProductCandidateEditForm";
import { ProductDraftCreateButton } from "@/components/owner/ProductDraftCreateButton";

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
  const existingDraft = await getOwnerProductDraftBySourceCandidateId(
    candidate.id,
  );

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
          title="Internal draft product"
          body="Ova akcija kreira owner-only draft zapis iz ready_for_product kandidata. Ne objavljuje proizvod, ne menja public katalog i ne povezuje draft sa /modeli stranicama."
        >
          {existingDraft ? (
            <div className="rounded-[3px] border border-emerald-200/18 bg-emerald-200/[0.06] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-100/76">
                Draft product created
              </p>
              <p className="mt-3 font-serif text-[16px] leading-[1.58] text-ivory/76">
                Interni draft proizvod već postoji za ovog kandidata.
              </p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <MetaRow label="Draft ID" value={existingDraft.id} />
                <MetaRow label="Draft status" value={existingDraft.draftStatus} />
                <MetaRow
                  label="Created"
                  value={formatOwnerDate(existingDraft.createdAt)}
                />
              </div>
              <Link
                href="/owner/dobavljaci/draft-proizvodi"
                className="mt-5 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
              >
                Otvori draft proizvode
              </Link>
            </div>
          ) : candidate.candidateStatus === "ready_for_product" ? (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
              <p className="mb-5 font-serif text-[15px] leading-[1.58] text-ivory/70">
                Kandidat je spreman za kreiranje internog draft product zapisa.
                Sledeća faza će dodati detaljan review/edit ekran za draft.
              </p>
              <ProductDraftCreateButton candidateId={candidate.id} />
            </div>
          ) : (
            <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
              <p className="font-serif text-[15px] leading-[1.58] text-ivory/70">
                Draft proizvod se može kreirati tek kada candidate status bude
                `ready_for_product`.
              </p>
            </div>
          )}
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
