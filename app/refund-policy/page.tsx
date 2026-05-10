import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { LEGAL_POLICIES } from "@/content/legal-policies";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Posterium refund policy for custom digital poster files and Ex-YU/Balkan Print + Digital requests.",
};

export default function RefundPolicyPage() {
  return <LegalPolicyPage policy={LEGAL_POLICIES.refundPolicy} />;
}
