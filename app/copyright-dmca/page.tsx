import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { LEGAL_POLICIES } from "@/content/legal-policies";

export const metadata: Metadata = {
  title: "Copyright / DMCA Policy",
  description:
    "Posterium copyright and DMCA policy for customer-supplied photos and custom poster work.",
};

export default function CopyrightDmcaPage() {
  return <LegalPolicyPage policy={LEGAL_POLICIES.copyrightDmca} />;
}
