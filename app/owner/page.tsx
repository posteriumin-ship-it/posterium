import Link from "next/link";
import { getOwnerOverviewData } from "@/lib/owner/queries";
import {
  OwnerConfigNotice,
  OwnerMetricCard,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
  formatOwnerStatus,
} from "@/components/owner/OwnerShell";

export default async function OwnerOverviewPage() {
  const data = await getOwnerOverviewData();

  return (
    <OwnerShell
      title="Tanki owner pregled za /modeli"
      description="Overview ostaje utilitaran: otvoreni upiti, owner product zapisi i signal da li owner operativa ima dovoljno podataka da radi bez velikog admin sistema."
      pathname="/owner"
    >
      <div className="space-y-6">
        {!data.hasDatabase && <OwnerConfigNotice />}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <OwnerMetricCard
            label="Otvoreni upiti"
            value={data.openInquiryCount}
            helper="Statusi `new` i `in_progress` koji još traže ljudski follow-up."
          />
          <OwnerMetricCard
            label="Upiti 30d"
            value={data.inquiriesLast30Days}
            helper="Koliko je `/modeli` inquiry tok stvarno proizveo evidenciranih brief-ova."
          />
          <OwnerMetricCard
            label="Owner product zapisi"
            value={data.overrideCount}
            helper="Broj proizvoda koji trenutno imaju status override ili owner utility meta zapis."
          />
          <OwnerMetricCard
            label="Eventi 7d"
            value={data.eventsLast7Days}
            helper="Osnovni first-party signal za page view, inquiry i kontakt handoff tok."
          />
        </div>

        <OwnerSection
          title="Najnoviji upiti"
          body="Owner inbox za Phase 1 ostaje mali: datum, proizvod, kontakt i owner status. Detalj upita otvara puni brief i ručni workflow update."
        >
          {data.recentInquiries.length === 0 ? (
            <p className="font-serif text-[16px] leading-[1.58] text-ivory/72">
              Još nema zabeleženih inquiry zapisa.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-0">
                <thead>
                  <tr className="text-left">
                    <th className="border-b border-ivory/10 px-0 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Datum
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Proizvod
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Kontakt
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
                      Status
                    </th>
                    <th className="border-b border-ivory/10 px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {data.recentInquiries.map((inquiry) => (
                    <tr key={inquiry.id}>
                      <td className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {formatOwnerDate(inquiry.createdAt)}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        {inquiry.productName}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/72">
                        {inquiry.customerName}
                        <span className="block text-ivory/54">
                          {inquiry.customerEmail}
                        </span>
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] leading-[1.5] text-ivory/82">
                        {formatOwnerStatus(inquiry.ownerStatus)}
                      </td>
                      <td className="border-b border-ivory/10 px-4 py-4 text-right">
                        <Link
                          href={`/owner/upiti/${inquiry.id}`}
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
                        >
                          Otvori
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
