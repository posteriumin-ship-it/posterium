import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { LEGAL_POLICIES } from "@/content/legal-policies";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Posterium terms for custom poster requests, digital worldwide delivery and Ex-YU/Balkan Print + Digital requests.",
};

export default function TermsPage() {
  return <LegalPolicyPage policy={LEGAL_POLICIES.terms} />;
}
