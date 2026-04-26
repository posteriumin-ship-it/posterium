import Link from "next/link";
import { hasOwnerDatabase } from "@/lib/owner/db";
import { getOwnerProductRows } from "@/lib/owner/products";
import {
  OwnerConfigNotice,
  OwnerSection,
  OwnerShell,
  formatOwnerDate,
  formatOwnerStatus,
} from "@/components/owner/OwnerShell";
import { updateProductStatusAction } from "@/app/owner/actions";

export default async function OwnerProductsPage() {
  const products = await getOwnerProductRows();
  const databaseReady = hasOwnerDatabase();

  return (
    <OwnerShell
      title="Statusi proizvoda"
      description="Owner ovde menja javni status i tanki utility metadata sloj. Katalog ostaje content-driven; nema product CRUD-a, inventory sync-a ni supplier workflow-a."
      pathname="/owner/proizvodi"
    >
      <div className="space-y-6">
        {!databaseReady && <OwnerConfigNotice />}

        <OwnerSection
          title="Javni status i owner meta"
          body="Read path za javni status ostaje jednostavan: `DB override -> content default`. `stock_note`, `incoming_note` i `owner_note` su owner utility polja; nisu inventory engine, preorder sistem ni supplier workflow."
        >
          <div className="space-y-4">
            {products.map((product) => (
              <form
                key={product.id}
                action={updateProductStatusAction}
                className="rounded-[3px] border border-ivory/10 bg-carbon p-5"
              >
                <input type="hidden" name="product_id" value={product.id} />
                <input
                  type="hidden"
                  name="content_status"
                  value={product.contentStatus}
                />

                <fieldset disabled={!databaseReady}>
                  <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_220px_220px_auto] xl:items-start">
                    <div>
                      <p className="font-serif text-[24px] leading-[1.12] text-ivory">
                        {product.name}
                      </p>
                      <p className="mt-3 font-serif text-[15px] leading-[1.58] text-ivory/72">
                        {product.categoryLabel} · content{" "}
                        {formatOwnerStatus(product.contentStatus)} · active{" "}
                        {formatOwnerStatus(product.activeStatus)}
                      </p>
                      <p className="mt-2 font-serif text-[14px] leading-[1.56] text-ivory/54">
                        {product.updatedAt
                          ? `Poslednji owner update: ${formatOwnerDate(product.updatedAt)}`
                          : "Trenutno nema owner zapisa."}
                      </p>
                      <Link
                        href={`/modeli/${product.category}/${product.slug}`}
                        className="mt-4 inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/62 transition-colors duration-[120ms] hover:text-ivory"
                      >
                        Otvori javni proizvod
                      </Link>
                    </div>

                    <label>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                        Active status
                      </span>
                      <select
                        name="active_status"
                        defaultValue={product.activeStatus}
                        className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[16px] text-ivory focus:border-ivory/28 focus:outline-none"
                      >
                        <option value="available">Dostupno</option>
                        <option value="inquiry">Na upit</option>
                        <option value="sold-out">Bez komada</option>
                      </select>
                    </label>

                    <div className="rounded-[3px] border border-ivory/10 bg-carbon-soft/68 p-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                        Owner utility meta
                      </p>
                      <p className="mt-3 font-serif text-[14px] leading-[1.56] text-ivory/66">
                        Beleške ostaju interne i ne utiču na javni UI osim kroz
                        ručnu owner operativu.
                      </p>
                    </div>

                    <div className="flex xl:justify-end">
                      <button
                        type="submit"
                        className="inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-carbon transition-[transform,background-color] duration-[var(--duration-short)] [transition-timing-function:var(--ease-expo)] hover:-translate-y-0.5 hover:bg-[#e7dcc0] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <span className="caption text-[12px] tracking-[0.22em]">
                          Sačuvaj
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 xl:grid-cols-3">
                    <label>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                        Stock note
                      </span>
                      <textarea
                        name="stock_note"
                        defaultValue={product.stockNote ?? ""}
                        rows={3}
                        placeholder="Na stanju kod mene: 2 kom"
                        className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory focus:border-ivory/28 focus:outline-none"
                      />
                    </label>

                    <label>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                        Incoming note
                      </span>
                      <textarea
                        name="incoming_note"
                        defaultValue={product.incomingNote ?? ""}
                        rows={3}
                        placeholder="Nova tura stiže sledeće nedelje"
                        className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory focus:border-ivory/28 focus:outline-none"
                      />
                    </label>

                    <label>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                        Owner note
                      </span>
                      <textarea
                        name="owner_note"
                        defaultValue={product.ownerNote ?? ""}
                        rows={3}
                        placeholder="Dobavljač kasni, proveriti opet u petak"
                        className="mt-3 w-full rounded-[3px] border border-ivory/12 bg-carbon-soft px-4 py-3 font-serif text-[15px] text-ivory focus:border-ivory/28 focus:outline-none"
                      />
                    </label>
                  </div>
                </fieldset>
              </form>
            ))}
          </div>
        </OwnerSection>
      </div>
    </OwnerShell>
  );
}
