import type { Metadata } from "next";
import { ModelsLandingPage } from "@/components/modeli/ModelsLandingPage";

export const metadata: Metadata = {
  title: "Modeli",
  description:
    "Posterium autići: kolekcionarski metalni modeli i setovi na sklapanje. Premium collector katalog.",
};

export const dynamic = "force-dynamic";

export default function ModelWorldPage() {
  return <ModelsLandingPage />;
}
