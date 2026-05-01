import type { Metadata } from "next";
import { ModelListingPage } from "@/components/model-world/ModelListingPage";
import type { CatalogFilterSearchParams } from "@/lib/catalog/filters";

export const metadata: Metadata = {
  title: "Modeli za sklapanje",
  description:
    "Posterium modeli za sklapanje: kit pravac sa fokusom na težinu, broj delova, farbanje i build karakter.",
};

export const dynamic = "force-dynamic";

export default async function KitModelsPage({
  searchParams,
}: {
  searchParams: Promise<CatalogFilterSearchParams>;
}) {
  return (
    <ModelListingPage
      category="sklapanje"
      searchParams={await searchParams}
    />
  );
}
