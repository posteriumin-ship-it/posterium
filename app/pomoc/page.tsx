import type { Metadata } from "next";
import { SupportHubPage } from "@/components/support/SupportHubPage";

export const metadata: Metadata = {
  title: "Pomoć",
  description:
    "Posterium pomoć: shared trust layer za postere i modele, sa jasnim odgovorima šta se dešava posle klika ili upita i kako da najbrže dođeš do pravog kontakta.",
};

export default function HelpPage() {
  return <SupportHubPage />;
}
