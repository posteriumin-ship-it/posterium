import type { Metadata } from "next";
import { PosterAboutPage } from "@/components/poster-world/about/PosterAboutPage";

export const metadata: Metadata = {
  title: "O nama",
  description:
    "Posterium je nastao iz lične strasti prema automobilima. Svaki poster radimo posebno — prema automobilu, stilu i priči koja pripada tačno tebi.",
};

export default function PosterAboutRoutePage() {
  return <PosterAboutPage />;
}
