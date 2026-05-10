import type { Metadata } from "next";
import { SupportContactPage } from "@/components/support/SupportContactPage";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Posterium kontakt: jasan kontakt sloj za custom automobilske postere, porudžbine i opšta pitanja, sa pravim kanalom i realnim očekivanjem šta se dešava posle poruke.",
};

export default function ContactPage() {
  return <SupportContactPage />;
}
