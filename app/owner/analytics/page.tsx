import type {
  AnalyticsCountryConversionMetric,
  AnalyticsCountryMetric,
} from "@/lib/owner/types";
import { getOwnerAnalyticsData } from "@/lib/owner/queries";
import {
  OwnerConfigNotice,
  OwnerMetricCard,
  OwnerSection,
  OwnerShell,
} from "@/components/owner/OwnerShell";

export default async function OwnerAnalyticsPage() {
  const data = await getOwnerAnalyticsData();

  return (
    <OwnerShell
      title="Osnovna owner analitika"
      description="Owner analytics ostaje first-party i utilitaran: osnovni event count, top linkovi/proizvodi i tanki geo pregled bez chart biblioteka ili marketing suite sloja."
      pathname="/owner/analytics"
    >
      <div className="space-y-6">
        {!data.hasDatabase && <OwnerConfigNotice />}

        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
          {[
            { label: "Page view 7d", key: "page_view" },
            { label: "Product view 7d", key: "product_view" },
            { label: "Inquiry view 7d", key: "inquiry_view" },
            { label: "Inquiry submit 7d", key: "inquiry_submit" },
            { label: "Contact click 7d", key: "contact_click" },
            { label: "Handoff click 7d", key: "handoff_click" },
          ].map((item) => {
            const total =
              data.summary7d.find((metric) => metric.eventName === item.key)
                ?.total ?? 0;
            return (
              <OwnerMetricCard
                key={item.key}
                label={item.label}
                value={total}
                helper="Last 7 days"
              />
            );
          })}
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <OwnerSection
            title="Summary 30d"
            body="Osnovni event count po tipu. Dovoljno da owner vidi da li ljudi samo gledaju, otvaraju inquiry ili zaista odlaze u kontakt handoff."
          >
            <SummaryTable
              headers={["Event", "Total"]}
              rows={data.summary30d.map((metric) => [
                metric.eventName,
                metric.total,
              ] as [string, number])}
            />
          </OwnerSection>

          <OwnerSection
            title="Top rute 7d"
            body="Najposećenije javne rute po osnovnim view događajima. Ovo ostaje signalna tabla, ne napredni dashboard."
          >
            <SummaryTable
              headers={["Ruta", "View total"]}
              rows={data.topRoutes7d.map(
                (route) => [route.route, route.total] as [string, number],
              )}
              monospaceFirstColumn
            />
          </OwnerSection>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <OwnerSection
            title="Top linkovi 30d"
            body="Klikovi na kontakt i handoff izlaze. Ovo daje vlasniku pošten signal koje CTA tačke najviše nose sledeći korak."
          >
            <SummaryTable
              headers={["Href", "Klikovi"]}
              rows={data.topLinks30d.map(
                (link) => [link.href, link.total] as [string, number],
              )}
              monospaceFirstColumn
            />
          </OwnerSection>

          <OwnerSection
            title="Top proizvodi 30d"
            body="Poređenje između PDP pregleda, inquiry pregleda i inquiry submit-a. To je minimalni owner signal koji pomaže bez conversion dashboard-a."
          >
            <div className="space-y-4">
              {data.topProducts30d.map((product) => (
                <article
                  key={product.productId}
                  className="rounded-[3px] border border-ivory/10 bg-carbon p-4"
                >
                  <p className="font-serif text-[20px] leading-[1.16] text-ivory">
                    {product.productName}
                  </p>
                  <p className="mt-2 font-serif text-[14px] leading-[1.5] text-ivory/56">
                    {product.categoryLabel}
                  </p>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                    <MetricMini label="PDP view" value={product.productViews} />
                    <MetricMini
                      label="Inquiry view"
                      value={product.inquiryViews}
                    />
                    <MetricMini
                      label="Inquiry submit"
                      value={product.inquirySubmits}
                    />
                  </dl>
                </article>
              ))}
            </div>
          </OwnerSection>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <OwnerSection
            title="Top zemlje 30d"
            body="Osnovni geo pregled po `page_view` eventu za ceo sajt."
          >
            <CountryTable rows={data.topCountries30d} />
          </OwnerSection>

          <OwnerSection
            title="Top zemlje · /posteri"
            body="Zemlje koje najviše otvaraju `/posteri` rute, bez diranja poster workflow-a van event capture sloja."
          >
            <CountryTable rows={data.topPosterCountries30d} />
          </OwnerSection>

          <OwnerSection
            title="Top zemlje · /modeli"
            body="Zemlje koje najviše otvaraju `/modeli` rute kroz `page_view` signal."
          >
            <CountryTable rows={data.topModelCountries30d} />
          </OwnerSection>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <OwnerSection
            title="Inquiry view po zemlji"
            body="Gde se inquiry otvara najviše. Ovo je čistiji signal od samog page_view-a kada želiš da vidiš realniji buyer intent."
          >
            <CountryTable rows={data.topInquiryViewCountries30d} />
          </OwnerSection>

          <OwnerSection
            title="Inquiry submit po zemlji"
            body="Zemlje iz kojih zapravo dolaze poslati inquiry brief-ovi u poslednjih 30 dana."
          >
            <CountryTable rows={data.topInquirySubmitCountries30d} />
          </OwnerSection>
        </div>

        <OwnerSection
          title="Product view vs inquiry submit po zemlji"
          body="Jednostavan owner odnos između `product_view` i `inquiry_submit` bez dodatne funnel komplikacije. `Submit rate` je samo grubi signal po zemlji, ne marketinška atribucija."
        >
          <CountryConversionTable rows={data.countryConversion30d} />
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}

function SummaryTable({
  headers,
  rows,
  monospaceFirstColumn = false,
}: {
  headers: [string, string];
  rows: Array<[string, number]>;
  monospaceFirstColumn?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-separate border-spacing-0">
        <thead>
          <tr className="text-left">
            <th className="border-b border-ivory/10 px-0 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              {headers[0]}
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              {headers[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={2}
                className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] text-ivory/62"
              >
                Još nema zabeleženih podataka.
              </td>
            </tr>
          ) : (
            rows.map(([left, right]) => (
              <tr key={left}>
                <td
                  className={[
                    "border-b border-ivory/10 px-0 py-4 text-ivory/78",
                    monospaceFirstColumn
                      ? "font-mono text-[13px]"
                      : "font-serif text-[15px]",
                  ].join(" ")}
                >
                  {left}
                </td>
                <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] text-ivory/72">
                  {right}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function CountryTable({ rows }: { rows: AnalyticsCountryMetric[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-separate border-spacing-0">
        <thead>
          <tr className="text-left">
            <th className="border-b border-ivory/10 px-0 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Zemlja
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Code
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={3}
                className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] text-ivory/62"
              >
                Još nema geo podataka.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={`${row.countryCode ?? "unknown"}-${row.countryLabel}`}>
                <td className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] text-ivory/82">
                  {row.countryLabel}
                </td>
                <td className="border-b border-ivory/10 px-4 py-4 font-mono text-[13px] text-ivory/62">
                  {row.countryCode ?? "—"}
                </td>
                <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] text-ivory/72">
                  {row.total}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function CountryConversionTable({
  rows,
}: {
  rows: AnalyticsCountryConversionMetric[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-separate border-spacing-0">
        <thead>
          <tr className="text-left">
            <th className="border-b border-ivory/10 px-0 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Zemlja
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Code
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Product view
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Inquiry submit
            </th>
            <th className="border-b border-ivory/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/40">
              Submit rate
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] text-ivory/62"
              >
                Još nema dovoljno geo funnel podataka.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={`${row.countryCode ?? "unknown"}-${row.countryLabel}`}>
                <td className="border-b border-ivory/10 px-0 py-4 font-serif text-[15px] text-ivory/82">
                  {row.countryLabel}
                </td>
                <td className="border-b border-ivory/10 px-4 py-4 font-mono text-[13px] text-ivory/62">
                  {row.countryCode ?? "—"}
                </td>
                <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] text-ivory/72">
                  {row.productViews}
                </td>
                <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] text-ivory/72">
                  {row.inquirySubmits}
                </td>
                <td className="border-b border-ivory/10 px-4 py-4 font-serif text-[15px] text-ivory/72">
                  {row.submitRate === null ? "—" : `${row.submitRate}%`}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function MetricMini({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
        {label}
      </dt>
      <dd className="mt-2 font-serif text-[20px] text-ivory/82">{value}</dd>
    </div>
  );
}
