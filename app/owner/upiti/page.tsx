import Link from "next/link";
import { listModelInquiries } from "@/lib/owner/queries";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
  formatOwnerStatus,
} from "@/components/owner/OwnerShell";
import { hasOwnerDatabase } from "@/lib/owner/db";

export default async function OwnerInquiriesPage() {
  const inquiries = await listModelInquiries();
  const hasDatabase = hasOwnerDatabase();

  return (
    <OwnerShell
      title="Pregled inquiry upita"
      description="Ovo je Phase 1 inbox: ne helpdesk sistem, nego jasan owner pregled structured inquiry brief-ova koji već dolaze iz `/modeli/upit` toka."
      pathname="/owner/upiti"
    >
      <div className="space-y-6">
        {!hasDatabase && <OwnerConfigNotice />}

        <OwnerSection
          title="Svi upiti"
          body="Tabela ostaje mala i operativna. Fokus je na tome da vlasnik odmah vidi proizvod, intent, kontakt i trenutni owner status."
        >
          {inquiries.length === 0 ? (
            <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
              Još nema zabeleženih upita.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-0">
                <thead>
                  <tr className="text-left">
                    <th className="border-b border-ivory/10 px-0 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Created
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Proizvod
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Kupac
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Intent
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Owner status
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inquiry) => (
                    <tr key={inquiry.id}>
                      <td className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {formatOwnerDate(inquiry.createdAt)}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        {inquiry.productName}
                        <span className="block text-ivory/54">
                          {formatOwnerStatus(inquiry.productAvailability)}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {inquiry.customerName}
                        <span className="block text-ivory/54">
                          {inquiry.customerEmail}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {inquiry.intentLabel}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        {formatOwnerStatus(inquiry.ownerStatus)}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 text-right">
                        <Link
                          href={`/owner/upiti/${inquiry.id}`}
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
