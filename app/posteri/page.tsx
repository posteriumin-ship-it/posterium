import type { Metadata } from "next";
import { PosterWorldLanding } from "@/components/poster-world/PosterWorldLanding";

export const metadata: Metadata = {
  title: "Posteri — Posterium",
  description:
    "Posteri po meri za tvoj automobil. Od fotografije do finalnog dizajna, korak po korak.",
};

export default function PosterWorldPage() {
  return <PosterWorldLanding />;
}
