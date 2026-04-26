import type { Metadata } from "next";
import { ModelWorldLanding } from "@/components/model-world/ModelWorldLanding";

export const metadata: Metadata = {
  title: "Modeli",
  description:
    "Posterium model world: jasno razdvojeni metalni modeli i modeli za sklapanje, u collector showroom tonu bez generičnog ecommerce šuma.",
};

export const dynamic = "force-dynamic";

export default function ModelWorldPage() {
  return <ModelWorldLanding />;
}
