import type { Metadata } from "next";
import { SupportHubPage } from "@/components/support/SupportHubPage";

export const metadata: Metadata = {
  title: "Pomoć",
  description:
    "Odgovori na najčešća pitanja o Posterium posterima: kako naručiti, kakva fotografija treba, rokovi izrade i isporuke, plaćanje i izmene.",
};

export default function HelpPage() {
  return <SupportHubPage />;
}
