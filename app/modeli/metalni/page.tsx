import type { Metadata } from "next";
import { ModelListingPage } from "@/components/model-world/ModelListingPage";
import type { CatalogFilterSearchParams } from "@/lib/catalog/filters";

export const metadata: Metadata = {
  title: "Metalni modeli",
  description:
    "Kolekcionarski metalni modeli u Posterium model world tonu: gotovi objekti sa fokusom na skalu, završnu obradu i display prisustvo.",
};

export const dynamic = "force-dynamic";

export default async function MetalModelsPage({
  searchParams,
}: {
  searchParams: Promise<CatalogFilterSearchParams>;
}) {
  return (
    <ModelListingPage
      category="metalni"
      searchParams={await searchParams}
    />
  );
}
