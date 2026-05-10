import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { LEGAL_POLICIES } from "@/content/legal-policies";

export const metadata: Metadata = {
  title: "Digital License Terms",
  description:
    "Posterium digital license terms for personal-use custom poster files.",
};

export default function DigitalLicensePage() {
  return <LegalPolicyPage policy={LEGAL_POLICIES.digitalLicense} />;
}
