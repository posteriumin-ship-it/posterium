import type { Metadata } from "next";
import { ModelListingPage } from "@/components/model-world/ModelListingPage";

export const metadata: Metadata = {
  title: "Modeli za sklapanje",
  description:
    "Posterium modeli za sklapanje: kit pravac sa fokusom na težinu, broj delova, farbanje i build karakter.",
};

export const dynamic = "force-dynamic";

export default function KitModelsPage() {
  return <ModelListingPage category="sklapanje" />;
}
