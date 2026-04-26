import Link from "next/link";
import { notFound } from "next/navigation";
import { hasOwnerDatabase } from "@/lib/owner/db";
import { getModelInquiryById } from "@/lib/owner/queries";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
  formatOwnerStatus,
} from "@/components/owner/OwnerShell";
import { updateInquiryStatusAction } from "@/app/owner/actions";

export default async function OwnerInquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const databaseReady = hasOwnerDatabase();
  const inquiry = await getModelInquiryById(id);

  if (!databaseReady) {
    return (
      <OwnerShell
        title="Detalj upita"
        description="Owner detail view prikazuje puni inquiry brief i ručni workflow update."
        pathname="/owner/upiti"
      >
        <OwnerConfigNotice />
      </OwnerShell>
    );
  }

  if (!inquiry) notFound();

  return (
    <OwnerShell
      title={inquiry.productName}
      description="Detalj ostaje tanak: snapshot proizvoda, kupčev brief i owner status update bez helpdesk sistema."
      pathname="/owner/upiti"
    >
      <div className="space-y-6">
        <OwnerSection
          title="Snapshot upita"
          body="Ovo je isti brief koji korisnik vidi pre handoff-a, uz owner kontekst i trenutni status proizvoda u momentu slanja."
        >
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="space-y-5">
              <dl className="grid gap-4 md:grid-cols-2">
                <MetaRow label="Datum" value={formatOwnerDate(inquiry.createdAt)} />
                <MetaRow label="Owner status" value={formatOwnerStatus(inquiry.ownerStatus)} />
                <MetaRow label="Proizvod" value={inquiry.productName} />
                <MetaRow label="Kategorija" value={inquiry.productCategory} />
                <MetaRow label="Javni status" value={formatOwnerStatus(inquiry.productAvailability)} />
                <MetaRow label="Intent" value={inquiry.intentLabel} />
                <MetaRow label="Ime" value={inquiry.customerName} />
                <MetaRow label="Email" value={inquiry.customerEmail} />
                <MetaRow label="Telefon" value={inquiry.customerPhone ?? "Nije ostavljeno"} />
                <MetaRow
                  label="Nivo iskustva"
                  value={inquiry.customerExperience ?? "Nije ostavljeno"}
                />
                <MetaRow label="Source route" value={inquiry.sourceRoute} />
              </dl>

              <div className="rounded-[3px] border border-ivory/10 bg-carbon p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                  Owner note
                </p>
                <p className="mt-3 font-serif text-[15px] leading-[1.58] text-ivory/74">
                  {inquiry.ownerNote || "Još nema interne owner napomene."}
                </p>
              </div>

              <div className="rounded-[3px] border border-ivory/10 bg-carbon p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                  Prepared message
                </p>
                <pre className="mt-4 whitespace-pre-wrap font-mono text-[13px] leading-[1.6] text-ivory/76">
                  {inquiry.preparedMessage}
                </pre>
              </div>
            </div>

            <aside className="space-y-5">
              <form
                action={updateInquiryStatusAction}
                className="rounded-[3px] border border-ivory/10 bg-carbon p-5"
              >
                <input type="hidden" name="inquiry_id" value={inquiry.id} />
                <p className="caption text-ivory/46">Owner workflow</p>
                <h2 className="mt-4 font-serif text-[28px] leading-[1.08] text-ivory">
                  Promeni status upita
                </h2>

                <label className="mt-5 block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                    Status
                  </span>
                  <select
                    name="owner_status"
                    defaultValue={inquiry.ownerStatus}
                    className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[16px] text-ivory focus:border-ivory/28 focus:outline-none"
                  >
                    <option value="new">Novo</option>
                    <option value="in_progress">U toku</option>
                    <option value="answered">Odgovoreno</option>
                    <option value="closed">Zatvoreno</option>
                  </select>
                </label>

                <label className="mt-5 block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                    Interna napomena
                  </span>
                  <textarea
                    name="owner_note"
                    defaultValue={inquiry.ownerNote ?? ""}
                    rows={7}
                    className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[16px] text-ivory focus:border-ivory/28 focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0]"
                >
                  <span className="caption text-[12px] tracking-[0.22em]">
                    Sačuvaj owner status
                  </span>
                </button>
              </form>

              <div className="rounded-[3px] border border-ivory/10 bg-carbon p-5">
                <p className="caption text-ivory/46">Javni izlaz</p>
                <Link
                  href={`/modeli/${inquiry.productCategory}/${inquiry.productSlug}`}
                  className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
                >
                  Otvori javni PDP
                </Link>
              </div>
            </aside>
          </div>
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[3px] border border-ivory/10 bg-carbon p-4">
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
        {label}
      </dt>
      <dd className="mt-3 font-serif text-[15px] leading-[1.56] text-ivory/76">
        {value}
      </dd>
    </div>
  );
}
